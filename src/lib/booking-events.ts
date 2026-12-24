import type { LevelId } from "@/content/types";

/** Lets a "Book" button elsewhere on the page choose the level in the form. */
export const LEVEL_EVENT = "m7:level";

export function announceLevel(id: LevelId) {
  window.dispatchEvent(new CustomEvent<LevelId>(LEVEL_EVENT, { detail: id }));
}
