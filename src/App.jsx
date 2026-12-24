import { useEffect, useMemo, useRef, useState } from "react";
import MapView from "./MapView.jsx";
import { course, credits, items, lesson, units } from "./data/content.js";
import { choicesFor, isCorrectTap, shuffle } from "./geo.js";
import { loadProgress, recordBest, saveProgress } from "./storage.js";

const byId = Object.fromEntries(items.map((item) => [item.id, item]));
const Z = {
  mountains: 1,
  "mediterranean-region": 2,
  "mediterranean-sea": 1,
  "fertile-crescent": 3,
  "arabian-desert": 4,
  "red-sea": 2,
  "persian-gulf": 2,
  "sea-of-galilee": 6,
  "dead-sea": 6,
};

function zOf(item) {
  return item.z ?? Z[item.id] ?? 3;
}

function orderShapes(list) {
  return list.slice().sort((a, b) => {
    const aLine = a.item.lines && !a.item.polygons ? 1 : 0;
    const bLine = b.item.lines && !b.item.polygons ? 1 : 0;
    if (aLine !== bLine) return aLine - bLine;
    return zOf(a.item) - zOf(b.item);
  });
}

function poolFor(unitId) {
  if (unitId === "all") return items.filter((item) => item.quiz && item.inAll !== false);
  return items.filter((item) => item.quiz && item.unit === unitId);
}

function unitTitle(unitId) {
  if (unitId === "all") return "All of Part 1";
  if (unitId === "end") return "Finished";
  return units.find((unit) => unit.id === unitId)?.title ?? unitId;
}

function panelClass(mode, step) {
  if (mode === "quiz") return "panel is-quiz";
  const compact = step?.id === "regions-crescent" || step?.id === "nations-roadmap" || step?.id === "end";
  return compact ? "panel is-compact" : "panel";
}

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function fullscreenSupported() {
  if (typeof document === "undefined") return false;
  const root = document.documentElement;
  const canRequest = typeof root.requestFullscreen === "function" || typeof root.webkitRequestFullscreen === "function";
  if (!canRequest) return false;
  if (document.fullscreenEnabled === false) return false;
  if (document.webkitFullscreenEnabled === false && document.fullscreenEnabled !== true) return false;
  return true;
}

function enterFullscreen() {
  const root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  return request?.call(root);
}

function leaveFullscreen() {
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  return exit?.call(document);
}

