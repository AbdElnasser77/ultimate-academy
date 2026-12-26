"use client";

import { useEffect } from "react";

/** For the smaller pages; the home page does this in SectionBar. After "Skip to content", Back still leads here. */
export function KeepBack() {
  useEffect(() => {
    const keep = () => {
      if (!window.history.state) window.history.replaceState(null, "", window.location.href);
    };
    window.addEventListener("hashchange", keep);
    return () => window.removeEventListener("hashchange", keep);
  }, []);
  return null;
}
