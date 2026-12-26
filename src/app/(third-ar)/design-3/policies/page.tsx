import type { Metadata } from "next";
import { words } from "@/third/content";
import { PoliciesPage } from "@/third/pages";

export const metadata: Metadata = { title: `${words.ar.policies.title} | ${words.ar.brand}` };

export default function Page() {
  return <PoliciesPage words={words.ar} />;
}
