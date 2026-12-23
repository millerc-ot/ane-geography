import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projectNorm, unprojectNorm } from "./geo.js";

function leaderEnd(anchor, label, width, height) {
  const dx = anchor.x - label.x;
  const dy = anchor.y - label.y;
  if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return label;
  const sx = dx === 0 ? Infinity : width / 2 / Math.abs(dx);
  const sy = dy === 0 ? Infinity : height / 2 / Math.abs(dy);
  const scale = Math.min(sx, sy);
  return { x: label.x + dx * scale, y: label.y + dy * scale };
}

const VB_W = 1600;
const VB_H = 900;

function computeFit(vw, vh) {
  const aspect = 16 / 9;
  if (vw / vh > aspect) {
    const fitH = vh;
    const fitW = fitH * aspect;
    return { fitW, fitH, tx: (vw - fitW) / 2, ty: 0 };
  }
  const fitW = vw;
  const fitH = fitW / aspect;
  return { fitW, fitH, tx: 0, ty: (vh - fitH) / 2 };
}

function clampView(v) {
  const mw = v.fitW * v.z;
  const mh = v.fitH * v.z;
  const margin = 48;
  let tx = v.tx;
  let ty = v.ty;
  if (mw <= v.vw) tx = (v.vw - mw) / 2;
  else tx = Math.min(margin, Math.max(v.vw - mw - margin, tx));
  if (mh <= v.vh) ty = (v.vh - mh) / 2;
  else ty = Math.min(margin, Math.max(v.vh - mh - margin, ty));
  return { ...v, tx, ty };
}

function ringPath(ring, close) {
  const d = ring
    .map((pair, i) => {
      const [nx, ny] = projectNorm(pair[0], pair[1]);
      return `${i === 0 ? "M" : "L"}${nx * VB_W} ${ny * VB_H}`;
    })
    .join(" ");
  return close ? `${d} Z` : d;
}

/**
 * Pan/zoom satellite map. Pins stay at least 44px because they live in
 * viewport space, not inside the scaled map.
 */
