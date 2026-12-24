import type { LevelId } from "@/first/content/types";

/** Lets a "Book" button elsewhere on the page choose the level in the form. */
export const LEVEL_EVENT = "m7:level";

export function announceLevel(id: LevelId) {
  window.dispatchEvent(new CustomEvent<LevelId>(LEVEL_EVENT, { detail: id }));
}

/** Carries the name printed on the shirt at the top of the page into the form. It never leaves the page by itself. */
export const PLAYER_EVENT = "m7:player";

export function announcePlayer(name: string) {
  window.dispatchEvent(new CustomEvent<string>(PLAYER_EVENT, { detail: name }));
}
