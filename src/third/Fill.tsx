/** Puts values into a sentence like "Hello {name}". Each one keeps its own direction, so a phone number reads right in Arabic. */
export function Fill({ text, values }: { text: string; values: Record<string, string> }) {
  return text.split(/(\{\w+\})/).map((part, index) => {
    const value = part.startsWith("{") ? values[part.slice(1, -1)] : undefined;
    return value === undefined ? part : <bdi key={index}>{value}</bdi>;
  });
}
