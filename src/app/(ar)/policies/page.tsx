import { words } from "@/third/content";
import { pageMetadata } from "@/third/metadata";
import { PoliciesPage } from "@/third/pages";

export const metadata = pageMetadata(words.ar, "/policies", words.ar.policies.title);

export default function Page() {
  return <PoliciesPage words={words.ar} />;
}
