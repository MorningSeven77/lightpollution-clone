"use client";

import { useTranslations } from "next-intl";
import { BasemapId, BASEMAP_STYLES } from "@/lib/basemapStyles";
import { ColorStyleId, COLOR_STYLES, paletteToCssGradient } from "@/lib/colorStyles";
import { DARK_SKY_CATEGORY_META } from "@/lib/darkSkyPlaces";
import { WeatherOverlayId, WEATHER_OVERLAYS } from "@/lib/weatherOverlay";

export type MapControlsProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  basemap: BasemapId;
  onBasemapChange: (id: BasemapId) => void;
  colorStyle: ColorStyleId;
  onColorStyleChange: (id: ColorStyleId) => void;
  opacity: number;
  onOpacityChange: (value: number) => void;
  visible: boolean;
  onVisibleChange: (value: boolean) => void;
  showDarkSkyPlaces: boolean;
  onShowDarkSkyPlacesChange: (value: boolean) => void;
  showAurora: boolean;
  onShowAuroraChange: (value: boolean) => void;
  showTerminator: boolean;
  onShowTerminatorChange: (value: boolean) => void;
  weatherOverlay: WeatherOverlayId;
  onWeatherOverlayChange: (value: WeatherOverlayId) => void;
};

export default function MapControls({
  open,
  onOpenChange,
  basemap,
  onBasemapChange,
  colorStyle,
  onColorStyleChange,
  opacity,
  onOpacityChange,
  visible,
  onVisibleChange,
  showDarkSkyPlaces,
  onShowDarkSkyPlacesChange,
  showAurora,
  onShowAuroraChange,
  showTerminator,
  onShowTerminatorChange,
  weatherOverlay,
  onWeatherOverlayChange,
}: MapControlsProps) {
  const t = useTranslations("mapControls");
  const tBasemaps = useTranslations("dataLabels.basemaps");
  const tWeatherOverlays = useTranslations("dataLabels.weatherOverlays");
  const tDarkSkyCategories = useTranslations("dataLabels.darkSkyCategories");
  const tColorStyles = useTranslations("dataLabels.colorStyles");

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-label={t("openAria")}
        className={`flex items-center justify-center rounded-md border border-white/10 p-2 text-zinc-100 shadow-lg backdrop-blur hover:bg-zinc-800 ${
          open ? "bg-zinc-800" : "bg-zinc-900/90"
        }`}
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
          <path d="M10 2a1 1 0 0 1 1 1v1.09a6.51 6.51 0 0 1 2.4 1L14.3 4.3a1 1 0 0 1 1.41 1.41l-.8.8a6.51 6.51 0 0 1 1 2.4H17a1 1 0 1 1 0 2h-1.09a6.51 6.51 0 0 1-1 2.4l.8.8a1 1 0 0 1-1.41 1.41l-.8-.8a6.51 6.51 0 0 1-2.4 1V17a1 1 0 1 1-2 0v-1.09a6.51 6.51 0 0 1-2.4-1l-.8.8a1 1 0 0 1-1.41-1.41l.8-.8a6.51 6.51 0 0 1-1-2.4H3a1 1 0 1 1 0-2h1.09a6.51 6.51 0 0 1 1-2.4l-.8-.8A1 1 0 0 1 5.7 4.3l.8.8a6.51 6.51 0 0 1 2.4-1V3a1 1 0 0 1 1-1Zm0 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />
        </svg>
      </button>

      {!open && (
        <span className="pointer-events-none absolute end-0 top-full z-20 mt-2 whitespace-nowrap rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-100 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          {t("title")}
        </span>
      )}

      {open && (
      <div className="absolute end-0 top-full z-20 mt-2 w-64 rounded-md border border-white/10 bg-zinc-900/90 p-3 text-sm text-zinc-100 shadow-lg backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-medium">{t("title")}</h2>
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label={t("closeAria")}
          className="text-zinc-400 hover:text-zinc-100"
        >
          ✕
        </button>
      </div>

      <label className="mb-3 block">
        <span className="mb-1 block text-xs text-zinc-400">{t("basemapLabel")}</span>
        <select
          value={basemap}
          onChange={(e) => onBasemapChange(e.target.value as BasemapId)}
          className="w-full rounded border border-white/10 bg-zinc-800 px-2 py-1.5 text-sm"
        >
          {Object.values(BASEMAP_STYLES).map((b) => (
            <option key={b.id} value={b.id}>
              {tBasemaps(b.id)}
            </option>
          ))}
        </select>
      </label>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-zinc-400">{t("lightPollutionLayerLabel")}</span>
        <button
          type="button"
          role="switch"
          aria-checked={visible}
          onClick={() => onVisibleChange(!visible)}
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
            visible ? "bg-emerald-500" : "bg-zinc-600"
          }`}
        >
          <span
            className={`absolute top-0.5 start-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              visible ? "ltr:translate-x-4 rtl:-translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <label className="mb-3 block">
        <span className="mb-1 block text-xs text-zinc-400">{t("weatherOverlayLabel")}</span>
        <select
          value={weatherOverlay}
          onChange={(e) => onWeatherOverlayChange(e.target.value as WeatherOverlayId)}
          className="w-full rounded border border-white/10 bg-zinc-800 px-2 py-1.5 text-sm"
        >
          {Object.values(WEATHER_OVERLAYS).map((w) => (
            <option key={w.id} value={w.id}>
              {tWeatherOverlays(w.id)}
            </option>
          ))}
        </select>
      </label>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-zinc-400">{t("darkSkyPlacesLabel")}</span>
        <button
          type="button"
          role="switch"
          aria-checked={showDarkSkyPlaces}
          onClick={() => onShowDarkSkyPlacesChange(!showDarkSkyPlaces)}
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
            showDarkSkyPlaces ? "bg-emerald-500" : "bg-zinc-600"
          }`}
        >
          <span
            className={`absolute top-0.5 start-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              showDarkSkyPlaces ? "ltr:translate-x-4 rtl:-translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {showDarkSkyPlaces && (
        <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1">
          {(Object.entries(DARK_SKY_CATEGORY_META) as Array<[keyof typeof DARK_SKY_CATEGORY_META, { color: string }]>).map(
            ([category, meta]) => (
              <div key={category} className="flex items-center gap-1">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: meta.color }} />
                <span className="text-[10px] text-zinc-400">{tDarkSkyCategories(category)}</span>
              </div>
            ),
          )}
        </div>
      )}

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-zinc-400">{t("auroraLabel")}</span>
        <button
          type="button"
          role="switch"
          aria-checked={showAurora}
          onClick={() => onShowAuroraChange(!showAurora)}
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
            showAurora ? "bg-emerald-500" : "bg-zinc-600"
          }`}
        >
          <span
            className={`absolute top-0.5 start-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              showAurora ? "ltr:translate-x-4 rtl:-translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {showAurora && (
        <div className="mb-3">
          <div className="h-2 w-full rounded-full" style={{ background: "linear-gradient(to right, #22c55e, #eab308, #ef4444)" }} />
          <div className="mt-1 flex justify-between text-[10px] text-zinc-400">
            <span>10%</span>
            <span>50%</span>
            <span>90%</span>
          </div>
        </div>
      )}

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-zinc-400">{t("terminatorLabel")}</span>
        <button
          type="button"
          role="switch"
          aria-checked={showTerminator}
          onClick={() => onShowTerminatorChange(!showTerminator)}
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
            showTerminator ? "bg-emerald-500" : "bg-zinc-600"
          }`}
        >
          <span
            className={`absolute top-0.5 start-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
              showTerminator ? "ltr:translate-x-4 rtl:-translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      <div className="mb-3">
        <span className="mb-1 block text-xs text-zinc-400">{t("colorStyleLabel")}</span>
        <div className="grid grid-cols-2 gap-2">
          {Object.values(COLOR_STYLES).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onColorStyleChange(s.id)}
              className={`rounded border px-2 py-1.5 text-start ${
                colorStyle === s.id ? "border-emerald-400 ring-1 ring-emerald-400" : "border-white/10"
              }`}
            >
              <div className="h-2 w-full rounded-full" style={{ background: paletteToCssGradient(s.palette) }} />
              <div className="mt-1 text-xs">{tColorStyles(`${s.id}.label`)}</div>
              <div className="text-[10px] text-zinc-400">{tColorStyles(`${s.id}.description`)}</div>
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-1 flex items-center justify-between text-xs text-zinc-400">
          <span>{t("opacityLabel")}</span>
          <span>{opacity}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={opacity}
          onChange={(e) => onOpacityChange(Number(e.target.value))}
          className="w-full"
        />
      </label>
      </div>
      )}
    </div>
  );
}
