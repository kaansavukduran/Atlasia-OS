import type { Activity } from "./play";
export type Trail = { version: 1; moves: number[]; kept?: number[] };
export type Trails = Record<number, Trail>;
export const limit = 2048;
export function checkTrails(input: unknown): input is Trails {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const valid = (arr: unknown) =>
    Array.isArray(arr) &&
    arr.length <= limit &&
    arr.every((n) => Number.isInteger(n) && n >= -1 && n < 512);
  return Object.entries(input).every(
    ([key, t]) =>
      /^\d{1,5}$/.test(key) &&
      t?.version === 1 &&
      valid(t.moves) &&
      (t.kept === undefined || valid(t.kept)),
  );
}
// Replay only transitions defined by this activity. A backup can never supply
// its own SVG, arbitrary domain values or executable code.
export function replay(activity: Activity, moves: number[]) {
  const history = [activity.initial];
  for (const index of moves) {
    const frame = activity.render(history[history.length - 1]);
    const next = index === -1 ? frame.step : frame.controls[index]?.next;
    if (!next) break;
    history.push(next);
  }
  return history;
}
