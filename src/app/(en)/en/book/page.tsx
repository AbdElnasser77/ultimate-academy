import { words } from "@/third/content";
import { pageMetadata } from "@/third/metadata";
import { BookPage } from "@/third/pages";

export const metadata = pageMetadata(words.en, "/book", words.en.booking.title);

export default function Page() {
  return <BookPage words={words.en} />;
}
