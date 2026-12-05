import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const root = process.cwd();
const require = createRequire(import.meta.url);
const cache = new Map();

function loadTs(rel) {
  const abs = path.join(root, rel);
  if (cache.has(abs)) return cache.get(abs).exports;
  const source = readFileSync(abs, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: abs,
  }).outputText;
  const mod = { exports: {} };
  cache.set(abs, mod);
  const localRequire = (spec) => {
    if (spec.startsWith("@/")) {
      const base = path.join(root, "src", spec.slice(2));
      if (base.endsWith(".json")) return require(base);
      for (const ext of [".ts", ".tsx", ".json"]) {
        try {
          readFileSync(base + ext);
          if (ext === ".json") return require(base + ext);
          return loadTs(path.relative(root, base + ext));
        } catch {
          // try the next extension
        }
      }
      throw new Error(`Cannot resolve ${spec}`);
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

const { locales, defaultLocale } = loadTs("src/i18n/locales.ts");
const { toolPageCopy } = loadTs("src/content/toolPageCopy.ts");
const { getGuide, GUIDE_PATHS, pathForGuide } = loadTs("src/content/guides/catalog.ts");

const TOOLS = [
  ["home", "/"],
  ["dark-sky-map", "/dark-sky-map"],
  ["bortle-scale-map", "/bortle-scale-map"],
  ["best-places-to-stargaze", "/best-places-to-stargaze"],
  ["star-map", "/star-map"],
  ["golden-hour", "/golden-hour"],
  ["clear-sky-map", "/clear-sky-map"],
  ["rankings", "/rankings"],
  ["about-data", "/about-data"],
];

const guideSlugs = [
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
  "parks",
  "milky-way",
  "night-sky",
  "what-is",
];

function url(locale, pagePath) {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `https://www.lightpollutionmap.io${prefix}${pagePath === "/" ? "" : pagePath}`;
}

function cell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

const rows = [];
for (const [id, pagePath] of TOOLS) {
  for (const locale of locales) {
    const copy = toolPageCopy(id, locale);
    rows.push([locale, url(locale, pagePath), copy.title, copy.description, copy.h1]);
  }
}
for (const slug of guideSlugs) {
  const pagePath = pathForGuide(slug);
  if (!GUIDE_PATHS.includes(pagePath)) throw new Error(`missing path ${pagePath}`);
  for (const locale of locales) {
    const copy = getGuide(locale, slug);
    rows.push([locale, url(locale, pagePath), copy.metaTitle, copy.metaDescription, copy.h1]);
  }
}

const lines = [
  "# Meta title, description, and H1",
  "",
  `Every indexable page in every locale (${locales.length} locales × ${TOOLS.length + guideSlugs.length} pages). English URLs have no prefix. \`x-default\` points at the English URL of the same path.`,
  "",
  "| Locale | URL | Title | Description | H1 |",
  "| --- | --- | --- | --- | --- |",
  ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  "",
];

const out = path.join(root, "docs/meta-title-description-h1-all-locales.md");
writeFileSync(out, lines.join("\n"));
console.log(`wrote ${rows.length} rows to ${out}`);
