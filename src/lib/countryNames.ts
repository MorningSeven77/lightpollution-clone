import rawCountries from "@/data/countryLightPollution.json";
import type { CountryLightPollutionEntry } from "@/lib/countryRankings";

/**
 * Ranking rows use LSIB English names and FIPS-like codes, not ISO codes.
 * Localized labels come from Intl.DisplayNames via an ISO region code when
 * the English name is a real country or territory. Parenthetical pieces
 * (Alaska, the Azores, …) stay attached so those rows do not collapse into
 * the parent country. Places with no ISO region keep the dataset name.
 */

const ISO_REGIONS = [
  "AF","AX","AL","DZ","AS","AD","AO","AI","AQ","AG","AR","AM","AW","AU","AT","AZ","BS","BH","BD","BB","BY","BE","BZ","BJ","BM","BT","BO","BQ","BA","BW","BV","BR","IO","BN","BG","BF","BI","CV","KH","CM","CA","KY","CF","TD","CL","CN","CX","CC","CO","KM","CG","CD","CK","CR","CI","HR","CU","CW","CY","CZ","DK","DJ","DM","DO","EC","EG","SV","GQ","ER","EE","SZ","ET","FK","FO","FJ","FI","FR","GF","PF","TF","GA","GM","GE","DE","GH","GI","GR","GL","GD","GP","GU","GT","GG","GN","GW","GY","HT","HM","VA","HN","HK","HU","IS","IN","ID","IR","IQ","IE","IM","IL","IT","JM","JP","JE","JO","KZ","KE","KI","KP","KR","KW","KG","LA","LV","LB","LS","LR","LY","LI","LT","LU","MO","MG","MW","MY","MV","ML","MT","MH","MQ","MR","MU","YT","MX","FM","MD","MC","MN","ME","MS","MA","MZ","MM","NA","NR","NP","NL","NC","NZ","NI","NE","NG","NU","NF","MK","MP","NO","OM","PK","PW","PS","PA","PG","PY","PE","PH","PN","PL","PT","PR","QA","RE","RO","RU","RW","BL","SH","KN","LC","MF","PM","VC","WS","SM","ST","SA","SN","RS","SC","SL","SG","SX","SK","SI","SB","SO","ZA","GS","SS","ES","LK","SD","SR","SJ","SE","CH","SY","TW","TJ","TZ","TH","TL","TG","TK","TO","TT","TN","TR","TM","TC","TV","UG","UA","AE","GB","US","UM","UY","UZ","VU","VE","VN","VG","VI","WF","EH","YE","ZM","ZW","XK",
] as const;

/** Dataset spellings that CLDR does not use as the English region name. */
const ALIASES: Record<string, string> = {
  "antigua and barbuda": "AG",
  "bahamas, the": "BS",
  "bosnia and herzegovina": "BA",
  brunei: "BN",
  burma: "MM",
  "cabo verde": "CV",
  "cayman is": "KY",
  "central african rep": "CF",
  "christmas i": "CX",
  "cocos (keeling) is": "CC",
  "cook is": "CK",
  "cote d'ivoire": "CI",
  curacao: "CW",
  czechia: "CZ",
  "dem rep of the congo": "CD",
  "falkland islands": "FK",
  "faroe is": "FO",
  "fed states of micronesia": "FM",
  "french guiana": "GF",
  "french polynesia": "PF",
  "french s and antarctic lands": "TF",
  "gambia, the": "GM",
  "heard i and mcdonald is": "HM",
  "hong kong": "HK",
  iran: "IR",
  "korea, north": "KP",
  "korea, south": "KR",
  kosovo: "XK",
  laos: "LA",
  macau: "MO",
  macedonia: "MK",
  "marshall is": "MH",
  moldova: "MD",
  "norfolk i": "NF",
  "northern mariana is": "MP",
  "pitcairn is": "PN",
  "rep of the congo": "CG",
  reunion: "RE",
  "s georgia and s sandwich is": "GS",
  "saint lucia": "LC",
  "sao tome and principe": "ST",
  "solomon is": "SB",
  "st barthelemy": "BL",
  "st helena": "SH",
  "st kitts and nevis": "KN",
  "st martin": "MF",
  "st pierre and miquelon": "PM",
  "st vincent and the grenadines": "VC",
  svalbard: "SJ",
  swaziland: "SZ",
  syria: "SY",
  taiwan: "TW",
  tanzania: "TZ",
  "trinidad and tobago": "TT",
  turkey: "TR",
  "turks and caicos is": "TC",
  "us minor pacific is refuges": "UM",
  "us virgin is": "VI",
  "british virgin is": "VG",
  "vatican city": "VA",
  venezuela: "VE",
  vietnam: "VN",
  "wallis and futuna": "WF",
  "western sahara": "EH",
  "british indian ocean terr": "IO",
  russia: "RU",
  bolivia: "BO",
};

