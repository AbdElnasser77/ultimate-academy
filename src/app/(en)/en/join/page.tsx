import { words } from "@/third/content";
import { pageMetadata } from "@/third/metadata";
import { JoinPage } from "@/third/pages";

export const metadata = pageMetadata(words.en, "/join", words.en.waitlist.title);

export default function Page() {
  return <JoinPage words={words.en} />;
}
