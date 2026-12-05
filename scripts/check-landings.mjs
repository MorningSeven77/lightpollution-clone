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
  "maryland",
  "new-jersey",
  "iowa",
  "alabama",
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
  if (["maryland", "new-jersey", "iowa", "alabama"].includes(slug) && STATE_PLACE_IDS[slug].length !== 0) {
    fail(`${slug} place list is not empty`);
  }
}

const batch6Meta = {
  maryland: {
    metaTitle: "Maryland Light Pollution Map & Maryland Dark Sky Map",
    metaDescription:
      "Open a Maryland light pollution map for approximate Bortle class. Baltimore and I-95 are brighter; western Maryland runs darker. No designated pins here.",
    h1: "Maryland light pollution map",
  },
  "new-jersey": {
    metaTitle: "New Jersey Light Pollution Map & New Jersey Dark Sky Map",
    metaDescription:
      "Open a New Jersey light pollution map for approximate Bortle class. The NY–Philly corridor is bright; the Pine Barrens run darker. No designated pins here.",
    h1: "New Jersey light pollution map",
  },
  iowa: {
    metaTitle: "Iowa Dark Sky Map & Iowa Light Pollution Map Guide",
    metaDescription:
      "Open an Iowa dark sky map for approximate Bortle class. Des Moines and river cities are brighter; northwest farm country is darker. No designated pins here.",
    h1: "Iowa dark sky map",
  },
  alabama: {
    metaTitle: "Alabama Dark Sky Map & Alabama Light Pollution Map",
    metaDescription:
      "Open an Alabama dark sky map for approximate Bortle class. Birmingham and Gulf-coast cities are brighter; rural counties run darker. No designated pins here.",
    h1: "Alabama dark sky map",
  },
};

for (const [slug, spec] of Object.entries(batch6Meta)) {
  const copy = en[slug];
  if (!copy) {
    fail(`missing en guide ${slug}`);
    continue;
  }
  for (const key of ["metaTitle", "metaDescription", "h1"]) {
    if (copy[key] !== spec[key]) fail(`${slug} ${key} drifted: ${copy[key]}`);
  }
  const titleLength = copy.metaTitle.length;
  if (titleLength < 50 || titleLength > 60) fail(`${slug} title length ${titleLength}`);
  if (copy.sections.length > 4) fail(`${slug} has ${copy.sections.length} sections`);
  if (copy.faq.length > 8) fail(`${slug} has ${copy.faq.length} faqs`);
  const count = words(copy, "en");
  if (count < 600) fail(`${slug} en words ${count} under 600`);
  if ([...STATE_PLACE_IDS[slug]].length !== 0) fail(`${slug} place ids ${[...STATE_PLACE_IDS[slug]]}`);
}

if (
  en.us.metaDescription !==
  "Open the light pollution map on the United States. City corridors and rural land show different skies. State pages are linked on this page."
) {
  fail(`US description drifted: ${en.us.metaDescription}`);
}
if (en.us.metaTitle !== "US Light Pollution Map – United States Night Lights") {
  fail("US title changed");
}
if (en.us.h1 !== "US light pollution map") fail("US h1 changed");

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
  "Maryland",
  "New Jersey",
  "Iowa",
  "Alabama",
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
  "马里兰",
  "新泽西",
  "艾奥瓦",
  "亚拉巴马",
];
if (!homeEn) fail("homepage en state FAQ missing");
if (!homeZh) fail("homepage zh state FAQ missing");
for (const name of enStateNames) {
  if (!homeEn?.answer.includes(name)) fail(`homepage en FAQ missing ${name}`);
}
for (const name of zhStateNames) {
  if (!homeZh?.answer.includes(name)) fail(`homepage zh FAQ missing ${name}`);
}
const bannedNeighborPages = [
  "/light-pollution-map/virginia",
  "/light-pollution-map/pennsylvania",
  "/light-pollution-map/delaware",
  "/light-pollution-map/new-york",
  "/light-pollution-map/west-virginia",
  "/light-pollution-map/illinois",
  "/light-pollution-map/indiana",
  "/light-pollution-map/georgia",
  "/light-pollution-map/north-carolina",
  "/light-pollution-map/oklahoma",
  "/light-pollution-map/new-mexico",
  "/light-pollution-map/idaho",
  "/light-pollution-map/maine",
  "/light-pollution-map/missouri",
  "/light-pollution-map/arkansas",
  "/light-pollution-map/montana",
  "/light-pollution-map/wyoming",
  "/light-pollution-map/nebraska",
  "/light-pollution-map/nevada",
  "/light-pollution-map/tennessee",
  "/light-pollution-map/kentucky",
  "/light-pollution-map/massachusetts",
];
const guideCorpus = [
  readFileSync(path.join(root, "src/content/guides/en.ts"), "utf8"),
  readFileSync(path.join(root, "src/content/guides/zh.ts"), "utf8"),
  readFileSync(path.join(root, "messages/en.json"), "utf8"),
  readFileSync(path.join(root, "messages/zh.json"), "utf8"),
  readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8"),
].join("\n");
for (const href of bannedNeighborPages) {
  if (guideCorpus.includes(href)) fail(`unmerged neighbor linked: ${href}`);
}
const engineNames = ["earth engine", "mapbox", "maplibre", "openweathermap"];
const batch6Corpus = ["maryland", "new-jersey", "iowa", "alabama"]
  .flatMap((slug) => {
    const copy = en[slug];
    return [
      copy.metaTitle,
      copy.metaDescription,
      copy.h1,
      copy.eyebrow,
      ...copy.lede,
      ...copy.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
      ...copy.faq.flatMap((item) => [item.question, item.answer]),
    ];
  })
  .join("\n")
  .toLowerCase();
for (const name of engineNames) {
  if (batch6Corpus.includes(name)) fail(`engine name in batch 6 copy: ${name}`);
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
