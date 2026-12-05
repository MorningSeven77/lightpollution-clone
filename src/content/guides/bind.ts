import type { GuideCopy, GuideLink } from "@/content/guides/types";
import { withLinks } from "@/content/guides/linkSets";

/** Guide JSON stores only the page-specific related links. Common links are added here. */
export type GuideJson = Omit<GuideCopy, "related"> & { related?: GuideLink[] };

export function bindGuides(locale: string, table: Record<string, GuideJson>): Record<string, GuideCopy> {
  const out: Record<string, GuideCopy> = {};
  for (const [slug, copy] of Object.entries(table)) {
    const { related, ...rest } = copy;
    out[slug] = {
      ...rest,
      related: withLinks(locale, related ?? []),
    };
  }
  return out;
}
