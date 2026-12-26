import type { Metadata } from "next";
import { words } from "@/third/content";
import { PoliciesPage } from "@/third/pages";

export const metadata: Metadata = { title: `${words.en.policies.title} | ${words.en.brand}` };

export default function Page() {
  return <PoliciesPage words={words.en} />;
}
