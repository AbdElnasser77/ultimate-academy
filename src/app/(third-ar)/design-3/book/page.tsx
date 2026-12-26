import type { Metadata } from "next";
import { words } from "@/third/content";
import { BookPage } from "@/third/pages";

export const metadata: Metadata = { title: `${words.ar.booking.title} | ${words.ar.brand}` };

export default function Page() {
  return <BookPage words={words.ar} />;
}