const PAREN: Record<string, { iso: string; qualifier: string }> = {
  "united states (alaska)": { iso: "US", qualifier: "Alaska" },
  "united states (hawaii)": { iso: "US", qualifier: "Hawaii" },
  "portugal (azores)": { iso: "PT", qualifier: "Azores" },
  "portugal (madeira is)": { iso: "PT", qualifier: "Madeira" },
  "spain (africa)": { iso: "ES", qualifier: "Africa" },
  "spain (canary is)": { iso: "ES", qualifier: "Canary Islands" },
  "netherlands (caribbean)": { iso: "NL", qualifier: "Caribbean" },
};

const QUALIFIER: Record<string, Record<string, string>> = {
  Alaska: {
    en: "Alaska", zh: "阿拉斯加", "zh-Hant": "阿拉斯加", es: "Alaska", "pt-BR": "Alasca", fr: "Alaska", de: "Alaska", ja: "アラスカ", ko: "알래스카", it: "Alaska", nl: "Alaska", ru: "Аляска", ar: "ألاسكا", hi: "अलास्का", tr: "Alaska", pl: "Alaska", vi: "Alaska", th: "อะแลสกา", id: "Alaska", sv: "Alaska", uk: "Аляска",
  },
  Hawaii: {
    en: "Hawaii", zh: "夏威夷", "zh-Hant": "夏威夷", es: "Hawái", "pt-BR": "Havaí", fr: "Hawaï", de: "Hawaii", ja: "ハワイ", ko: "하와이", it: "Hawaii", nl: "Hawaï", ru: "Гавайи", ar: "هاواي", hi: "हवाई", tr: "Hawaii", pl: "Hawaje", vi: "Hawaii", th: "ฮาวาย", id: "Hawaii", sv: "Hawaii", uk: "Гаваї",
  },
  Azores: {
    en: "Azores", zh: "亚速尔", "zh-Hant": "亞速爾", es: "Azores", "pt-BR": "Açores", fr: "Açores", de: "Azoren", ja: "アゾレス", ko: "아조레스", it: "Azzorre", nl: "Azoren", ru: "Азорские острова", ar: "الأزور", hi: "अज़ोरेस", tr: "Azorlar", pl: "Azory", vi: "Azores", th: "อะโซเรส", id: "Azores", sv: "Azorerna", uk: "Азорські острови",
  },
  Madeira: {
    en: "Madeira", zh: "马德拉", "zh-Hant": "馬德拉", es: "Madeira", "pt-BR": "Madeira", fr: "Madère", de: "Madeira", ja: "マデイラ", ko: "마데이라", it: "Madera", nl: "Madeira", ru: "Мадейра", ar: "ماديرا", hi: "मडेरा", tr: "Madeira", pl: "Madera", vi: "Madeira", th: "มาเดรา", id: "Madeira", sv: "Madeira", uk: "Мадейра",
  },
  "Canary Islands": {
    en: "Canary Islands", zh: "加那利群岛", "zh-Hant": "加那利群島", es: "Canarias", "pt-BR": "Ilhas Canárias", fr: "Canaries", de: "Kanaren", ja: "カナリア諸島", ko: "카나리아 제도", it: "Canarie", nl: "Canarische Eilanden", ru: "Канарские острова", ar: "جزر الكناري", hi: "कैनरी द्वीप", tr: "Kanarya Adaları", pl: "Wyspy Kanaryjskie", vi: "Quần đảo Canary", th: "หมู่เกาะคานารี", id: "Kepulauan Canaria", sv: "Kanarieöarna", uk: "Канарські острови",
  },
  Africa: {
    en: "Africa", zh: "非洲", "zh-Hant": "非洲", es: "África", "pt-BR": "África", fr: "Afrique", de: "Afrika", ja: "アフリカ", ko: "아프리카", it: "Africa", nl: "Afrika", ru: "Африка", ar: "أفريقيا", hi: "अफ्रीका", tr: "Afrika", pl: "Afryka", vi: "Châu Phi", th: "แอฟริกา", id: "Afrika", sv: "Afrika", uk: "Африка",
  },
  Caribbean: {
    en: "Caribbean", zh: "加勒比", "zh-Hant": "加勒比", es: "Caribe", "pt-BR": "Caribe", fr: "Caraïbes", de: "Karibik", ja: "カリブ", ko: "카리브", it: "Caraibi", nl: "Cariben", ru: "Карибы", ar: "الكاريبي", hi: "कैरीबियाई", tr: "Karayipler", pl: "Karaiby", vi: "Caribe", th: "แคริบเบียน", id: "Karibia", sv: "Karibien", uk: "Кариби",
  },
};

