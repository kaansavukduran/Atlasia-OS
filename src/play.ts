// Every scene is a pure state transition. Strings in art come only from authored
// markup and finite domain values. All interface strings are escaped by the host.
export type Move = {
  label: string;
  next: number[];
  active?: boolean;
  hint?: string;
};
export type Frame = {
  art: string;
  note: string;
  controls: Move[];
  step?: number[];
  speak?: string;
};
export type Activity = {
  title: string;
  prompt: string;
  initial: number[];
  render: (value: number[]) => Frame;
  why: string;
  tryIt: string;
};
export const move = (
  label: string,
  next: number[],
  active?: boolean,
): Move => ({ label, next, active });
export const stats = (...items: [string, string | number][]) =>
  '<div class="xp-stats">' +
  items
    .map(
      ([label, n]) => "<div><small>" + label + "</small><b>" + n + "</b></div>",
    )
    .join("") +
  "</div>";
export const cells = (a: (string | number)[], index = -1) =>
  '<div class="xp-cells">' +
  a
    .map(
      (n, i) =>
        '<span class="' + (i === index ? "xp-on" : "") + '">' + n + "</span>",
    )
    .join("") +
  "</div>";
export const picture = (inside: string, w = 420, h = 170) =>
  '<svg class="xp-fig" viewBox="0 0 ' +
  w +
  " " +
  h +
  '" aria-hidden="true">' +
  inside +
  "</svg>";
