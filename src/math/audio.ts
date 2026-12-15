import type { Topic } from "./model";
export const orderAnswers = (t: Topic) => {
  const pos = Array.from(t.id).reduce((a, k) => a + k.charCodeAt(0), 0) % 3;
  return [1, 2, 3].map((_, i) => ((pos + i) % 3) + 1);
};
export function narration(t: Topic, stage: number, answer = 0) {
  if (stage === 0) return [t.ask, t.idea, t.history].join(" ");
  if (stage === 1) return t.worked.join(" ");
  if (stage === 2) return t.lab.try + " " + t.uses;
  if (answer === 1) return "Doğru. " + t.quiz[4];
  return (
    (answer ? "Bir daha düşün. " : "") +
    t.quiz[0] +
    " " +
    orderAnswers(t)
      .map((i, k) => "ABC"[k] + ". " + t.quiz[i].replace(/[.]$/, "") + ".")
      .join(" ")
  );
}
export function mathClip(t: Topic, stage: number, answer = 0) {
  if (t.year > -3200) return;
  const take = stage === 3 ? (answer === 1 ? 4 : answer ? 5 : 3) : stage;
  return import.meta.env.BASE_URL + "sayma/" + t.id + "-" + take + ".mp3";
}
