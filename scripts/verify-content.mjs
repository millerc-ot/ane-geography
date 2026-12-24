import { items, lesson, units } from "../src/data/content.js";
import { pointInRing, distKm, geoMatch, projectNorm, unprojectNorm } from "../src/geo.js";

const byId = Object.fromEntries(items.map((item) => [item.id, item]));
const required = [
  "Mediterranean Sea",
  "Arabian Desert",
  "Mountains",
  "Fertile Crescent",
  "Egypt",
  "Israel",
  "Syria",
  "Assyria",
  "Babylon",
  "Persia",
  "Jerusalem",
  "Damascus",
  "Nineveh",
  "Susa",
  "Red Sea",
  "Persian Gulf",
  "Sea of Galilee",
  "Dead Sea",
  "Jordan River",
  "Nile River",
  "Euphrates River",
  "Tigris River",
];
const names = new Set(items.map((item) => item.name));
for (const name of required) {
  if (!names.has(name)) throw new Error(`missing ${name}`);
}

const babylon = byId["babylon-city"];
if (babylon.point[1] !== 32.54 || babylon.point[0] !== 44.42) {
  throw new Error(`Babylon point ${babylon.point}`);
}
if (byId.egypt.capitalId !== null) throw new Error("Egypt should have no capital");
if (byId["mediterranean-region"].inAll !== false) throw new Error("region Med should be omitted from All");
if (byId["mediterranean-region"].biblical || byId["mediterranean-sea"].biblical) throw new Error("Great Sea should be removed");
if (byId.syria.biblical !== "Aram") throw new Error("Aram");
if (byId["sea-of-galilee"].biblical) throw new Error("Chinnereth should be removed");
if (byId["sea-of-galilee"].short) throw new Error("Galilee map label should use the full Sea of Galilee name");
if (byId["dead-sea"].biblical !== "Salt Sea") throw new Error("Salt Sea");
if (byId["red-sea"].biblical) throw new Error("Yam Suph should be removed");
const banned = /Great Sea|Chinnereth|Yam Suph/;
for (const item of items) {
  if (banned.test(item.blurb || "") || banned.test(item.biblical || "")) throw new Error(`banned name on ${item.id}`);
}
for (const step of lesson) {
  if (banned.test(step.body || "") || banned.test(step.biblical || "")) throw new Error(`banned name on step ${step.id}`);
  if (step.unit === "waters" && [...step.shapes, ...step.labels, ...step.emphasis].includes("mediterranean-sea")) {
    throw new Error(`step ${step.id} still draws mediterranean-sea`);
  }
}
const euphratesStep = lesson.find((step) => step.id === "w-euphrates");
if (euphratesStep.pins.includes("nineveh") || euphratesStep.pinLabels.includes("nineveh")) {
  throw new Error("Nineveh should stay off the Euphrates page");
}
const tigrisStep = lesson.find((step) => step.id === "w-tigris");
if (!tigrisStep.pins.includes("nineveh") || !tigrisStep.pinLabels.includes("nineveh")) {
  throw new Error("Nineveh should appear on the Tigris page");
}
const endStep = lesson.find((step) => step.id === "end");
if (endStep.labels.includes("euphrates") || endStep.labels.includes("tigris") || endStep.labels.includes("fertile-crescent")) {
  throw new Error("End screen should keep Euphrates, Tigris, and Fertile Crescent labels off");
}
if (!endStep.shapes.includes("euphrates") || !endStep.shapes.includes("tigris") || !endStep.shapes.includes("persian-gulf")) {
  throw new Error("End screen should still draw the rivers and the Persian Gulf");
}

const quizzes = {
  regions: items.filter((item) => item.quiz && item.unit === "regions"),
  nations: items.filter((item) => item.quiz && item.unit === "nations"),
  capitals: items.filter((item) => item.quiz && item.unit === "capitals"),
  waters: items.filter((item) => item.quiz && item.unit === "waters"),
};
if (quizzes.regions.length !== 4) throw new Error("regions");
if (quizzes.nations.length !== 6) throw new Error("nations");
if (quizzes.capitals.length !== 5) throw new Error("capitals");
if (quizzes.waters.length !== 9) throw new Error("waters");
const all = items.filter((item) => item.quiz && item.inAll !== false);
if (all.length !== 23) throw new Error(`all count ${all.length}`);

function inside(id, lon, lat) {
  const item = byId[id];
  const ok = item.polygons?.some((ring) => pointInRing(lon, lat, ring));
  if (!ok) throw new Error(`${id} does not contain ${lon}, ${lat}`);
}
inside("mediterranean-region", 31.7, 34.15);
inside("arabian-desert", 40.69, 30.61);
inside("mountains", 46.5, 37.05);
inside("fertile-crescent", 40.4, 36.25);
inside("egypt", 31.15, 28.85);
inside("israel", 35.21, 31.77);
inside("syria", 36.29, 33.51);
inside("assyria", 43.15, 36.36);
inside("babylon", 44.42, 32.54);
inside("persia", 48.24, 32.19);
inside("mediterranean-sea", 32.2, 34.2);
inside("red-sea", 35.4, 26.4);
inside("persian-gulf", 50.2, 27.8);
inside("sea-of-galilee", 35.588, 32.811);
inside("dead-sea", 35.49, 31.53);

if (!geoMatch(byId.jerusalem, 35.21, 31.77, byId)) throw new Error("jerusalem geo");
if (distKm(44.42, 32.54, 44.13, 32.66) < 20) throw new Error("babylon still on the old dot");

for (const step of lesson) {
  for (const id of [...step.shapes, ...step.labels, ...step.emphasis, ...step.ghosts, ...step.pins, ...step.pinLabels]) {
    if (!byId[id]) throw new Error(`step ${step.id} unknown id ${id}`);
  }
  if (step.unit !== "end" && !units.some((unit) => unit.id === step.unit)) {
    throw new Error(`step unit ${step.unit}`);
  }
}

const [x, y] = projectNorm(40.5, 32);
const [lon, lat] = unprojectNorm(x, y);
if (Math.abs(lon - 40.5) > 1e-6 || Math.abs(lat - 32) > 1e-4) {
  throw new Error(`roundtrip ${lon}, ${lat}`);
}

console.log(`ok: ${items.length} items, ${lesson.length} steps, all-quiz ${all.length}`);
