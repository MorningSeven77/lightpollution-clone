import ts from "typescript";
import { readFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const require = createRequire(import.meta.url);
const cache = new Map();
const failures = [];

function fail(message) {
  failures.push(message);
}

function loadTs(rel) {
  const abs = path.join(root, rel);
  if (cache.has(abs)) return cache.get(abs).exports;
  const source = readFileSync(abs, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      jsx: ts.JsxEmit.React,
    },
    fileName: abs,
  }).outputText;
  const mod = { exports: {} };
  cache.set(abs, mod);
  const localRequire = (spec) => {
    if (spec.startsWith("@/")) {
      const base = path.join(root, "src", spec.slice(2));
      for (const ext of [".ts", ".tsx", ".json"]) {
        try {
          readFileSync(base + ext);
          if (ext === ".json") return require(base + ext);
          return loadTs(path.relative(root, base + ext));
        } catch {
          // try the next extension
        }
      }
      throw new Error(`Cannot resolve ${spec} from ${rel}`);
    }
    if (spec.startsWith(".")) {
      const target = path.resolve(path.dirname(abs), spec);
      if (target.endsWith(".json")) return require(target);
      return loadTs(path.relative(root, target.endsWith(".ts") ? target : `${target}.ts`));
    }
    return require(spec);
  };
  const runner = new Function("exports", "require", "module", "__filename", "__dirname", js);
  runner(mod.exports, localRequire, mod, abs, path.dirname(abs));
  return mod.exports;
}

function words(copy, locale) {
  const chunks = [
    copy.h1,
    copy.eyebrow,
    ...copy.lede,
    ...copy.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...copy.faq.flatMap((item) => [item.question, item.answer]),
  ];
  const text = chunks.join(" ");
  if (locale === "zh") {
    const cjk = text.match(/[\u3400-\u9fff]/g);
    return cjk ? cjk.length : 0;
  }
  return text.split(/\s+/).filter(Boolean).length;
}

const en = loadTs("src/content/guides/en.ts").enGuides;
const zh = loadTs("src/content/guides/zh.ts").zhGuides;
const { US_PLACE_IDS, STATE_PLACE_IDS } = loadTs("src/content/guides/placeIndex.ts");
const places = require(path.join(root, "src/data/darkSkyPlaces.json"));
const placeIds = new Set(places.map((place) => place.id));
const sitemap = readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
const messages = {
  en: JSON.parse(readFileSync(path.join(root, "messages/en.json"), "utf8")),
  zh: JSON.parse(readFileSync(path.join(root, "messages/zh.json"), "utf8")),
};

const expected = [
  "us",
  "texas",
  "california",
  "colorado",
  "florida",
  "utah",
  "oregon",
  "michigan",
  "arizona",
  "minnesota",
  "wisconsin",
  "ohio",
  "washington",
  "nebraska",
  "nevada",
  "tennessee",
  "kentucky",
  "massachusetts",
  "parks",
  "milky-way",
  "night-sky",
  "what-is",
];

if (JSON.stringify(Object.keys(en)) !== JSON.stringify(expected)) {
  fail(`en slugs ${Object.keys(en).join(",")}`);
}
if (JSON.stringify(Object.keys(zh)) !== JSON.stringify(expected)) {
  fail(`zh slugs ${Object.keys(zh).join(",")}`);
}

for (const slug of expected) {
  const a = en[slug];
  const b = zh[slug];
  const aIds = a.sections.map((section) => section.id).join(",");
  const bIds = b.sections.map((section) => section.id).join(",");
  if (aIds !== bIds) fail(`${slug} section ids differ: ${aIds} vs ${bIds}`);
  if (words(a, "en") < 100) fail(`${slug} en words ${words(a, "en")}`);
  if (words(b, "zh") < 100) fail(`${slug} zh chars ${words(b, "zh")}`);
  if (!a.metaTitle || !a.metaDescription || !a.h1) fail(`${slug} en meta incomplete`);
  if (!b.metaTitle || !b.metaDescription || !b.h1) fail(`${slug} zh meta incomplete`);
  if (a.h1 === b.h1) fail(`${slug} Chinese H1 is the English H1`);
  if (slug === "washington" && STATE_PLACE_IDS.washington.length !== 0) {
    fail("washington place list is not empty");
  }
  if (slug === "massachusetts" && STATE_PLACE_IDS.massachusetts.length !== 0) {
    fail("massachusetts place list is not empty");
  }
}

