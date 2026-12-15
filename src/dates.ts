import landmarks from "./landmarks.json";
export type Period = {
  start: number;
  end: number;
  approx: boolean;
  evidence: string;
};
const known = new Map<string, Period>(landmarks.map((row) => [row.year, row]));
known.set("Tarih öncesi", {
  start: -25000,
  end: -20000,
  approx: true,
  evidence: "Arkeolojik buluntu",
});
export function period(year: string): Period {
  if (known.has(year)) return known.get(year)!;
  const [a, b] = Array.from(year.matchAll(/\b\d{4}\b/g), (m) => Number(m[0]));
  if (!a) throw Error("Tarihleme bilgisi eksik " + year);
  return { start: a, end: b ?? a, approx: false, evidence: "Dönüm noktası" };
}
export const byDate = (a: string, b: string) =>
  period(a).start - period(b).start;