function norm(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/&/g, "and")
    .replace(/\./g, "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ");
}

const englishToIso = new Map<string, string>();
{
  const english = new Intl.DisplayNames(["en"], { type: "region" });
  for (const code of ISO_REGIONS) {
    try {
      const name = english.of(code);
      if (name) englishToIso.set(norm(name), code);
    } catch {
      // Unknown region codes are skipped.
    }
  }
  for (const [alias, code] of Object.entries(ALIASES)) {
    englishToIso.set(norm(alias), code);
  }
}

const displayers = new Map<string, Intl.DisplayNames>();

function regionName(locale: string, iso: string): string | null {
  let dn = displayers.get(locale);
  if (!dn) {
    try {
      dn = new Intl.DisplayNames([locale], { type: "region" });
    } catch {
      dn = new Intl.DisplayNames(["en"], { type: "region" });
    }
    displayers.set(locale, dn);
  }
  try {
    const name = dn.of(iso);
    if (!name || name.toUpperCase() === iso.toUpperCase()) return null;
    return name;
  } catch {
    return null;
  }
}

// Conventional geographic names for rows CLDR does not cover. English keeps
// the dataset label. These are names, not a sovereignty claim.
const EXTRA: Record<string, Partial<Record<string, string>>> = {
  "Gaza Strip": {
    zh: "加沙地带", "zh-Hant": "加沙走廊", es: "Franja de Gaza", "pt-BR": "Faixa de Gaza", fr: "Bande de Gaza", de: "Gazastreifen", ja: "ガザ地区", ko: "가자 지구", it: "Striscia di Gaza", nl: "Gazastrook", ru: "Сектор Газа", ar: "قطاع غزة", hi: "गाज़ा पट्टी", tr: "Gazze Şeridi", pl: "Strefa Gazy", vi: "Dải Gaza", th: "ฉนวนกาซา", id: "Jalur Gaza", sv: "Gazaremsan", uk: "Сектор Гази",
  },
  "West Bank": {
    zh: "约旦河西岸", "zh-Hant": "約旦河西岸", es: "Cisjordania", "pt-BR": "Cisjordânia", fr: "Cisjordanie", de: "Westjordanland", ja: "ヨルダン川西岸", ko: "서안 지구", it: "Cisgiordania", nl: "Westelijke Jordaanoever", ru: "Западный берег", ar: "الضفة الغربية", hi: "वेस्ट बैंक", tr: "Batı Şeria", pl: "Zachodni Brzeg", vi: "Bờ Tây", th: "เวสต์แบงก์", id: "Tepi Barat", sv: "Västbanken", uk: "Західний берег",
  },
  "Paracel Is": {
    zh: "西沙群岛", "zh-Hant": "西沙群島", es: "Islas Paracelso", "pt-BR": "Ilhas Paracel", fr: "Îles Paracel", de: "Paracel-Inseln", ja: "パラセル諸島", ko: "파라셀 제도", it: "Isole Paracel", nl: "Paraceleilanden", ru: "Парасельские острова", ar: "جزر باراسيل", hi: "पैरासेल द्वीप", tr: "Paracel Adaları", pl: "Wyspy Paracelskie", vi: "Quần đảo Hoàng Sa", th: "หมู่เกาะพาราเซล", id: "Kepulauan Paracel", sv: "Paracelöarna", uk: "Парасельські острови",
  },
  "Spratly Is": {
    zh: "南沙群岛", "zh-Hant": "南沙群島", es: "Islas Spratly", "pt-BR": "Ilhas Spratly", fr: "Îles Spratly", de: "Spratly-Inseln", ja: "スプラトリー諸島", ko: "스프래틀리 군도", it: "Isole Spratly", nl: "Spratly-eilanden", ru: "Острова Спратли", ar: "جزر سبراتلي", hi: "स्प्रैटली द्वीप", tr: "Spratly Adaları", pl: "Wyspy Spratly", vi: "Quần đảo Trường Sa", th: "หมู่เกาะสแปรตลี", id: "Kepulauan Spratly", sv: "Spratlyöarna", uk: "Острови Спратлі",
  },
  Senkakus: {
    zh: "钓鱼岛", "zh-Hant": "釣魚臺", es: "Islas Senkaku", "pt-BR": "Ilhas Senkaku", fr: "Îles Senkaku", de: "Senkaku-Inseln", ja: "尖閣諸島", ko: "센카쿠 열도", it: "Isole Senkaku", nl: "Senkaku-eilanden", ru: "Острова Сэнкаку", ar: "جزر سينكاكو", hi: "सेनकाकू द्वीप", tr: "Senkaku Adaları", pl: "Wyspy Senkaku", vi: "Quần đảo Senkaku", th: "หมู่เกาะเซ็นกากุ", id: "Kepulauan Senkaku", sv: "Senkakuöarna", uk: "Острови Сенкаку",
  },
  "Aksai Chin": {
    zh: "阿克赛钦", "zh-Hant": "阿克賽欽", es: "Aksai Chin", "pt-BR": "Aksai Chin", fr: "Aksai Chin", de: "Aksai Chin", ja: "アクサイチン", ko: "악사이친", it: "Aksai Chin", nl: "Aksai Chin", ru: "Аксайчин", ar: "أكساي تشين", hi: "अक्साई चिन", tr: "Aksai Çin", pl: "Aksai Chin", vi: "Aksai Chin", th: "อักไซชิน", id: "Aksai Chin", sv: "Aksai Chin", uk: "Аксайчин",
  },
};

