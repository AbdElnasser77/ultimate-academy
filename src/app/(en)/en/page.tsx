import { words } from "@/third/content";
import { Landing } from "@/third/Landing";
import { pageMetadata } from "@/third/metadata";

export const metadata = pageMetadata(words.en);

export default function Page() {
  return <Landing words={words.en} />;
}
