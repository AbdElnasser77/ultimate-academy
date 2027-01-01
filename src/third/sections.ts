import type { Words } from "./content";
import { settings } from "./settings";

/** The sections the page has now. Without entries, coaches and news are only there in the preview. */
export function shownSections({ nav }: Words) {
  const missing: Record<string, boolean> = { coaches: !settings.coaches.length, news: !settings.news.length };
  return nav.items.filter(({ id }) => settings.preview || !missing[id]);
}
