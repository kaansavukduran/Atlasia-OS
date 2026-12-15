import { beginnings, firstTexts } from "./beginnings";
import type { Activity } from "./play";

export type Source = [string, string];
export type Visit = {
  id: number;
  year: string;
  title: string;
  fact: string;
  ids: number[];
  sources: Source[];
};
export const firstVisit: Visit = {
  id: 388,
  year: "Tarih öncesi",
  title: "Bir nesne, bir iz",
  fact: "Kongo’daki Ishango kemiğinde üç sıra işaret var. Smithsonian’ın yaklaşık 25 bin yıllık yaş tahmini bu nesneye ait. Çentiklerin tam olarak neyi anlattığını bilmiyoruz. Kâseler ve taşlar, eşlemeyi bugün denemek için kullandığımız bir örnek.",
  ids: beginnings.map((_, i) => 388 + i),
  sources: [
    [
      "Smithsonian · Ishango kemiği",
      "https://humanorigins.si.edu/evidence/behavior/recording-information/ishango-bone",
    ],
    [
      "Smithsonian · Bilgi kaydetme",
      "https://humanorigins.si.edu/evidence/behavior/recording-information",
    ],
    [
      "IES · Erken çocuklukta matematik",
      "https://ies.ed.gov/ncee/wwc/PracticeGuide/18",
    ],
  ],
};
export const visits: Visit[] = [firstVisit];
export const scenes: Record<number, Activity> = Object.fromEntries(
  beginnings.map((a, i) => [388 + i, a]),
);
export const additions = beginnings.map((a, j) => ({
  ...firstTexts[j],
  title: a.title,
  lab: "kesif" + (j + 1),
  stage: 17,
  j,
  initial: "",
  module: ["Eşle ve say", "Değiştir ve izle", "Grupla ve hatırla"][
    Math.floor(j / 4)
  ],
  head: "Ne fark ettin?",
  detail: a.why,
  extra: "",
  task: a.tryIt,
  sources: firstVisit.sources,
}));
export const stageNames = ["İlk izler ve sayma"];
export const sceneNames = () =>
  Object.fromEntries(additions.map(({ lab, title }) => [lab, title])) as Record<
    string,
    string
  >;
