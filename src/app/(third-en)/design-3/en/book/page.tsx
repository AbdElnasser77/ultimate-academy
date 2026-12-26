import type { Metadata } from "next";
import { words } from "@/third/content";
import { BookPage } from "@/third/pages";

export const metadata: Metadata = { title: `${words.en.booking.title} | ${words.en.brand}` };

export default function Page() {
  return <BookPage words={words.en} />;
}
