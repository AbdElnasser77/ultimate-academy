"use client";

import { useState, useSyncExternalStore } from "react";
import type { ProgramId } from "./content";

const never = () => () => {};

/** The chosen program. It starts with the one in the address (?program=monthly), which the buttons on the cards add. */
export function useProgram() {
  const [chosen, setChosen] = useState<ProgramId | null>(null);
  const asked = useSyncExternalStore(never, () => new URLSearchParams(window.location.search).get("program"), () => null);
  const program = chosen ?? (asked === "single" || asked === "monthly" ? asked : "");
  return [program, (value: string) => setChosen(value as ProgramId)] as const;
}