export default function MapView({
  shapes,
  pins,
  now,
  hiRes,
  labeledOverlay,
  tapEnabled,
  onTap,
  onPin,
}) {
  const vpRef = useRef(null);
  const viewRef = useRef(null);
  const [view, setView] = useState(null);
  const [focused, setFocused] = useState(false);
  const [cross, setCross] = useState(null);
  const [labelBoxes, setLabelBoxes] = useState({});
  const labelNodes = useRef({});
  const pointers = useRef(new Map());
  const gesture = useRef(null);

  const commit = (next) => {
    const clamped = clampView(next);
    viewRef.current = clamped;
    setView(clamped);
  };

  useLayoutEffect(() => {
    const el = vpRef.current;
    const apply = () => {
      const rect = el.getBoundingClientRect();
      const prev = viewRef.current;
      const fit = computeFit(rect.width, rect.height);
      if (!prev || Math.abs(prev.vw - rect.width) + Math.abs(prev.vh - rect.height) < 1) {
        if (!prev) commit({ ...fit, z: 1, vw: rect.width, vh: rect.height });
        return;
      }
      if (prev.z === 1) {
        commit({ ...fit, z: 1, vw: rect.width, vh: rect.height });
        return;
      }
      const cx = (prev.vw / 2 - prev.tx) / (prev.fitW * prev.z);
      const cy = (prev.vh / 2 - prev.ty) / (prev.fitH * prev.z);
      commit({
        ...fit,
        vw: rect.width,
        vh: rect.height,
        z: prev.z,
        tx: rect.width / 2 - cx * fit.fitW * prev.z,
        ty: rect.height / 2 - cy * fit.fitH * prev.z,
      });
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toScreen = (lon, lat) => {
    const v = viewRef.current;
    const [nx, ny] = projectNorm(lon, lat);
    return { x: v.tx + nx * v.fitW * v.z, y: v.ty + ny * v.fitH * v.z };
  };

  const zoomAt = (sx, sy, newZ) => {
    const v = viewRef.current;
    if (!v) return;
    const z = Math.max(1, Math.min(8, newZ));
    const nx = (sx - v.tx) / (v.fitW * v.z);
    const ny = (sy - v.ty) / (v.fitH * v.z);
    commit({ ...v, z, tx: sx - nx * v.fitW * z, ty: sy - ny * v.fitH * z });
  };

  const fit = () => {
    const v = viewRef.current;
    if (!v) return;
    const next = computeFit(v.vw, v.vh);
    commit({ ...next, z: 1, vw: v.vw, vh: v.vh });
  };

  useEffect(() => {
    const el = vpRef.current;
    const onWheel = (event) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const dy = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      const v = viewRef.current;
      if (!v) return;
      zoomAt(event.clientX - rect.left, event.clientY - rect.top, v.z * Math.exp(-dy * 0.0014));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const localPoint = (event) => {
    const rect = vpRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onPointerDown = (event) => {
    if (event.target.closest("button")) return;
    vpRef.current.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, localPoint(event));
    const pts = [...pointers.current.values()];
    const v = viewRef.current;
    if (pts.length === 2) {
      gesture.current = {
        pinch: true,
        dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1,
        z: v.z,
        tx: v.tx,
        ty: v.ty,
        mid: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 },
      };
    } else {
      const p = pts[0];
      gesture.current = { pinch: false, x: p.x, y: p.y, tx: v.tx, ty: v.ty, moved: false };
    }
  };

  const onPointerMove = (event) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, localPoint(event));
    const g = gesture.current;
    const v = viewRef.current;
    if (!g || !v) return;
    const pts = [...pointers.current.values()];
    if (g.pinch && pts.length >= 2) {
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      const z = Math.max(1, Math.min(8, g.z * (dist / g.dist)));
      const nx = (g.mid.x - g.tx) / (v.fitW * g.z);
      const ny = (g.mid.y - g.ty) / (v.fitH * g.z);
      commit({ ...v, z, tx: mid.x - nx * v.fitW * z, ty: mid.y - ny * v.fitH * z });
      return;
    }
    if (!g.pinch) {
      const p = pointers.current.get(event.pointerId);
      const dx = p.x - g.x;
      const dy = p.y - g.y;
      if (dx * dx + dy * dy > 36) g.moved = true;
      commit({ ...v, tx: g.tx + dx, ty: g.ty + dy });
    }
  };

  const finishTap = (sx, sy) => {
    if (!tapEnabled || !onTap || !viewRef.current) return;
    const v = viewRef.current;
    const nx = (sx - v.tx) / (v.fitW * v.z);
    const ny = (sy - v.ty) / (v.fitH * v.z);
    if (nx < -0.02 || ny < -0.02 || nx > 1.02 || ny > 1.02) return;
    const [lon, lat] = unprojectNorm(nx, ny);
    onTap({ lon, lat, sx, sy, toScreen });
  };

  const onPointerUp = (event) => {
    const g = gesture.current;
    pointers.current.delete(event.pointerId);
    if (pointers.current.size === 0) {
      if (g && !g.pinch && !g.moved) finishTap(g.x, g.y);
      gesture.current = null;
    } else if (pointers.current.size === 1) {
      const p = [...pointers.current.values()][0];
      const v = viewRef.current;
      gesture.current = { pinch: false, x: p.x, y: p.y, tx: v.tx, ty: v.ty, moved: true };
    }
  };

  const onKeyDown = (event) => {
    const v = viewRef.current;
    if (!v) return;
    const step = event.shiftKey ? 14 : 40;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      event.stopPropagation();
      if (tapEnabled && focused) setCross((c) => ({ x: (c?.x ?? v.vw / 2) - step, y: c?.y ?? v.vh / 2 }));
      else commit({ ...v, tx: v.tx + step });
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      if (tapEnabled && focused) setCross((c) => ({ x: (c?.x ?? v.vw / 2) + step, y: c?.y ?? v.vh / 2 }));
      else commit({ ...v, tx: v.tx - step });
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation();
      if (tapEnabled && focused) setCross((c) => ({ x: c?.x ?? v.vw / 2, y: (c?.y ?? v.vh / 2) - step }));
      else commit({ ...v, ty: v.ty + step });
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      if (tapEnabled && focused) setCross((c) => ({ x: c?.x ?? v.vw / 2, y: (c?.y ?? v.vh / 2) + step }));
      else commit({ ...v, ty: v.ty - step });
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      zoomAt(v.vw / 2, v.vh / 2, v.z * 1.25);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      zoomAt(v.vw / 2, v.vh / 2, v.z / 1.25);
    } else if (event.key === "0") {
      event.preventDefault();
      fit();
    } else if (event.key === "Enter" && tapEnabled) {
      event.preventDefault();
      event.stopPropagation();
      const c = cross || { x: v.vw / 2, y: v.vh / 2 };
      finishTap(c.x, c.y);
    }
  };

  const res = hiRes ? "4k" : "1080";
  const base = import.meta.env.BASE_URL;
  const baseSrc = `${base}basemap/base-${res}.jpg`;
  const nationsSrc = `${base}basemap/nations${labeledOverlay ? "-labeled" : ""}-${res}.png`;
  const px = (n) => (view ? (n * VB_W) / (view.fitW * view.z) : n);

  const labels = [];
  if (view) {
    for (const shape of shapes) {
      if (!shape.labeled) continue;
      const item = shape.item;
      const at = (view.vw < 700 && item.labelAtNarrow) || item.labelAt || item.anchor;
      if (!at) continue;
      labels.push({
        key: `l-${item.id}`,
        item,
        pos: toScreen(at[0], at[1]),
        anchor: item.anchor ? toScreen(item.anchor[0], item.anchor[1]) : null,
        emphasis: shape.role === "emphasis",
      });
    }
    for (const pin of pins) {
      if (!pin.label) continue;
      const item = pin.item;
      const at = (view.vw < 700 && item.labelAtNarrow) || item.labelAt || item.anchor;
      labels.push({
        key: `p-${item.id}`,
        item,
        pos: toScreen(at[0], at[1]),
        anchor: item.anchor ? toScreen(item.anchor[0], item.anchor[1]) : null,
        emphasis: pin.state === "target" || pin.state === "revealed" || pin.state === "selected",
      });
    }
  }

  useLayoutEffect(() => {
    const next = {};
    for (const label of labels) {
      const node = labelNodes.current[label.key];
      if (!node) continue;
      next[label.key] = { w: node.offsetWidth, h: node.offsetHeight };
    }
    setLabelBoxes((prev) => {
      const keys = Object.keys(next);
      if (keys.length === Object.keys(prev).length && keys.every((key) => prev[key]?.w === next[key].w && prev[key]?.h === next[key].h)) {
        return prev;
      }
      return next;
    });
  });

  const leaders = [];
  if (view) {
    for (const label of labels) {
      if (!label.anchor) continue;
      const box = labelBoxes[label.key];
      const width = box?.w ?? 72;
      const height = box?.h ?? 28;
      const end = leaderEnd(label.anchor, label.pos, width, height);
      const gap = Math.hypot(end.x - label.anchor.x, end.y - label.anchor.y);
      if (gap < 10) continue;
      leaders.push({
        key: `lead-${label.key}`,
        x1: label.anchor.x,
        y1: label.anchor.y,
        x2: end.x,
        y2: end.y,
      });
    }
  }

  return (
    <div
      className="map-vp"
      ref={vpRef}
      tabIndex={0}
      role="application"
      aria-label={
        tapEnabled
          ? "Map of the Ancient Near East. Arrow keys move a crosshair. Enter drops your answer. Plus and minus zoom."
          : "Map of the Ancient Near East. Plus and minus zoom. Arrow keys pan when the map has focus."
      }
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      onFocus={() => {
        setFocused(true);
        const v = viewRef.current;
        if (v) setCross({ x: v.vw / 2, y: v.vh / 2 });
      }}
      onBlur={() => setFocused(false)}
    >
      {view && (
        <div
          className="map-world"
          style={{
            width: view.fitW,
            height: view.fitH,
            transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.z})`,
          }}
        >
          <img className="map-base" src={baseSrc} alt="Satellite-style map of the Fertile Crescent, with no place names." draggable="false" />
          <img
            className="map-nations"
            src={nationsSrc}
            alt=""
            aria-hidden="true"
            draggable="false"
            style={{ opacity: now ? 1 : 0 }}
          />
          <svg className="map-svg" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none">
            {shapes.map((shape) => {
              const item = shape.item;
              const opacity = shape.role === "ghost" ? 0.28 : shape.role === "dim" ? 0.42 : 1;
              return (
                <g key={item.id} opacity={opacity}>
                  {(item.displayPolygons || item.polygons)?.map((ring, index) => {
                    const spotlight = item.spotlight;
                    const strokeW = px(shape.role === "emphasis" ? (spotlight ? 3.4 : 2.4) : spotlight ? 2.4 : 1.3);
                    return (
                      <g key={index}>
                        {spotlight && (
                          <path
                            d={ringPath(ring, true)}
                            fill={item.glow || "rgba(186, 230, 120, 0.28)"}
                            stroke={item.glow || "rgba(186, 230, 120, 0.7)"}
                            strokeWidth={px(shape.role === "emphasis" ? 18 : 13)}
                            strokeLinejoin="round"
                          />
                        )}
                        <path
                          d={ringPath(ring, true)}
                          fill={item.fill || "rgba(255,255,255,0.2)"}
                          stroke={item.stroke || "rgba(255,255,255,0.8)"}
                          strokeWidth={strokeW}
                          strokeLinejoin="round"
                        />
                      </g>
                    );
                  })}
                  {item.spotlight && item.anchor && item.polygons && (() => {
                    const [nx, ny] = projectNorm(item.anchor[0], item.anchor[1]);
                    return (
                      <circle
                        cx={nx * VB_W}
                        cy={ny * VB_H}
                        r={px(shape.role === "emphasis" ? 20 : 15)}
                        fill="none"
                        stroke={item.glow || "rgba(198, 242, 130, 0.85)"}
                        strokeWidth={px(shape.role === "emphasis" ? 2.6 : 2)}
                      />
                    );
                  })()}
                  {item.lines?.map((line, index) => {
                    const spotlight = item.spotlight;
                    const width = item.prominent
                      ? (shape.role === "emphasis" ? 7 : 5.5)
                      : spotlight
                        ? (shape.role === "emphasis" ? 6.6 : 5.4)
                        : shape.role === "emphasis" ? 4.5 : 3.2;
                    const halo = spotlight ? width + 12 : width + 4;
                    const d = ringPath(line, false);
                    return (
                      <g key={`ln${index}`}>
                        {spotlight && (
                          <path d={d} fill="none" stroke={item.glow || "rgba(126, 224, 200, 0.55)"} strokeWidth={px(width + 20)} strokeLinecap="round" strokeLinejoin="round" />
                        )}
                        <path d={d} fill="none" stroke={item.halo || "rgba(0,0,0,0.7)"} strokeWidth={px(halo)} strokeLinecap="round" strokeLinejoin="round" />
                        <path d={d} fill="none" stroke={item.stroke || "#8fd0e8"} strokeWidth={px(width)} strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {view && (
        <svg className="leaders" aria-hidden="true">
          {leaders.map((line) => (
            <line key={line.key} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
          ))}
        </svg>
      )}

      {view &&
        labels.map((label) => (
          <div
            key={label.key}
            ref={(node) => {
              if (node) labelNodes.current[label.key] = node;
              else delete labelNodes.current[label.key];
            }}
            className={label.emphasis ? "map-label is-emphasis" : "map-label"}
            style={{ left: label.pos.x, top: label.pos.y }}
          >
            <span className="map-name">{label.item.short || label.item.name}</span>
            {label.item.biblical && <span className="map-bib">{label.item.biblical}</span>}
            {label.item.date && <span className="map-date">{label.item.date}</span>}
          </div>
        ))}

      {view &&
        pins.map((pin) => {
          const pos = toScreen(pin.item.anchor[0], pin.item.anchor[1]);
          const revealed = pin.state === "revealed";
          const name = pin.item.short || pin.item.name;
          return (
            <button
              key={pin.item.id}
              type="button"
              className={`pin pin-${pin.state || "idle"}`}
              data-place={pin.item.id}
              style={{ left: pos.x, top: pos.y }}
              aria-pressed={revealed}
              aria-label={
                pin.number
                  ? revealed
                    ? `${pin.number}, ${name}${pin.item.biblical ? `, ${pin.item.biblical}` : ""}`
                    : `Place ${pin.number}, not yet revealed`
                  : name
              }
              onClick={() => onPin?.(pin.item.id)}
            >
              <span className="pin-dot" />
              {pin.number != null && <span className="pin-num">{revealed ? "✓" : pin.number}</span>}
            </button>
          );
        })}

      {tapEnabled && focused && cross && <div className="crosshair" style={{ left: cross.x, top: cross.y }} />}

      <div className="zoom-controls">
        <button type="button" aria-label="Zoom in" onClick={() => view && zoomAt(view.vw / 2, view.vh / 2, view.z * 1.3)}>
          +
        </button>
        <button type="button" aria-label="Zoom out" onClick={() => view && zoomAt(view.vw / 2, view.vh / 2, view.z / 1.3)}>
          −
        </button>
        <button type="button" aria-label="Fit the whole map" onClick={fit}>
          Fit
        </button>
      </div>
    </div>
  );
}
