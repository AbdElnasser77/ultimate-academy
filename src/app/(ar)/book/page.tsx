import { words } from "@/third/content";
import { pageMetadata } from "@/third/metadata";
import { BookPage } from "@/third/pages";

export const metadata = pageMetadata(words.ar, "/book", words.ar.booking.title);

export default function Page() {
  return <BookPage words={words.ar} />;
}
