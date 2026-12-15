import { q, esc, btn, icon } from "./common";
import { lessons, route } from "./lessons";
import { lexicon, normalize } from "./lexicon";
import { teaching } from "./teaching";
export { normalize };

const aliases = new Map<string, number>();
const gitPush = lexicon.findIndex((t) => t.name === "Push");
for (const [i, t] of lexicon.entries()) {
  for (const label of [t.name, t.tr, t.en]) {
    const key = normalize(label);
    if (
      (!aliases.has(key) || label === t.name) &&
      !(t.name === "Push" && label === "Push")
    )
      aliases.set(key, i);
  }
}
const special: Record<string, string> = {
  elde: "Elde taşıma",
  ikilik: "İkili sistem",
  belleği: "Bellek",
  belleğe: "Bellek",
  toplayıcı: "Tam toplayıcı",
  basamağı: "Basamak",
  yazmacı: "Yazmaç",
  işlemciyi: "İşlemci",
  çarkı: "Çark",
  delikleri: "Delikli kart",
  bağlayıcı: "Bağlayıcı",
  "boole cebiri": "Boolean cebiri",
};
for (const [alias, target] of Object.entries(special)) {
  const index = aliases.get(normalize(target));
  if (index !== undefined) aliases.set(normalize(alias), index);
}
// Common verbs and names such as "git" should not turn into unrelated commands.
const avoid = new Set([
  "ve",
  "veya",
  "degil",
  "not",
  "or",
  "and",
  "son",
  "adim",
  "dur",
  "atla",
  "arti",
  "ac",
  "bir",
  "bitir",
  "topla",
  "oku",
  "yaz",
  "kopyala",
  "getir",
  "yol",
  "satir",
  "durum",
  "taban",
  "ilk",
  "ust",
  "alan",
  "kodu",
  "programin",
  "tut",
  "dal",
  "adresleme yontemi",
  "al",
  "islem",
  "yukle",
  "say",
  "don",
  "birak",
  "koy",
  "liste",
  "gel",
  "ayir",
  "sirala",
  "sayi",
  "geri",
  "yer",
  "yeni",
  "sayfa",
  "cikis",
  "gir",
  "yazma",
  "zaman",
  "sira",
  "tasi",
  "birlesim",
  "kume",
  "ad",
  "olasi",
  "baslat",
  "varsayilan",
  "yerel",
  "kod",
  "kol",
  "ne",
  "union",
  "port",
  "sort",
  "dosya",
  "artir",
  "karsilastir",
  "bir artir",
  "bir azalt",
  "yapi",
  "bildirim",
  "gecit",
  "sabit",
  "ifade",
  "degismez",
  "fark",
  "cevirici",
  "tanim",
  "cagir",
  "deger",
  "ortak",
  "yuk",
  "kesme",
  "ata",
  "sayi",
  "depo",
]);
function relevant(index: number, id: number, word: string) {
  const { lab } = lessons[id],
    name = lexicon[index].name;
  if (id >= 388 && id < 400 && lexicon[index].lesson !== id) return false;
  if (name === "Paket") return lab === "network";
  if (name === "Git") return word === "Git" || lab === "git";
  if (name === "Taşıma" || name === "Elde taşıma")
    return (
      [
        "bits",
        "alu",
        "reg",
        "pascaline",
        "binaryWheel",
        "cpu",
        "gate",
        "digit4004",
      ].includes(lab) || id === 359
    );
  if (name === "Sütun" || name === "Satır")
    return ["db", "tabulator"].includes(lab);
  return true;
}
const tokens = /[\p{L}\p{N}]+(?:[-+][\p{L}\p{N}]+)*/gu;
function locate(source: string, seen: Set<number>, limit: number, id?: number) {
  const words = [...source.matchAll(tokens)];
  const hits: { i: number; from: number; to: number }[] = [];
  for (let n = 0; n < words.length && hits.length < limit; n++) {
    const from = words[n].index!;
    for (let count = Math.min(4, words.length - n); count > 0; count--) {
      const last = words[n + count - 1],
        to = last.index! + last[0].length;
      const raw = source.slice(from, to),
        key = normalize(raw);

      if ((avoid.has(key) || key.length < 3) && !/^[A-Z]{2,}$/.test(raw))
        continue;
      let i = key === "push" && raw !== "PUSH" ? gitPush : aliases.get(key);
      if (i === undefined && count === 1 && key.length > 5) {
        const root = key.replace(
          /(?:ler|lar|leri|lari|dir|tir|in|un|ini|unu|si|sini|nin|nun|den|dan|te|ta|de|da|ten|tan|e|a|i|u|yi|yu|ya|ye)$/,
          "",
        );
        if (root.length >= 4 && !avoid.has(root)) i = aliases.get(root);
      }
      if (i === undefined || (id !== undefined && !relevant(i, id, raw)))
        continue;
      if (!seen.has(i)) {
        seen.add(i);
        hits.push({ i, from, to });
      }
      n += count - 1;
      break;
    }
  }
  return hits;
}
const bold = (s: string) => s.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
export function annotation(id: number) {
  const used = new Set<number>();
  return (s: string) => {
    let html = "",
      start = 0;
    for (const { i, from, to } of locate(s, used, 3, id)) {
      html +=
        esc(s.slice(start, from)) +
        '<button class="term-link" data-a="term:' +
        i +
        '" title="Bu ne demek? · ' +
        esc(lexicon[i].tr) +
        '">' +
        esc(s.slice(from, to)) +
        "</button>";
      start = to;
    }
    return bold(html + esc(s.slice(start)));
  };
}
export function related(id: number) {
  const l = lessons[id],
    t = teaching[id];
  const found = new Set<number>();
  locate(
    [
      l.title,
      l.intro,
      l.detail,
      l.extra,
      t?.problem,
      t?.walk,
      l.task,
      t?.depth,
    ].join(" "),
    found,
    24,
    id,
  );
  lexicon.forEach((term, i) => {
    if (term.lesson === id) found.add(i);
  });
  return found;
}
function see(i: number) {
  return (
    '<button data-a="term:' + i + '">' + esc(lexicon[i].name) + "</button>"
  );
}
export function meaning(i: number) {
  const t = lexicon[i],
    l = lessons[t.lesson];
  const others = new Set<number>([i]);
  locate(t.definition + " " + t.example, others, 4);
  for (const j of related(t.lesson)) if (others.size < 5) others.add(j);
  others.delete(i);
  const ids = [
    t.lesson,
    ...lessons.flatMap((item, id) =>
      id !== t.lesson &&
      [item.title, item.intro, item.detail].some((s) =>
        normalize(s).includes(normalize(t.name)),
      )
        ? [id]
        : [],
    ),
  ].slice(0, 3);
  return `<div class="definition"><div class="bilingual"><b>${esc(t.tr)}</b> <span lang="en">${esc(t.en)}</span></div>
 <p>${esc(t.definition)}</p><h3>Örnek</h3><p>${esc(t.example)}</p>
 <details><summary>Teknik ayrıntı · ${esc(l.title)}</summary><p>${esc(teaching[t.lesson]?.depth ?? l.detail)}</p></details>
 <h3>Yakın kavramlar</h3><div class="crosslinks">${[...others].map(see).join("")}</div>
 <h3>İlgili dersler</h3>${ids.map((id) => `<a class="row" href="${route(id)}">${esc(lessons[id].title)}${icon("ArrowRight")}</a>`).join("")}
 ${btn("library", "LibraryBig", "Sözlüğü aç", true)}</div>`;
}
export function dictionary(id: number, filter = false, initial = "") {
  const input = q("#lookup") as HTMLInputElement;
  const local = related(id);
  input.value = initial;
  function update() {
    const query = normalize(input.value.trim());
    const data = lexicon.flatMap((t, i) =>
      !query || t.key.includes(query) ? [i] : [],
    );
    function rows(items: number[]) {
      return items
        .map(
          (i) =>
            `<details data-entry="${i}"><summary>${esc(lexicon[i].name)}<small lang="en">${esc(lexicon[i].en)}</small></summary></details>`,
        )
        .join("");
    }
    const near = data.filter((i) => local.has(i));
    const all = data.filter((i) => !local.has(i));
    q("#entries").innerHTML =
      (near.length
        ? "<h3>Bu derste · " + near.length + "</h3>" + rows(near)
        : "") +
        ((!filter || query) && all.length
          ? "<h3>Diğer terimler · " + all.length + "</h3>" + rows(all)
          : "") || "Eşleşen terim yok. Daha kısa bir sözcük dene.";
  }
  q("#entries").addEventListener(
    "toggle",
    (e) => {
      const node = e.target as HTMLDetailsElement;
      if (node.open && node.dataset.entry && node.children.length === 1)
        node.insertAdjacentHTML("beforeend", meaning(+node.dataset.entry));
    },
    true,
  );
  input.oninput = update;
  update();
  if (!filter) input.focus();
}

