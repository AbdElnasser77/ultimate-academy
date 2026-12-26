"use client";

import { useRouter } from "next/navigation";
import { Fragment } from "react";
import type { ReactNode } from "react";

/** Next.js keeps a page you leave as it was. This starts a form again on a new visit, but not after Back. */
export function Fresh({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
