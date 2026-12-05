import type { AbstractIntlMessages } from "next-intl";

// `true` copies a whole namespace. A key list copies only those entries, which
// is how the header can show "Rankings" without shipping the rankings table copy.
export type MessageSpec = Record<string, true | readonly string[]>;

const HEADER_NAV: MessageSpec = {
  siteHeader: true,
  guides: ["navUs", "navParks", "navWhat"],
  rankings: ["navLabel"],
  aboutData: ["navLabel"],
};

// Only the pages that render "Other maps" touch these, and only for navLabel,
// unless that page IS the namespace (then the spec overrides with `true`).
const OTHER_MAP_NAV: MessageSpec = {
  starMap: ["navLabel"],
  bortleScaleMap: ["navLabel"],
  darkSkyMap: ["navLabel"],
  bestPlacesToStargaze: ["navLabel"],
};

// Interactive world-map shell: toolbar popups call useTranslations on mount,
// even while they are closed, so these namespaces have to be present up front.
const MAP_SHELL: MessageSpec = {
  locationSearch: true,
  goldenHour: true,
  bestSpots: true,
  searchBar: true,
  skyPhotoAnalyzer: true,
  moonPhase: true,
  locationHistory: true,
  mapControls: true,
  locationDetail: true,
  darkSkyPlace: true,
  trendChart: true,
  directionalSkyBrightness: true,
  weatherSection: true,
  exposureCalculator: true,
  dataLabels: true,
};

// Point-detail namespaces for the embedded landing-page map. That map has no
// toolbar, so moon phase, golden hour, rankings body, and the long FAQ
// namespaces stay out.
const GUIDE_MAP_DETAIL: MessageSpec = {
  locationSearch: true,
  bestSpots: true,
  searchBar: true,
  locationDetail: true,
  darkSkyPlace: true,
  trendChart: true,
  directionalSkyBrightness: true,
  weatherSection: true,
  exposureCalculator: true,
  dataLabels: true,
};

// Guide maps render their article on the server. The client only needs the
// strings the embedded map, place directory, and header actually call.
// Leaving `guides: true` shipped every guide string, including the source
// line that names a compute product, into pages that do not display it.
const GUIDE_MAP_GUIDES = [
  "navUs",
  "navParks",
  "navWhat",
  "mapPlaceholderTitle",
  "mapPlaceholderBody",
  "mapPlaceholderAction",
  "mapCaption",
  "openFullMap",
  "directoryFilter",
  "directoryAll",
  "directoryEmpty",
  "officialLink",
] as const;

export const CLIENT_MESSAGE_SPECS = {
  home: { ...HEADER_NAV, ...OTHER_MAP_NAV, ...MAP_SHELL, legend: true, infoPanel: true },
  bortleScaleMap: { ...HEADER_NAV, ...OTHER_MAP_NAV, ...MAP_SHELL, bortleScaleMap: true },
  darkSkyMap: { ...HEADER_NAV, ...OTHER_MAP_NAV, ...MAP_SHELL, darkSkyMap: true },
  bestPlaces: { ...HEADER_NAV, ...OTHER_MAP_NAV, ...MAP_SHELL, bestPlacesToStargaze: true },
  starMap: { ...HEADER_NAV, ...OTHER_MAP_NAV, starMap: true, locationSearch: true },
  rankings: { ...HEADER_NAV, rankings: true, countryTrend: true },
  aboutData: { ...HEADER_NAV, aboutData: true },
  goldenHour: { ...HEADER_NAV, goldenHour: true, locationSearch: true },
  clearSkyMap: { ...HEADER_NAV, clearSkyMap: true, locationSearch: true },
  guideMap: { ...HEADER_NAV, guides: GUIDE_MAP_GUIDES, ...GUIDE_MAP_DETAIL },
  guideText: { ...HEADER_NAV, guides: true, locationSearch: true },
} satisfies Record<string, MessageSpec>;

export type ClientMessageSpecId = keyof typeof CLIENT_MESSAGE_SPECS;

export function pickClientMessages(messages: AbstractIntlMessages, spec: MessageSpec): AbstractIntlMessages {
  const picked: AbstractIntlMessages = {};
  for (const [namespace, keys] of Object.entries(spec)) {
    const source = messages[namespace];
    if (source == null || typeof source !== "object") {
      throw new Error(`Client message namespace "${namespace}" is missing.`);
    }
    if (keys === true) {
      picked[namespace] = source;
      continue;
    }
    const subset: AbstractIntlMessages = {};
    for (const key of keys) {
      if (!(key in source)) {
        throw new Error(`Client message "${namespace}.${key}" is missing.`);
      }
      subset[key] = source[key];
    }
    picked[namespace] = subset;
  }
  return picked;
}