const mapSteps = [
  [
    "Uygulama",
    "let a = 255",
    "Kullanıcıya toplamı göstermek istiyoruz. Aynı kaynak metninde b’ye 1 verip print(a + b) yaz. Henüz ortada yalnızca karakterler var.",
    356,
  ],
  [
    "Derleyici",
    "atlasc hesap.at",
    "Çevirici adları belirler, ifadeyi küçük işlemlere böler. Assembler bunları hedefin okuyacağı baytlara çevirir. Hazır bir uygulama çalıştırıldığında bu çeviri önceden yapılmış olabilir.",
    88,
  ],
  [
    "İşletim sistemi",
    "başlat hesap",
    "Kabuk programı ister. Çekirdek boş bir bölüm ve süreç kaydı ayırır. Zamanlayıcı bu göreve sıra verdiğinde işlemciye hangi komuttan devam edeceğini bildirir.",
    348,
  ],
  [
    "Bellek",
    "kod + iki sayı",
    "Komutlar ve geçici değerler görev için ayrılan alanda durur. İşlemci adres yoluyla bir konum seçer, okuduğunu yazmaçlara taşır. Aynı adres başka bir görevde başka bir bölüme karşılık gelebilir.",
    345,
  ],
  [
    "İşlemci",
    "255 + 1",
    "Toplayıcının dokuzuncu basamağına bir elde gider. 8 bitlik yazmaç yalnızca sekiz sıfırı saklar. 32 bitlik yazmaç dokuzuncu biti de tutar. Bellek ve işlemci arasında bu alışveriş her komutta tekrarlanabilir.",
    22,
  ],
  [
    "Çıktı",
    "0 veya 256",
    "Atlas’ın OUT komutu yazmaçtaki sayıyı okunur metne çevirir. Bilgisayarım bölümünde bu metin terminale ulaşır. Gerçek bir işletim sisteminde uygulama genellikle çekirdekten yazma hizmeti ister.",
    359,
  ],
] as const;
export function systemMap() {
  return (
    '<p>Bir toplama programının yolunu izle. Ayrıntısını görmek için bir bölüm seç.</p><div class="system-map">' +
    mapSteps
      .map(
        ([name, code], i) =>
          `<button data-part="${i}" aria-pressed="${!i}"><span>${name}</span><code>${code}</code></button>`,
      )
      .join("") +
    '</div><div id="mapdetail" aria-live="polite"></div>'
  );
}
export function selectPart(i: number) {
  q(".system-map")
    .querySelectorAll("button")
    .forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
  const [title, , text, id] = mapSteps[i];
  q("#mapdetail").innerHTML =
    `<h3>${title}</h3><p>${text}</p><a class="row" href="${route(id)}">${lessons[id].title}${icon("ArrowRight")}</a>`;
}
