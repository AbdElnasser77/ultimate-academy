import type { Metadata } from "next";
import { words } from "@/third/content";
import { JoinPage } from "@/third/pages";

export const metadata: Metadata = { title: `${words.en.waitlist.title} | ${words.en.brand}` };

export default function Page() {
  return <JoinPage words={words.en} />;
}