function propose(englishName: string, locale: string): string {
  const extra = EXTRA[englishName]?.[locale];
  if (extra) return extra;
  const key = norm(englishName);
  const paren = PAREN[key];
  if (paren) {
    const country = regionName(locale, paren.iso) ?? englishName;
    const qualifier = QUALIFIER[paren.qualifier]?.[locale] ?? paren.qualifier;
    return `${country} (${qualifier})`;
  }
  const iso = englishToIso.get(key);
  if (!iso) return englishName;
  return regionName(locale, iso) ?? englishName;
}

const tables = new Map<string, Map<string, string>>();

function tableFor(locale: string): Map<string, string> {
  const cached = tables.get(locale);
  if (cached) return cached;
  const rows = rawCountries as CountryLightPollutionEntry[];
  const proposed = rows.map((row) => ({ name: row.name, local: propose(row.name, locale) }));
  const counts = new Map<string, number>();
  for (const row of proposed) counts.set(row.local, (counts.get(row.local) ?? 0) + 1);
  const table = new Map<string, string>();
  for (const row of proposed) {
    // Two dataset rows must not share one label (France vs a dependency, Gaza vs West Bank).
    const unique = counts.get(row.local) === 1 ? row.local : row.name;
    table.set(row.name, unique);
  }
  tables.set(locale, table);
  return table;
}

export function localizedCountryName(englishName: string, locale: string): string {
  return tableFor(locale).get(englishName) ?? englishName;
}

export function countrySearchText(englishName: string, code: string, locale: string): string {
  const local = localizedCountryName(englishName, locale);
  return fold(`${local} ${englishName} ${code}`, locale);
}

export function fold(value: string, locale: string): string {
  return value
    .toLocaleLowerCase(locale)
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}
