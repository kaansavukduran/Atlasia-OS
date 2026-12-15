export type Target = {
  x: number;
  y: number;
  label: string;
  miss: string;
  width: number;
  height: number;
};
export type Step = {
  say: string;
  art: string;
  targets: Target[];
  solo?: boolean;
};
export type Stories = Record<number, { title: string; steps: Step[] }>;
export const hit = (
  x: number,
  y: number,
  label: string,
  miss = "",
  width = 100,
  height = 100,
): Target => ({ x, y, label, miss, width, height });
export const dots = (n: number, draw: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
export const ink = "#343332",
  teal = "#22776b",
  red = "#c75636",
  gold = "#f2b649",
  cream = "#fff2d7";
export const at = (x: number, y: number, svg: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${svg}</g>`;
export const disk = (
  x: number,
  y: number,
  r: number,
  fill: string,
  stroke = "none",
  strokeWidth = 3,
) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  rx = 15,
  stroke = "none",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
export const line = (d: string, color = ink, width = 5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const shape = (d: string, fill: string, stroke = "none", width = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
export const stone = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    shape(
      "M-38 9 Q-34-10-16-24 Q-7-31 12-26 Q24-25 34-4 L38 9 Q37 21 18 24 Q-8 30-29 23 Q-40 19-38 9Z",
      "#567974",
      "#263f3e",
    ) +
      shape(
        "M-35 9Q-31-9-15-22 Q-5-29 12-24 L24-16 12-15 -4-7 -13 4Z",
        "#9eb8a4",
      ) +
      shape("M-35 14 Q-9 13 8 5 L27-12 Q45 17 26 20 Q-9 30-29 21Z", "#345450") +
      line("M-19-14 Q-12-22 -1-22", "#e9edd5", 3) +
      disk(-23, -10, 1.8, "#e9edd5"),
    s,
  );
export const bowl = (x: number, y: number, full = false, s = 1) =>
  at(
    x,
    y,
    '<ellipse cx="0" cy="38" rx="46" ry="6" fill="#54331e" opacity=".14"/>' +
      shape(
        "M-62-10 Q-57 29-17 39 L17 39 Q57 29 62-10Z",
        "#c65b32",
        "#733622",
      ) +
      shape("M-60-6 Q-1 17 57-8 Q40 22 13 30 Q-32 41-60-6Z", "#e47840") +
      line("M-53 9 Q2 29 52 9", "#ffb468", 6) +
      line("M-32 19l7 8 9-5 7 8 9-7 8 7 8-8 9 5 7-8", "#8a3a23", 2.7) +
      '<ellipse cy="-12" rx="62" ry="18.5" fill="#ffbe79" stroke="#733622" stroke-width="3"/><ellipse cy="-11" rx="54" ry="12" fill="#763624"/>' +
      shape("M-48-6 Q-8-20 48-6 Q4 8-48-6Z", "#994629") +
      (full ? '<g class="bowl-stone">' + stone(0, -18, 0.76) + "</g>" : ""),
    s,
  );
export const leaf = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    shape("M-24 23Q-44-34 34-34 Q42 40-24 23Z", teal, "#184337") +
      shape("M28-28Q22 28-23 22Z", "#62a374") +
      line("M-34 35L23-22M-12 12l2-21 M-4 5l22-2 M4-4v-12", "#dcebb6", 3.4),
    s,
  );
export const apple = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    shape(
      "M0-18C-47-42-45 41-8 36Q0 33 9 36C44 38 48-40 0-18Z",
      "#e6603f",
      "#76301d",
    ) +
      shape("M-29 13Q-3 38 29-10Q32 44 2 32Q-21 37-29 13Z", "#c54430") +
      line("M0-15Q1-25-6-34", "#653b22", 5) +
      shape("M0-25Q6-47 28-35Q23-21 0-25Z", "#4d9463", "#285839", 2) +
      line("M-23 0Q-22-9-15-11", "#ffcf99", 5),
    s,
  );
export const bird = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    line("M-4 18v15h5 M8 18v15h5", "#78402b", 3) +
      shape(
        "M-38-4L-15 0Q-9-34 13-30Q31-28 28-9Q34 23 1 24Q-23 25-38-4Z",
        "#ca5e32",
        "#703925",
      ) +
      shape("M-18 9Q7 3 22-8Q30 18 2 22Q-9 21-18 9Z", "#ffce78") +
      shape("M-28 2Q-1-14 4 3Q-3 19-28 2Z", "#e99740", "#863722", 2) +
      shape("M28-14l12 6-12 5Z", gold, "#693124", 2) +
      disk(17, -16, 3.7, ink) +
      disk(18, -17.3, 1.1, cream),
    s,
  );
export const grain = (x: number, y: number, s = 1) =>
  at(
    x,
    y,
    line("M0 37V-21", "#724929", 4) +
      dots(3, (i) =>
        at(
          0,
          i * 14 - 16,
          [-1, 1]
            .map(
              (k) =>
                `<ellipse cx="${k * 11}" rx="7" ry="14" transform="rotate(${k * 43} ${k * 11} 0)" fill="${gold}" stroke="#965221" stroke-width="2"/>`,
            )
            .join(""),
        ),
      ) +
      '<ellipse cy="-29" rx="7" ry="12" fill="#f3b644" stroke="#965221" stroke-width="2"/>',
    s,
  );
