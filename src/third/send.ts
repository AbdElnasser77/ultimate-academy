import { settings } from "./settings";

export type Request =
  | {
      kind: "waitlist";
      program: string;
      name: string;
      contact: string;
      level: string;
      minor: boolean;
      age: string;
      guardian: string;
    }
  | { kind: "cooperation"; organisation: string; type: string; name: string; contact: string; message: string };

/**
 * The one place where the forms leave the page. While `preview` is on it only waits a moment: nothing is sent or
 * kept. Before launch, connect it to the academy's records and to the automatic confirmation, then remove the error.
 */
export async function send(request: Request): Promise<void> {
  if (!settings.preview) throw new Error(`Not connected: ${request.kind}`);
  await new Promise((done) => setTimeout(done, 600));
}
