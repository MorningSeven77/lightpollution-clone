import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const root = process.cwd();
const require = createRequire(import.meta.url);
const failures = [];
const fail = (message) => failures.push(message);

const locales = [
  "en", "zh", "zh-Hant", "es", "pt-BR", "fr", "de", "ja", "ko", "it", "nl",
  "ru", "ar", "hi", "tr", "pl", "vi", "th", "id", "sv", "uk",
];

function leafKeys(value, prefix = "") {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => leafKeys(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => leafKeys(child, prefix ? `${prefix}.${key}` : key));
  }
  return [prefix];
}

function placeholders(text) {
  return [...new Set([...String(text).matchAll(/\{(\w+)\}/g)].map((match) => match[1]))].sort().join(",");
}

function walkStrings(value, prefix, visit) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, `${prefix}[${index}]`, visit));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walkStrings(child, prefix ? `${prefix}.${key}` : key, visit);
    }
    return;
  }
  if (typeof value === "string") visit(prefix, value);
}

const en = JSON.parse(readFileSync(path.join(root, "messages/en.json"), "utf8"));
const enKeys = leafKeys(en);

const engines = ["floorai", "archvizr", "archybase", "roomai"];

function loadTs(rel) {
  const abs = path.join(root, rel);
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
  const localRequire = (spec) => {
    if (spec.startsWith("@/")) return loadTs(path.join("src", spec.slice(2) + (spec.endsWith(".ts") ? "" : ".ts")));
    if (spec.startsWith(".")) {
      const target = path.resolve(path.dirname(abs), spec);
      return loadTs(path.relative(root, target.endsWith(".ts") ? target : `${target}.ts`));
    }
    return require(spec);
  };
  const runner = new Function("exports", "require", "module", "__filename", "__dirname", js);
  runner(mod.exports, localRequire, mod, abs, path.dirname(abs));
  return mod.exports;
}

let enGuides;
try {
  enGuides = loadTs("src/content/guides/en.ts").enGuides;
} catch (error) {
  fail(`could not load en guides: ${error.message}`);
}

for (const locale of locales) {
  const messagePath = path.join(root, "messages", `${locale}.json`);
  if (!existsSync(messagePath)) {
    fail(`missing messages/${locale}.json`);
    continue;
  }
  const messages = JSON.parse(readFileSync(messagePath, "utf8"));
  const keys = leafKeys(messages);
  if (keys.join("\n") !== enKeys.join("\n")) {
    const missing = enKeys.filter((key) => !keys.includes(key));
    const extra = keys.filter((key) => !enKeys.includes(key));
    fail(`${locale} message keys differ missing=${missing.length} extra=${extra.length} e.g. ${(missing[0] || extra[0]) ?? ""}`);
  }
  const sourceMap = new Map();
  const localeMap = new Map();
  walkStrings(en, "", (key, value) => sourceMap.set(key, value));
  walkStrings(messages, "", (key, value) => localeMap.set(key, value));
  for (const [key, source] of sourceMap) {
    const translated = localeMap.get(key);
    if (typeof translated !== "string") continue;
    if (placeholders(source) !== placeholders(translated)) {
      fail(`${locale} placeholders ${key}: ${placeholders(source)} vs ${placeholders(translated)}`);
    }
    if (source.includes("{") && /(?<!')'(?!')/.test(translated)) {
      fail(`${locale} bare apostrophe in ICU string ${key}`);
    }
    const lower = translated.toLowerCase();
    for (const engine of engines) {
      if (lower.includes(engine)) fail(`${locale} mentions ${engine} in ${key}`);
    }
  }
}

if (enGuides) {
  for (const locale of locales) {
    if (locale === "en") continue;
    const guidePath =
      locale === "zh"
        ? null
        : path.join(root, "src/content/guides/data", `${locale}.json`);
    if (locale !== "zh" && !existsSync(guidePath)) {
      fail(`missing guide data ${locale}`);
      continue;
    }
    const table =
      locale === "zh"
        ? loadTs("src/content/guides/zh.ts").zhGuides
        : JSON.parse(readFileSync(guidePath, "utf8"));
    const slugs = Object.keys(enGuides);
    if (Object.keys(table).join(",") !== slugs.join(",")) {
      fail(`${locale} guide slugs differ`);
      continue;
    }
    for (const slug of slugs) {
      const a = enGuides[slug];
      const b = table[slug];
      const aIds = a.sections.map((section) => section.id).join(",");
      const bIds = (b.sections || []).map((section) => section.id).join(",");
      if (aIds !== bIds) fail(`${locale} ${slug} section ids ${bIds}`);
      if ((b.faq || []).length !== a.faq.length) fail(`${locale} ${slug} faq count`);
      if ((b.lede || []).length !== a.lede.length) fail(`${locale} ${slug} lede count`);
      a.sections.forEach((section, index) => {
        if ((b.sections?.[index]?.paragraphs || []).length !== section.paragraphs.length) {
          fail(`${locale} ${slug} ${section.id} paragraph count`);
        }
      });
      if (!b.metaTitle || !b.metaDescription || !b.h1) fail(`${locale} ${slug} meta incomplete`);
      if (locale !== "en" && b.h1 === a.h1) fail(`${locale} ${slug} H1 still English`);
      const blob = JSON.stringify(b).toLowerCase();
      for (const engine of engines) {
        if (blob.includes(engine)) fail(`${locale} guide mentions ${engine}`);
      }
      if (Boolean(a.toolEntry) !== Boolean(b.toolEntry)) fail(`${locale} ${slug} toolEntry`);
      if ((a.diagram?.kind || "") !== (b.diagram?.kind || "")) fail(`${locale} ${slug} diagram kind`);
      if ((a.diagram?.labels || []).length !== (b.diagram?.labels || []).length) {
        fail(`${locale} ${slug} diagram labels`);
      }
    }
  }
}

const pageMeta = readFileSync(path.join(root, "src/lib/pageMetadata.ts"), "utf8");
if (!pageMeta.includes('"x-default"')) fail("pageMetadata missing x-default");
const sitemap = readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
if (!sitemap.includes("isPreviewDeployment")) fail("sitemap does not skip previews");
if (!sitemap.includes("x-default")) fail("sitemap missing x-default");
const robots = readFileSync(path.join(root, "src/app/robots.ts"), "utf8");
if (!robots.includes("isPreviewDeployment")) fail("robots does not treat preview separately");
const layout = readFileSync(path.join(root, "src/app/[locale]/layout.tsx"), "utf8");
if (!layout.includes('dir={locale === "ar" ? "rtl" : "ltr"}')) fail("html dir not set for Arabic");
const geocode = readFileSync(path.join(root, "src/app/api/geocode/route.ts"), "utf8");
if (!geocode.includes("accept-language")) fail("geocode missing accept-language");

if (failures.length) {
  console.error(failures.slice(0, 80).join("\n"));
  console.error(`\n${failures.length} i18n checks failed`);
  process.exit(1);
}
console.log(`i18n ok: ${locales.length} locales`);