const batch5Meta = {
  nebraska: {
    metaTitle: "Nebraska Dark Sky Map & Nebraska Light Pollution Map",
    metaDescription:
      "Open a Nebraska dark sky map for approximate Bortle class. Merritt Reservoir sits in the Sandhills west of the brighter Platte River cities.",
    h1: "Nebraska dark sky map",
    ids: [19580],
  },
  nevada: {
    metaTitle: "Nevada Dark Sky Map & Nevada Light Pollution Map",
    metaDescription:
      "Open a Nevada dark sky map for approximate Bortle class. Las Vegas and Reno are the bright metros; Great Basin and Massacre Rim are the pins here.",
    h1: "Nevada dark sky map",
    ids: [5360, 11681],
  },
  tennessee: {
    metaTitle: "Tennessee Dark Sky Map & Tennessee Light Pollution Map",
    metaDescription:
      "Open a Tennessee dark sky map for approximate Bortle class. Nashville and Memphis are brighter; Pickett and Obed sit on the Cumberland Plateau.",
    h1: "Tennessee dark sky map",
    ids: [1182, 8498],
  },
  kentucky: {
    metaTitle: "Kentucky Dark Sky Map & Kentucky Light Pollution Map",
    metaDescription:
      "Open a Kentucky dark sky map for approximate Bortle class. Louisville and Lexington are brighter; Mammoth Cave National Park is the pin stored here.",
    h1: "Kentucky dark sky map",
    ids: [17811],
  },
  massachusetts: {
    metaTitle: "Massachusetts Light Pollution Map & Dark Sky Map",
    metaDescription:
      "Open a Massachusetts light pollution map for approximate Bortle class. Boston and the coast are brighter; the west runs darker. No designated pins here.",
    h1: "Massachusetts light pollution map",
    ids: [],
  },
};

for (const [slug, spec] of Object.entries(batch5Meta)) {
  const copy = en[slug];
  if (!copy) {
    fail(`missing en guide ${slug}`);
    continue;
  }
  for (const key of ["metaTitle", "metaDescription", "h1"]) {
    if (copy[key] !== spec[key]) fail(`${slug} ${key} drifted: ${copy[key]}`);
  }
  if (copy.sections.length > 4) fail(`${slug} has ${copy.sections.length} sections`);
  if (copy.faq.length > 8) fail(`${slug} has ${copy.faq.length} faqs`);
  const count = words(copy, "en");
  if (count < 600) fail(`${slug} en words ${count} under 600`);
  if (JSON.stringify([...STATE_PLACE_IDS[slug]]) !== JSON.stringify(spec.ids)) {
    fail(`${slug} place ids ${[...STATE_PLACE_IDS[slug]]}`);
  }
}

for (const id of [1182, 8498]) {
  if ([...STATE_PLACE_IDS.kentucky].includes(id)) fail(`kentucky includes tennessee id ${id}`);
}

const usHrefs = new Set(en.us.related.map((item) => item.href));
for (const slug of Object.keys(STATE_PLACE_IDS)) {
  const href = `/light-pollution-map/${slug}`;
  if (!usHrefs.has(href)) fail(`US related links missing ${href}`);
}

