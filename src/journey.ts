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
export const sceneNames = () =>
  Object.fromEntries(additions.map(({ lab, title }) => [lab, title])) as Record<
    string,
    string
  >;
import data from "./landmarks.json";
import schools from "./study.json";
import softwareLinks from "./softwareLinks.json";
import { mathActivities } from "./mathActivities";
import { systemActivities } from "./systemActivities";
import { softwareActivities } from "./softwareActivities";
import { crossLabs, precision } from "./precision";
import mathDepth from "./mathDepth.json";
import systemDepth from "./systemDepth.json";
import mathText from "./mathBridges.json";
import systemText from "./systemBridges.json";
import { period } from "./dates";
export const stageNames = [
  "İlk izler ve sayma",
  "Matematik, mantık ve devreler",
  "Hesaplama ve sistemler",
  "Yazılım geliştirme",
];
const math = [
  "Ölçü ve çıkarım",
  "Kural ve bilinmeyen",
  "Sıfır ve denklem",
  "Yeni sayı gösterimleri",
  "Koordinat ve değişim",
  "Çizge ve belirsizlik",
  "Yaklaşım ve sinyal",
  "Vektör ve matris",
  "İspat ve veri",
  "Olasılık ve mantık",
];
const systems = [
  "Hesap ve elektronik",
  "Kaynak ve bilgi",
  "Model ve veri yapısı",
  "Tür ve nesne",
  "Yazılım tasarımı",
  "Ağ ve kalıcılık",
  "Dağıtık hesaplama",
  "Çağdaş sistemler",
];
const software = [
  "İlk programını tasarla",
  "Yapılar ve davranış",
  "Veriyi sakla",
  "Uygulamayı büyüt",
  "İşlet ve izle",
];
const depths = [...mathDepth, ...systemDepth];
const examples = [...mathText, ...systemText];
const labs = { ...mathActivities, ...systemActivities, ...crossLabs };
export const related: Record<number, number[]> = {};
const asLinks = (sources: string[][]): Source[] =>
  sources.map(([t, u]) => [t, u]);
Object.assign(scenes, precision);
data.forEach((row, i) => {
  const id = 400 + i;
  const a = (scenes[id] = labs[i + 2]);
  const j = i < 38 ? i : i - 38;
  const sources = asLinks(row.links);
  const { year, fact, title } = row;
  visits.push({ id, year, fact, title, ids: [id], sources });
  related[id] = row.related;
  const { evidence } = period(year);
  const label = id === 469 ? evidence : evidence + " · " + year;
  const frame = a.render(a.initial);
  additions.push({
    title,
    lab: "durak" + (i + 2),
    stage: i < 38 ? 18 : 19,
    j,
    initial: "",
    module: (i < 38 ? math : systems)[Math.floor(j / 4)],
    problem: row.question || a.prompt,
    intro: examples[i],
    head: label,
    detail: fact,
    extra: "",
    walk: (row.question ? a.prompt + " " : "") + frame.note,
    task: a.tryIt,
    depth: depths[i],
    bridge: a.why,
    sources,
  });
});
schools[0].forEach((row, j) => {
  const id = 470 + j,
    a = (scenes[id] = softwareActivities[j + 1]);
  const year = String(softwareLinks[j].year),
    fact = softwareLinks[j].context;
  const sources = asLinks(row.sources);
  const title = row.title;
  visits.push({ id, year, title, fact, ids: [id], sources });
  related[id] = row.ids;
  additions.push({
    title,
    lab: "yazilim" + (j + 1),
    stage: 20,
    j,
    initial: "",
    module: software[Math.floor(j / 4)],
    problem: a.prompt,
    intro: row.text,
    head: "Tarihle bağlantısı · " + year,
    detail: fact,
    extra: "",
    walk: a.render(a.initial).note + " " + a.tryIt,
    task: row.task,
    depth: a.why,
    bridge: row.note,
    sources,
  });
});
