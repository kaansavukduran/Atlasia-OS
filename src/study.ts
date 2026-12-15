import data from "./study.json";
import { btn, esc, icon, pad } from "./common";
import { lessons, route } from "./lessons";
import { normalize } from "./lexicon";
import "./study.css";
type Show = (title: string, body: string) => void;
export const groups = [
  "Yazılım mantığı",
  "Üniversite atölyeleri",
  "Bilgisayar bilimi alanları",
];
const byLesson = new Map<number, number[]>();
data[0].forEach((item, n) =>
  item.ids.forEach((id) => byLesson.set(id, [...(byLesson.get(id) ?? []), n])),
);
const jump = (g: number, n: number) =>
  btn(
    "study:" + g + ":" + n,
    "ChevronRight",
    data[g][n].title,
    true,
    "row study-jump",
  );
export const studyBlock = (id: number) => {
  const list = byLesson.get(id) ?? [];
  const schools = data[1]
    .map((row, i) => (row.ids.includes(id) ? jump(1, i) : ""))
    .join("");
  const fields = data[2]
    .map((row, i) => (row.ids.includes(id) ? jump(2, i) : ""))
    .join("");
  return (
    (list.length
      ? '<section class="reading-links"><h3>Yazılım mantığı</h3>' +
        list.map((i) => jump(0, i)).join("") +
        "</section>"
      : "") +
    (schools || fields
      ? '<details class="reading-links"><summary>Üniversite ve alan bağlantıları</summary>' +
        schools +
        fields +
        "</details>"
      : "")
  );
};
export const collections = () =>
  groups.map((t, i) => btn("study:" + i, "BookOpen", t, true, "row")).join("");
export const findStudies = (query: string) =>
  data
    .map((group, g) =>
      group
        .map((x, i) =>
          normalize(x.title + " " + x.text).includes(query) ? jump(g, i) : "",
        )
        .join(""),
    )
    .join("");
const descriptions = [
  "Önce bir sorun seç, örneği dene ve ayrıntılarını ilgili derste incele. Baris Dere’nin eğitim serisindeki konular Atlasia için yeniden işlendi. Dış kaynakları açmak için internet gerekir.",
  "Üniversitelerin açık programları ve ders malzemelerinden hareketle hazırlanan bu uygulamaları kendi derslerinle birlikte dene.",
  "CS2023’ün 17 bilgi alanını kendi çalışmalarınla keşfet. İlgilendiğin alanda bir başlangıç dersi seç.",
];
export function showStudy(a: string, show: Show) {
  const [, group, chapter, page] = a.split(":");
  const g = Number(group),
    i = Number(chapter),
    p = Number(page) || 0;
  const rows = data[g];
  if (!rows) return;
  if (!rows[i]) {
    show(
      groups[g],
      "<p>" +
        descriptions[g] +
        "</p>" +
        rows.map((_, n) => jump(g, n)).join(""),
    );
    return;
  }
  const row = rows[i];
  const demo =
    g === 0
      ? '<a class="row" href="' +
        route(470 + i) +
        '">' +
        icon("FlaskConical") +
        "Deneyi aç " +
        icon("ArrowRight") +
        "</a>"
      : "";
  const pages = [
    ["Fikir", "<p>" + esc(row.text) + "</p>" + demo],
    ...(row.task
      ? [["Birlikte deneyelim", "<p>" + esc(row.task) + "</p>" + demo]]
      : []),
    ...(row.note ? [["Neden böyle?", "<p>" + esc(row.note) + "</p>"]] : []),
    [
      "İlgili dersler",
      row.ids
        .map(
          (id) =>
            '<a class="row" href="' +
            route(id) +
            '">' +
            esc(lessons[id].title) +
            icon("ArrowRight") +
            "</a>",
        )
        .join(""),
    ],
    [
      "Kaynaklar",
      row.sources
        .map(
          ([label, url]) =>
            '<a class="row" href="' +
            esc(url) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(label) +
            icon("ExternalLink") +
            "</a>",
        )
        .join(""),
    ],
  ];
  const at = "study:" + g + ":" + i + ":";
  const [heading, html] = pages[p];
  show(
    groups[g],
    '<div class="study-head">' +
      btn("study:" + g, "List", "Tüm konular", true) +
      "<small>" +
      pad(i + 1) +
      " / " +
      rows.length +
      '</small></div><section class="study-page"><h3>' +
      esc(row.title) +
      "</h3><strong>" +
      heading +
      "</strong>" +
      html +
      '</section><div class="study-nav">' +
      btn(
        p ? at + (p - 1) : "study:" + g,
        "ArrowLeft",
        p ? "Geri" : "Konular",
        true,
      ) +
      "<small>" +
      (p + 1) +
      " / " +
      pages.length +
      "</small>" +
      btn(
        p + 1 < pages.length
          ? at + (p + 1)
          : "study:" + g + ":" + ((i + 1) % rows.length),
        "ArrowRight",
        p + 1 < pages.length ? "Devam" : "Yeni konu",
        true,
        "primary",
      ) +
      "</div>",
  );
}
