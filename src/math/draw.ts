// 480 × 200 canvas, pale warm background. Keep labels within, e.g. centered at (240,100).
export const ink = "#243339",
  teal = "#087366",
  red = "#b83e21",
  blue = "#2858a6",
  gold = "#f3b546",
  muted = "#715f49",
  cream = "#fff4db",
  pale = "#ebd9b7";
export const dots = (count: number, f: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => f(i)).join("");
export const line = (
  x: number,
  y: number,
  X: number,
  Y: number,
  c = ink,
  w = 3,
) =>
  `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
export const circle = (
  x: number,
  y: number,
  r: number,
  c = teal,
  stroke = "none",
  w = 2,
) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  c = teal,
  rx = 5,
  stroke = "none",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rx}" stroke="${stroke}" stroke-width="2"/>`;
export const path = (d: string, c = ink, w = 3, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const label = (
  x: number,
  y: number,
  s: string | number,
  c = ink,
  size = 20,
  anchor = "middle",
) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-weight="650" fill="${c}" font-size="${size}">${String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text>`;
export const fmt = (n: number, d = 3) =>
  Number(n.toFixed(d)).toLocaleString("tr-TR", { maximumFractionDigits: d });