const homeEn = messages.en.infoPanel.qa.find((item) => item.question.includes("specific US states"));
const homeZh = messages.zh.infoPanel.qa.find((item) => item.question.includes("具体城市"));
const enStateNames = [
  "Texas",
  "California",
  "Colorado",
  "Florida",
  "Utah",
  "Oregon",
  "Michigan",
  "Arizona",
  "Minnesota",
  "Wisconsin",
  "Ohio",
  "Washington",
  "Nebraska",
  "Nevada",
  "Tennessee",
  "Kentucky",
  "Massachusetts",
];
const zhStateNames = [
  "得克萨斯",
  "加利福尼亚",
  "科罗拉多",
  "佛罗里达",
  "犹他",
  "俄勒冈",
  "密歇根",
  "亚利桑那",
  "明尼苏达",
  "威斯康星",
  "俄亥俄",
  "华盛顿",
  "内布拉斯加",
  "内华达",
  "田纳西",
  "肯塔基",
  "马萨诸塞",
];
if (!homeEn) fail("homepage en state FAQ missing");
if (!homeZh) fail("homepage zh state FAQ missing");
for (const name of enStateNames) {
  if (!homeEn?.answer.includes(name)) fail(`homepage en FAQ missing ${name}`);
}
for (const name of zhStateNames) {
  if (!homeZh?.answer.includes(name)) fail(`homepage zh FAQ missing ${name}`);
}
const bannedNeighborPages = ["/light-pollution-map/virginia", "/light-pollution-map/idaho", "/light-pollution-map/pennsylvania", "/light-pollution-map/west-virginia"];
const guideCorpus = [
  readFileSync(path.join(root, "src/content/guides/en.ts"), "utf8"),
  readFileSync(path.join(root, "src/content/guides/zh.ts"), "utf8"),
].join("\n");
for (const href of bannedNeighborPages) {
  if (guideCorpus.includes(href)) fail(`unmerged neighbor linked: ${href}`);
}

for (const id of [...US_PLACE_IDS, ...Object.values(STATE_PLACE_IDS).flat()]) {
  if (!placeIds.has(id)) fail(`unknown place id ${id}`);
}

const stateSet = new Set(Object.values(STATE_PLACE_IDS).flat());
for (const id of stateSet) {
  if (!US_PLACE_IDS.includes(id)) fail(`state id ${id} missing from US list`);
}

const requiredPaths = [
  "/star-map",
  "/us-light-pollution-map",
  "/dark-sky-parks",
  "/where-to-see-the-milky-way",
  "/night-sky-without-light-pollution",
  "/what-is-light-pollution",
  ...Object.keys(STATE_PLACE_IDS).map((slug) => `/light-pollution-map/${slug}`),
];
for (const href of requiredPaths) {
  if (!sitemap.includes(`"${href}"`)) fail(`sitemap missing ${href}`);
}

const forbidden = [
  "light polution",
  "light pollution mao",
  "light polition",
  "dark skys",
  "dark.skies",
  "locati0n",
  "light pollution pollution",
  "light pollution pics",
  "0 light pollution",
];
const corpus = [
  readFileSync(path.join(root, "src/content/guides/en.ts"), "utf8"),
  readFileSync(path.join(root, "src/content/guides/zh.ts"), "utf8"),
  readFileSync(path.join(root, "messages/en.json"), "utf8"),
  readFileSync(path.join(root, "messages/zh.json"), "utf8"),
]
  .join("\n")
  .toLowerCase();
for (const token of forbidden) {
  if (corpus.includes(token)) fail(`forbidden token present: ${token}`);
}

const guideKeys = Object.keys(messages.en.guides);
for (const key of guideKeys) {
  if (!(key in messages.zh.guides)) fail(`zh guides missing ${key}`);
}
if (JSON.stringify(Object.keys(messages.en.guides.stateNames)) !== JSON.stringify(Object.keys(STATE_PLACE_IDS))) {
  fail("stateNames keys do not match state ids");
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`landings ok: ${expected.length} guides, US places ${US_PLACE_IDS.length}`);
for (const slug of expected) {
  console.log(`${slug}\ten ${words(en[slug], "en")}\tzh ${words(zh[slug], "zh")}`);
}

void pathToFileURL;
