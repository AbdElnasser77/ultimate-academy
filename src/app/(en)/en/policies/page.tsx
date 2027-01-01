import { words } from "@/third/content";
import { pageMetadata } from "@/third/metadata";
import { PoliciesPage } from "@/third/pages";

export const metadata = pageMetadata(words.en, "/policies", words.en.policies.title);

export default function Page() {
  return <PoliciesPage words={words.en} />;
}
