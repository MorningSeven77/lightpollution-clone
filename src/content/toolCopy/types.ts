export type ToolPageId =
  | "home"
  | "golden-hour"
  | "clear-sky-map"
  | "rankings"
  | "about-data"
  | "bortle-scale-map"
  | "dark-sky-map"
  | "best-places-to-stargaze"
  | "star-map";

export type ToolCopy = { title: string; description: string; h1: string };

export type ToolLocaleCopy = Record<ToolPageId, ToolCopy>;