function FullscreenIcon({ exiting }) {
  return (
    <svg className="fs-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {exiting ? (
        <path
          d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function PanelScroll({ resetKey, cue, children }) {
  const ref = useRef(null);
  const [moreBelow, setMoreBelow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => {
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      setMoreBelow(remaining > 6);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [resetKey]);

  useEffect(() => {
    ref.current?.scrollTo?.(0, 0);
  }, [resetKey]);

  return (
    <div className={moreBelow ? "panel-scroll-wrap has-more" : "panel-scroll-wrap"}>
      <div className="panel-scroll" ref={ref} id="lesson-text">
        {children}
      </div>
      {cue && moreBelow && (
        <div className="scroll-cue" aria-hidden="true">
          More below
        </div>
      )}
    </div>
  );
}

function rich(text) {
  return text.split(/\n\n/).map((para, i) => (
    <p key={i}>
      {para.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith("**") ? <strong key={j}>{part.slice(2, -2)}</strong> : part,
      )}
    </p>
  ));
}

function lessonShapes(step) {
  const emphasis = new Set(step.emphasis);
  const labels = new Set(step.labels);
  const dimOthers = emphasis.size > 0;
  const ghosts = step.ghosts.map((id) => ({ item: byId[id], role: "ghost", labeled: false }));
  const main = step.shapes.map((id) => ({
    item: byId[id],
    role: emphasis.has(id) ? "emphasis" : dimOthers ? "dim" : "normal",
    labeled: labels.has(id),
  }));
  return orderShapes([...ghosts, ...main]);
}

function lessonPins(step) {
  const labels = new Set(step.pinLabels);
  const emphasis = new Set(step.emphasis);
  return step.pins.map((id) => ({
    item: byId[id],
    label: labels.has(id),
    state: emphasis.has(id) ? "target" : "idle",
  }));
}

function drawnItem(item) {
  return item?.id === "mediterranean-sea" ? byId["mediterranean-region"] : item;
}

function highlightModel(item, withLabel) {
  const shapes = [];
  const pins = [];
  const tiny = item.kind === "capital" || item.kind === "river" || item.id === "sea-of-galilee" || item.id === "dead-sea" || item.id === "syria";
  if (tiny) pins.push({ item, label: item.kind === "capital" && withLabel, state: "target" });
  if (item.kind === "capital") {
    const nation = items.find((entry) => entry.capitalId === item.id);
    if (nation) shapes.push({ item: nation, role: "ghost", labeled: false });
  } else {
    shapes.push({ item: drawnItem(item), role: "emphasis", labeled: withLabel });
  }
  return { shapes: orderShapes(shapes), pins };
}

function exploreShapes(unitId, pool) {
  if (unitId === "capitals") {
    return orderShapes(
      items.filter((item) => item.unit === "nations").map((item) => ({ item, role: "ghost", labeled: false })),
    );
  }
  if (unitId === "all") {
    return orderShapes(
      pool.map((item) => ({
        item: drawnItem(item),
        role: item.kind === "river" ? "normal" : "ghost",
        labeled: false,
      })),
    );
  }
  return orderShapes(
    pool.map((item) => ({
      item: drawnItem(item),
      role: item.prominent ? "emphasis" : "normal",
      labeled: false,
    })),
  );
}

const MODES = [
  { id: "explore", title: "Explore", hint: "Tap a number, name it, then reveal." },
  { id: "find", title: "Find it", hint: "The app names a place. You tap the map." },
  { id: "name", title: "Name it", hint: "A place lights up. You choose its name." },
];

export default function App() {
  const saved = useMemo(() => loadProgress(), []);
  const initialIndex = Math.max(0, lesson.findIndex((step) => step.id === saved.lessonId));
  const [mode, setMode] = useState("title");
  const [lessonIndex, setLessonIndex] = useState(initialIndex === -1 ? 0 : initialIndex);
  const [progress, setProgress] = useState(saved);
  const [now, setNow] = useState(false);
  const [about, setAbout] = useState(false);
  const [picker, setPicker] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(() => fullscreenSupported());
  const [hiRes, setHiRes] = useState(() => window.innerWidth >= 1200);
  const [wide, setWide] = useState(() => window.innerWidth >= 980);
  const [quiz, setQuiz] = useState(null);

  useEffect(() => {
    const onResize = () => {
      setHiRes(window.innerWidth >= 1200);
      setWide(window.innerWidth >= 980);
    };
    const onFull = () => setPresenting(Boolean(fullscreenElement()));
    setCanFullscreen(fullscreenSupported());
    window.addEventListener("resize", onResize);
    document.addEventListener("fullscreenchange", onFull);
    document.addEventListener("webkitfullscreenchange", onFull);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("fullscreenchange", onFull);
      document.removeEventListener("webkitfullscreenchange", onFull);
    };
  }, []);

  const step = lesson[lessonIndex];
  const panelResetKey = `${mode}:${lessonIndex}:${quiz?.step ?? ""}:${quiz?.phase ?? ""}:${quiz?.reviewIndex ?? ""}`;

  useEffect(() => {
    if (mode !== "quiz" || quiz?.phase !== "feedback") return undefined;
    const frame = requestAnimationFrame(() => {
      const feedback = document.querySelector(".panel.is-quiz .feedback");
      const scroll = document.querySelector(".panel.is-quiz .panel-scroll");
      if (!feedback || !scroll) return;
      const fb = feedback.getBoundingClientRect();
      const box = scroll.getBoundingClientRect();
      if (fb.bottom > box.bottom - 4 || fb.top < box.top + 4) {
        feedback.scrollIntoView({ block: "nearest" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [mode, quiz?.phase, quiz?.step]);

  function persist(next) {
    setProgress(next);
    saveProgress(next);
  }

  function goLesson(index) {
    const next = Math.max(0, Math.min(lesson.length - 1, index));
    setLessonIndex(next);
    setMode("lesson");
    setPicker(false);
    persist({ ...progress, lessonId: lesson[next].id });
  }

  function startQuiz(unitId, quizMode, onlyIds) {
    const pool = poolFor(unitId);
    const source = onlyIds ? pool.filter((item) => onlyIds.includes(item.id)) : pool;
    const order = shuffle(source);
    const first = order[0];
    setQuiz({
      unitId,
      quizMode,
      pool,
      order: order.map((item) => item.id),
      step: 0,
      phase: quizMode === "explore" ? "explore" : "ask",
      results: [],
      revealed: {},
      selected: null,
      choices: quizMode === "name" && first ? choicesFor(first, pool) : [],
      cursor: 0,
      missedOnly: Boolean(onlyIds),
      reviewIds: [],
      reviewIndex: 0,
    });
    setMode("quiz");
    setPicker(false);
  }

  function revealExplore(id) {
    setQuiz((current) => {
      if (!current) return current;
      if (current.selected !== id) return { ...current, selected: id };
      return { ...current, revealed: { ...current.revealed, [id]: true } };
    });
  }

  function moveExplore(delta) {
    setQuiz((current) => {
      if (!current) return current;
      const index = Math.max(0, current.order.indexOf(current.selected));
      const next = current.order[(index + delta + current.order.length) % current.order.length];
      return { ...current, selected: current.selected ? next : current.order[0] };
    });
  }

  function answerFind(info) {
    setQuiz((current) => {
      if (!current || current.phase !== "ask") return current;
      const item = byId[current.order[current.step]];
      const correct = isCorrectTap(item, info.lon, info.lat, current.pool, byId, info.sx, info.sy, info.toScreen);
      return {
        ...current,
        phase: "feedback",
        results: [...current.results, { id: item.id, correct }],
      };
    });
  }

  function answerName(choiceId) {
    setQuiz((current) => {
      if (!current || current.phase !== "ask") return current;
      const item = byId[current.order[current.step]];
      return {
        ...current,
        phase: "feedback",
        results: [...current.results, { id: item.id, correct: choiceId === item.id, choiceId }],
      };
    });
  }

  function nextQuestion() {
    if (!quiz) return;
    const nextStep = quiz.step + 1;
    if (nextStep >= quiz.order.length) {
      const correct = quiz.results.filter((result) => result.correct).length;
      if (!quiz.missedOnly) {
        const best = recordBest(progress.best, `${quiz.unitId}:${quiz.quizMode}`, correct, quiz.results.length);
        persist({ ...progress, best });
      }
      setQuiz({
        ...quiz,
        phase: "summary",
        reviewIds: quiz.results.filter((result) => !result.correct).map((result) => result.id),
      });
      return;
    }
    const item = byId[quiz.order[nextStep]];
    setQuiz({
      ...quiz,
      step: nextStep,
      phase: "ask",
      cursor: 0,
      choices: quiz.quizMode === "name" ? choicesFor(item, quiz.pool) : [],
    });
  }

  function reviewNext() {
    setQuiz((current) => {
      if (!current) return current;
      if (current.reviewIndex >= current.reviewIds.length - 1) return { ...current, phase: "summary" };
      return { ...current, reviewIndex: current.reviewIndex + 1 };
    });
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const typing = event.target.closest?.("input, select, textarea");
      if (typing) return;
      if (event.key === "Escape") {
        setAbout(false);
        setPicker(false);
        return;
      }
      if (event.key === "t" || event.key === "T") {
        if (mode !== "title") setNow((value) => !value);
        return;
      }
      if ((event.key === "f" || event.key === "F") && mode !== "title") {
        if (canFullscreen) togglePresent();
        return;
      }
      if (about || picker) return;
      const onButton = event.target.closest?.("button");
      if (mode === "lesson") {
        if (event.key === "ArrowRight" || event.key === "PageDown") {
          event.preventDefault();
          goLesson(lessonIndex + 1);
        } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
          event.preventDefault();
          if (lessonIndex === 0) setMode("title");
          else goLesson(lessonIndex - 1);
        } else if ((event.key === " " || event.key === "Enter") && !onButton) {
          event.preventDefault();
          if (lessonIndex < lesson.length - 1) goLesson(lessonIndex + 1);
        } else if (event.key === "Home") {
          event.preventDefault();
          goLesson(0);
        } else if (event.key === "End") {
          event.preventDefault();
          goLesson(lesson.length - 1);
        }
        return;
      }
      if (mode !== "quiz" || !quiz) return;
      if (event.target.closest?.(".map-vp")) return;
      if (quiz.quizMode === "explore" && quiz.phase === "explore") {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          moveExplore(1);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          moveExplore(-1);
        } else if ((event.key === "Enter" || event.key === " ") && quiz.selected && !onButton) {
          event.preventDefault();
          revealExplore(quiz.selected);
        }
        return;
      }
      if (quiz.phase === "review" && (event.key === "Enter" || event.key === "ArrowRight") && !onButton) {
        event.preventDefault();
        reviewNext();
        return;
      }
      if (quiz.phase === "feedback" && (event.key === "Enter" || event.key === " " || event.key === "ArrowRight") && !onButton) {
        event.preventDefault();
        nextQuestion();
        return;
      }
      if (quiz.quizMode === "name" && quiz.phase === "ask") {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          setQuiz((current) => ({ ...current, cursor: (current.cursor + 1) % current.choices.length }));
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          setQuiz((current) => ({
            ...current,
            cursor: (current.cursor - 1 + current.choices.length) % current.choices.length,
          }));
        } else if (event.key >= "1" && event.key <= "4") {
          const choice = quiz.choices[Number(event.key) - 1];
          if (choice) answerName(choice.id);
        } else if ((event.key === "Enter" || event.key === " ") && !onButton) {
          event.preventDefault();
          const choice = quiz.choices[quiz.cursor];
          if (choice) answerName(choice.id);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function togglePresent() {
    if (!fullscreenSupported()) return;
    const action = fullscreenElement() ? leaveFullscreen() : enterFullscreen();
    action?.catch?.(() => {});
  }

  const hasContinue = Boolean(saved.lessonId);

  let shapes = [];
  let pins = [];
  let tapEnabled = false;
  if (mode === "lesson") {
    shapes = lessonShapes(step);
    pins = lessonPins(step);
  } else if (mode === "quiz" && quiz) {
    const model = quizMap(quiz);
    shapes = model.shapes;
    pins = model.pins;
    tapEnabled = model.tapEnabled;
  }

  return (
    <div className={presenting ? "app is-presenting" : "app"}>
      <a className="skip" href="#lesson-text">
        Skip to the lesson text
      </a>
      {mode === "title" ? (
        <Title
          hasContinue={hasContinue}
          onBegin={() => goLesson(0)}
          onContinue={() => {
            const index = lesson.findIndex((entry) => entry.id === progress.lessonId);
            goLesson(index < 0 ? 0 : index);
          }}
          onQuiz={() => setPicker("regions")}
        />
      ) : (
        <>
          <header className="topbar">
            <button type="button" className="brand" onClick={() => setMode("title")}>
              <span className="brand-kicker">{course.writtenBy}</span>
              <span className="brand-kicker">{course.designation}</span>
              <span className="brand-title">OT Geography</span>
            </button>
            <nav className="units" aria-label="Units">
              {units.map((unit) => (
                <button
                  key={unit.id}
                  type="button"
                  aria-current={mode === "lesson" && step.unit === unit.id ? "true" : undefined}
                  onClick={() => goLesson(lesson.findIndex((entry) => entry.unit === unit.id))}
                >
                  {unit.title}
                </button>
              ))}
            </nav>
            <div className="tools">
              <button type="button" className={now ? "toggle is-on" : "toggle"} aria-pressed={now} onClick={() => setNow((value) => !value)}>
                Then &amp; now
                <span>{now ? "Now" : "Then"}</span>
              </button>
              <button type="button" onClick={() => setPicker(step.unit === "end" ? "all" : step.unit)}>
                Quiz
              </button>
              {canFullscreen && (
                <button
                  type="button"
                  className="fs-btn"
                  onClick={togglePresent}
                  aria-label={presenting ? "Exit full screen" : "Full screen"}
                  title={presenting ? "Exit full screen" : "Full screen"}
                >
                  <FullscreenIcon exiting={presenting} />
                  <span>{presenting ? "Exit full screen" : "Full screen"}</span>
                </button>
              )}
              <button type="button" onClick={() => setAbout(true)}>
                About
              </button>
            </div>
          </header>
          <div className="stage">
            <MapView
              shapes={shapes}
              pins={pins}
              now={now}
              hiRes={hiRes}
              labeledOverlay={now && wide}
              tapEnabled={tapEnabled}
              onTap={answerFind}
              onPin={(id) => {
                if (quiz?.quizMode === "explore") revealExplore(id);
              }}
            />
            <section className={panelClass(mode, step)} aria-live="polite">
              <PanelScroll resetKey={panelResetKey} cue={mode === "quiz"}>
                {mode === "lesson" ? (
                  <LessonPanel step={step} index={lessonIndex} />
                ) : (
                  <QuizPanel
                    quiz={quiz}
                    best={progress.best}
                    onAnswer={answerName}
                  />
                )}
              </PanelScroll>
              {mode === "quiz" && quiz && (
                <QuizActions
                  quiz={quiz}
                  onReveal={() => quiz.selected && revealExplore(quiz.selected)}
                  onRevealAll={() =>
                    setQuiz((current) => ({
                      ...current,
                      revealed: Object.fromEntries(current.order.map((id) => [id, true])),
                    }))
                  }
                  onReset={() => setQuiz((current) => ({ ...current, revealed: {}, selected: null }))}
                  onNext={nextQuestion}
                  onReview={() => setQuiz((current) => ({ ...current, phase: "review", reviewIndex: 0 }))}
                  onReviewNext={reviewNext}
                  onRetryMissed={() => startQuiz(quiz.unitId, quiz.quizMode, quiz.reviewIds)}
                  onRetryAll={() => startQuiz(quiz.unitId, quiz.quizMode)}
                  onDone={() => setMode("lesson")}
                />
              )}
              {mode === "lesson" && (
                <div className="panel-nav">
                  <button type="button" onClick={() => (lessonIndex === 0 ? setMode("title") : goLesson(lessonIndex - 1))}>
                    Back
                  </button>
                  <label className="scrubber">
                    <span className="sr-only">Lesson step</span>
                    <input
                      type="range"
                      min={0}
                      max={lesson.length - 1}
                      value={lessonIndex}
                      onChange={(event) => goLesson(Number(event.target.value))}
                    />
                    <span>
                      {lessonIndex + 1} / {lesson.length}
                    </span>
                  </label>
                  <button
                    type="button"
                    className="primary"
                    disabled={lessonIndex >= lesson.length - 1}
                    onClick={() => goLesson(lessonIndex + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </section>
          </div>
        </>
      )}
      {picker && (
        <Picker
          best={progress.best}
          initialUnit={typeof picker === "string" ? picker : "regions"}
          onClose={() => setPicker(false)}
          onStart={startQuiz}
        />
      )}
      {about && <About onClose={() => setAbout(false)} />}
    </div>
  );
}

function quizMap(quiz) {
  if (quiz.phase === "summary") return { shapes: [], pins: [], tapEnabled: false };
  if (quiz.quizMode === "explore") {
    const pins = quiz.order.map((id, index) => ({
      item: byId[id],
      number: index + 1,
      label: Boolean(quiz.revealed[id]),
      state: quiz.revealed[id] ? "revealed" : quiz.selected === id ? "selected" : "idle",
    }));
    return { shapes: exploreShapes(quiz.unitId, quiz.order.map((id) => byId[id])), pins, tapEnabled: false };
  }
  if (quiz.phase === "review") {
    const item = byId[quiz.reviewIds[quiz.reviewIndex]];
    const model = highlightModel(item, true);
    return { ...model, tapEnabled: false };
  }
  const item = byId[quiz.order[quiz.step]];
  if (quiz.quizMode === "find") {
    if (quiz.phase === "ask") return { shapes: [], pins: [], tapEnabled: true };
    return { ...highlightModel(item, true), tapEnabled: false };
  }
  return { ...highlightModel(item, quiz.phase === "feedback"), tapEnabled: false };
}

function Title({ hasContinue, onBegin, onContinue, onQuiz }) {
  const base = import.meta.env.BASE_URL;
  return (
    <div className="title">
      <img src={`${base}media/title.jpg`} alt="A river valley with snow-covered mountains beyond." />
      <div className="title-scrim">
        <h1 className="rise d1">{course.title}</h1>
        <p className="subtitle rise d2">{course.subtitle}</p>
        <p className="part rise d3">{course.part}</p>
        <div className="title-actions rise d3">
          <button type="button" className="primary" onClick={onBegin}>
            Begin the lesson
          </button>
          {hasContinue && (
            <button type="button" onClick={onContinue}>
              Continue
            </button>
          )}
          <button type="button" onClick={onQuiz}>
            Practice quiz
          </button>
        </div>
      </div>
    </div>
  );
}

function LessonPanel({ step, index }) {
  const inUnit = lesson.filter((entry) => entry.unit === step.unit);
  const place = inUnit.findIndex((entry) => entry.id === step.id) + 1;
  return (
    <>
      <p className="kicker">
        {unitTitle(step.unit)}
        {step.unit !== "end" && ` · ${place} of ${inUnit.length}`}
      </p>
      <h2>{step.title}</h2>
      {step.biblical && <p className="biblical">{step.biblical}</p>}
      {rich(step.body)}
      {step.quizPrompt && <p className="hint">When you are ready, open Quiz and try this unit: Explore, Find it, or Name it.</p>}
      {step.end && (
        <p className="hint">
          Step {index + 1} is the end of Part 1. Use the unit buttons to review, or open Quiz and choose All of Part 1.
        </p>
      )}
    </>
  );
}

function QuizActions({ quiz, onReveal, onRevealAll, onReset, onNext, onReview, onReviewNext, onRetryMissed, onRetryAll, onDone }) {
  if (quiz.quizMode === "explore") {
    const selected = quiz.selected ? byId[quiz.selected] : null;
    const shown = selected && quiz.revealed[selected.id];
    return (
      <div className="row">
        <button type="button" className="primary" disabled={!selected || shown} onClick={onReveal}>
          Reveal
        </button>
        <button type="button" onClick={onRevealAll}>
          Reveal all
        </button>
        <button type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    );
  }
  if (quiz.phase === "summary") {
    const missed = quiz.reviewIds;
    return (
      <div className="row">
        {missed.length > 0 && (
          <button type="button" className="primary" onClick={onReview}>
            Review missed
          </button>
        )}
        {missed.length > 0 && (
          <button type="button" onClick={onRetryMissed}>
            Retry missed
          </button>
        )}
        <button type="button" onClick={onRetryAll}>
          Retry all
        </button>
        <button type="button" onClick={onDone}>
          Back to lesson
        </button>
      </div>
    );
  }
  if (quiz.phase === "review") {
    const last = quiz.reviewIndex >= quiz.reviewIds.length - 1;
    return (
      <div className="row">
        <button type="button" className="primary" onClick={last ? onRetryMissed : onReviewNext}>
          {last ? "Retry missed" : "Next"}
        </button>
        <button type="button" onClick={onDone}>
          Back to lesson
        </button>
      </div>
    );
  }
  if (quiz.phase !== "feedback") return null;
  return (
    <div className="row">
      <button type="button" className="primary" onClick={onNext}>
        {quiz.step + 1 >= quiz.order.length ? "See score" : "Next"}
      </button>
    </div>
  );
}

function QuizPanel({ quiz, best, onAnswer }) {
  const bestKey = `${quiz.unitId}:${quiz.quizMode}`;
  const bestScore = best[bestKey];
  if (quiz.quizMode === "explore") {
    const selected = quiz.selected ? byId[quiz.selected] : null;
    const shown = selected && quiz.revealed[selected.id];
    const revealedCount = quiz.order.filter((id) => quiz.revealed[id]).length;
    return (
      <>
        <p className="kicker">
          {unitTitle(quiz.unitId)} · Explore
        </p>
        <h2>Name it in your head, then reveal.</h2>
        <p>Tap a number on the map. Decide what it is. Tap it again, or press Reveal. Nothing is scored.</p>
        <p className="score-line">
          Revealed {revealedCount} of {quiz.order.length}
        </p>
        {selected && !shown && (
          <p className="prompt">
            Place {quiz.order.indexOf(selected.id) + 1}. What is it?
          </p>
        )}
        {shown && <AnswerBlock item={selected} />}
      </>
    );
  }

  if (quiz.phase === "summary") {
    const correct = quiz.results.filter((result) => result.correct).length;
    const missed = quiz.reviewIds.map((id) => byId[id]);
    return (
      <>
        <p className="kicker">
          {unitTitle(quiz.unitId)} · {modeTitle(quiz.quizMode)}
        </p>
        <h2>
          {correct} of {quiz.results.length}
        </h2>
        <p>{correct === quiz.results.length ? "You placed every one." : "Here is what to look at again."}</p>
        {!quiz.missedOnly && bestScore && (
          <p className="score-line">
            Best saved on this device: {bestScore.correct}/{bestScore.total}
          </p>
        )}
        {missed.length > 0 && (
          <ul className="missed">
            {missed.map((item) => (
              <li key={item.id}>
                {item.name}
                {item.biblical ? ` — ${item.biblical}` : ""}
              </li>
            ))}
          </ul>
        )}
      </>
    );
  }

  if (quiz.phase === "review") {
    const item = byId[quiz.reviewIds[quiz.reviewIndex]];
    return (
      <>
        <p className="kicker">
          Review {quiz.reviewIndex + 1} of {quiz.reviewIds.length}
        </p>
        <AnswerBlock item={item} />
      </>
    );
  }

  const item = byId[quiz.order[quiz.step]];
  const result = quiz.phase === "feedback" ? quiz.results[quiz.results.length - 1] : null;
  return (
    <>
      <p className="kicker">
        {unitTitle(quiz.unitId)} · {modeTitle(quiz.quizMode)} · {quiz.step + 1} of {quiz.order.length}
      </p>
      {quiz.quizMode === "find" && quiz.phase === "ask" && (
        <>
          <h2>Tap {item.name}</h2>
          <p>Zoom in if you need a closer look. A tap on the place itself counts, and so does a tap within a generous radius.</p>
        </>
      )}
      {quiz.quizMode === "name" && (
        <>
          <h2>What is highlighted?</h2>
          <div className="choices" role="group" aria-label="Answers">
            {quiz.choices.map((choice, index) => {
              const correctChoice = result && choice.id === item.id;
              const wrongChoice = result && result.choiceId === choice.id && !result.correct;
              return (
                <button
                  key={choice.id}
                  type="button"
                  className={[
                    "choice",
                    quiz.phase === "ask" && index === quiz.cursor ? "is-cursor" : "",
                    correctChoice ? "is-correct" : "",
                    wrongChoice ? "is-wrong" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  disabled={quiz.phase !== "ask"}
                  onClick={() => onAnswer(choice.id)}
                >
                  <span className="choice-key">{index + 1}</span>
                  {choice.name}
                </button>
              );
            })}
          </div>
        </>
      )}
      {result && (
        <div className={result.correct ? "feedback ok" : "feedback no"} role="status">
          <p>{result.correct ? "Yes." : "Not quite. Here it is."}</p>
          <AnswerBlock item={item} />
        </div>
      )}
      {bestScore && quiz.phase === "ask" && (
        <p className="score-line">
          Best: {bestScore.correct}/{bestScore.total}
        </p>
      )}
    </>
  );
}

function AnswerBlock({ item }) {
  return (
    <div className="answer-block">
      <h2>{item.name}</h2>
      {item.biblical && <p className="biblical">{item.biblical}</p>}
      {item.date && <p className="biblical">{item.date}</p>}
      {item.nation && <p className="hint">{item.nation}</p>}
      <p>{item.blurb}</p>
    </div>
  );
}

function modeTitle(id) {
  return MODES.find((mode) => mode.id === id)?.title ?? id;
}

function Picker({ best, onClose, onStart, initialUnit }) {
  const [unitId, setUnitId] = useState(initialUnit || "regions");
  const [quizMode, setQuizMode] = useState("explore");
  const options = [...units.map((unit) => unit.id), "all"];
  const score = best[`${unitId}:${quizMode}`];
  return (
    <div className="modal-back" role="presentation" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quiz-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="kicker">Practice</p>
        <h2 id="quiz-title">Quiz</h2>
        <p>Scores stay in this browser only. There is no account.</p>
        <fieldset>
          <legend>Unit</legend>
          <div className="row wrap">
            {options.map((id) => (
              <button key={id} type="button" aria-pressed={unitId === id} onClick={() => setUnitId(id)}>
                {unitTitle(id)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Mode</legend>
          <div className="mode-list">
            {MODES.map((entry) => (
              <button key={entry.id} type="button" aria-pressed={quizMode === entry.id} onClick={() => setQuizMode(entry.id)}>
                <strong>{entry.title}</strong>
                <span>{entry.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>
        <p className="score-line">{score ? `Best ${modeTitle(quizMode)}: ${score.correct}/${score.total}` : "No score saved yet."}</p>
        <div className="row">
          <button type="button" className="primary" onClick={() => onStart(unitId, quizMode)}>
            Start
          </button>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function About({ onClose }) {
  return (
    <div className="modal-back" role="presentation" onMouseDown={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <p className="kicker">About</p>
        <h2 id="about-title">Part 1</h2>
        <p>
          {course.part}. Progress and best scores are saved on this device only.
        </p>
        <h3>Keys</h3>
        <ul>
          <li>Lesson: Left and Right, or Space, to move. Home and End jump.</li>
          <li>T switches Then and now. F toggles full screen.</li>
          <li>Map: plus and minus zoom, 0 fits the map. Arrows pan, or move the crosshair in Find it. Enter answers.</li>
          <li>Name it: keys 1 to 4, or arrows and Enter.</li>
          <li>Explore: arrows move between numbers. Enter reveals the selected one.</li>
        </ul>
        <h3>Credits</h3>
        <ul>
          {credits.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <div className="row">
          <button type="button" className="primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
