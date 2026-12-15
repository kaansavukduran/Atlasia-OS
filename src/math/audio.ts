import type { Topic } from "./model";

export type VoicePart = number | "term" | "value";
export function narration(t: Topic, part: VoicePart, index = 0) {
  if (part === "term") return t.terms[index].slice(0, 2).join(". ");
  if (part === "value") {
    const { result, why } = t.lab.run(index);
    return result.replaceAll(" · ", ", ") + ". " + why;
  }
  if (part === 0) return [t.ask, t.idea, t.history].join(" ");
  if (part === 1) return t.worked.join(" ");
  if (part === 2) return t.explore[index][1];
  return t.lab.try + " " + t.uses;
}
export function mathClip(t: Topic, part: VoicePart, index = 0) {
  if (t.year > -3200) return;
  const take =
    typeof part === "string"
      ? part + index
      : part === 2
        ? 3 + index
        : part === 3
          ? 2
          : part;
  return import.meta.env.BASE_URL + "sayma/" + t.id + "-" + take + ".mp3";
}

export function voiceParts(t: Topic): [VoicePart, number][] {
  const parts: [VoicePart, number][] = [
    [0, 0],
    [1, 0],
    [3, 0],
    [2, 0],
    [2, 1],
    [2, 2],
  ];
  t.terms.forEach((_, i) => parts.push(["term", i]));
  for (let i = t.lab.min; i <= t.lab.max; i++) parts.push(["value", i]);
  return parts;
}
