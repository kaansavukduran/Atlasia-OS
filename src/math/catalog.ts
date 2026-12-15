import type { Topic } from "./model";
import { foundation } from "./foundation";
import { algebra } from "./algebra";
import { analysis } from "./analysis";
import { engineering } from "./engineering";
import { data } from "./data";
import { frontiers } from "./frontiers";
import { origins } from "./origins";
import { integers } from "./integers";
import { higher } from "./higher";
import { modern } from "./modern";
import { problems } from "./problems";

export const groups = [
  {
    name: "Temel matematik",
    topics: [...foundation.slice(0, 2), ...origins, ...foundation.slice(2)],
  },
  { name: "Cebir ve sayılar", topics: [...algebra, ...integers] },
  { name: "Geometri ve analiz", topics: [...analysis, ...higher] },
  { name: "Bilgisayar mühendisliği", topics: [...engineering, ...modern] },
  { name: "Olasılık, veri ve yapay zekâ", topics: data },
  { name: "İspat ve uygulamalar", topics: frontiers },
  { name: "Büyük problemler", topics: problems },
];
export const levels = [
  "Tüm düzeyler",
  "İlk adımlar",
  "Ortaokul ve lise",
  "Üniversite",
  "İleri ve araştırma",
];
export const eras: [number, string][] = [
  [-Infinity, "Tüm dönemler"],
  [-Infinity, "Tarih öncesi"],
  [-3500, "Eski Çağ"],
  [500, "500 ile 1499"],
  [1500, "1500 ile 1799"],
  [1800, "19. yüzyıl"],
  [1900, "20. yüzyıl"],
  [2000, "2000 ile 2026"],
];
export const byTime = groups
  .flatMap((g) => g.topics)
  .sort((a, b) => a.year - b.year);
export const byId = new Map(byTime.map((t) => [t.id, t]));
export const groupOf = (t: Topic) => groups.find((g) => g.topics.includes(t))!;
export const mathRoute = (id: string) => "#/matematik/" + id;

// The learning route respects the dependencies even when the historical
// publication appears much earlier than a modern way of explaining it.
const needs: Record<string, string> = {
  "cebir-denklem": "cebir-bilinmeyen bolme kesir",
  "cebir-esitsizlik": "cebir-denklem tam-sayi",
  "cebir-fermat": "cebir-mod asal us",
  "cebir-galois": "cebir-sonlu-cisim cebir-polinom",
  "cebir-grup": "cebir-mod",
  "cs-kume": "toplama cikarma",
  "cs-boole": "cs-onerme",
  "cs-dongu": "cs-kosul",
  "cs-fonksiyon": "cs-degisken",
  "cs-derleyici": "cs-makine-dili cs-fonksiyon",
  "cs-dogruluk": "cs-dongu cs-bit",
  "cs-yigin": "cs-degisken",
  "cs-cizge": "cs-yigin",
  "cs-arama": "cs-dongu",
  "cs-karmasiklik": "cs-arama us",
  "cs-ozyineleme": "cs-fonksiyon",
  "cs-dinamik": "cs-ozyineleme",
  "cs-hesaplama": "cs-ikilik cs-dongu",
  "cs-hamming": "cs-ikilik cs-boole",
  "gradyan-inisi": "analiz-turev vektor-toplami",
  algilayici: "ic-carpim cs-kosul",
  "geri-yayilim": "analiz-zincir gradyan-inisi algilayici",
  softmax: "cebir-ustel es-sansli-olasilik",
  "dikkat-mekanizmasi": "softmax ic-carpim matris-donusumu",
  "uretim-difuzyon": "dagilim-yayilim geri-yayilim",
  "modeli-degerlendir": "hipotez-testi algilayici",
  "ilk-es": "",
  rakamlar: "kil-on",
  "kil-bir": "ilk-iz",
  "kil-grup": "kil-gelen",
  "kil-kare": "kil-grup",
  "kil-pay": "kil-grup",
  "kil-ses": "kil-bir",
  "kil-on": "kil-ses",
  "kil-gelen": "kil-on",
  "kil-giden": "kil-gelen",
  uzunluk: "kil-on",
  zaman: "basamak bolme",
  ondalik: "kesir basamak",
  "sayi-sifir": "rakamlar cikarma",
  "sayi-irrasyonel": "karekok kesir sayi-otuzalti",
  "sayi-sonsuz-ondalik": "ondalik analiz-seri",
  "sayi-otuzalti": "asal",
  "sayi-kalan": "cebir-mod",
  "sayi-egri": "cebir-mod cebir-polinom geo-koordinat",
  "yuksek-borel": "cs-kume sonsuz analiz-gercel",
  "yuksek-hilbert": "ic-carpim analiz-fonksiyonel",
  "yuksek-dagilim": "analiz-turev analiz-integral",
  "yuksek-sobolev": "yuksek-dagilim analiz-olcu",
  "yuksek-kaos": "analiz-dizi cebir-fonksiyon",
  "yuksek-dalgacik": "analiz-fourier ic-carpim",
  "modern-fraktal": "cebir-carpim analiz-dizi",
  "modern-bellek": "matris-donusumu cs-bellek cs-dongu",
  "modern-sayi": "cs-ikilik cebir-ustel",
  "modern-gpu": "ic-carpim cs-islemci",
  "modern-ototurev": "analiz-zincir cs-fonksiyon",
  "modern-dusuk-rutbe": "tekil-deger geri-yayilim",

  basamak: "rakamlar toplama",
  carpma: "toplama",
  bolme: "carpma",
  alan: "uzunluk carpma",
  hacim: "alan",
  kesir: "bolme",
  oran: "kesir",
  "tam-sayi": "cikarma",
  asal: "bolme",
  us: "carpma",
  karekok: "us kil-kare",
  "cebir-bilinmeyen": "toplama cikarma",
  "cebir-sistem": "cebir-denklem",
  "cebir-ikinci-derece": "cebir-denklem karekok",
  "cebir-fonksiyon": "cebir-bilinmeyen",
  "cebir-ustel": "cebir-fonksiyon us tam-sayi",
  "cebir-logaritma": "us cebir-ustel cebir-ters",
  "cebir-log-kurallari": "cebir-logaritma cebir-taban",
  "cebir-karmasik": "tam-sayi karekok cebir-ikinci-derece",
  "cebir-duzlem": "cebir-karmasik geo-koordinat geo-pisagor",
  "cebir-euler": "cebir-carpim geo-trigonometri analiz-seri",
  "cebir-mod": "bolme tam-sayi",
  "geo-aci": "uzunluk",
  "geo-pisagor": "geo-ucgen karekok",
  "geo-benzerlik": "geo-ucgen oran",
  "geo-pi": "oran alan",
  "geo-trigonometri": "geo-benzerlik geo-pisagor",
  "geo-koordinat": "tam-sayi",
  "geo-kure": "geo-pi geo-ucgen",
  "analiz-dizi": "cebir-fonksiyon",
  "analiz-limit": "analiz-dizi",
  "analiz-turev": "analiz-limit cebir-fonksiyon",
  "analiz-integral": "alan analiz-limit",
  "analiz-temel": "analiz-integral analiz-turev",
  "analiz-taylor": "analiz-seri analiz-turev",
  "analiz-denklem": "analiz-turev analiz-integral",
  "analiz-kismi": "analiz-turev",
  "analiz-fourier": "geo-trigonometri analiz-seri analiz-integral",
  "analiz-gercel": "analiz-limit",
  "analiz-karmasik": "cebir-duzlem analiz-turev",
  "analiz-olcu": "analiz-gercel yuksek-borel",
  "analiz-fonksiyonel": "metrik analiz-olcu",
  "cs-onerme": "ilk-es",
  "cs-bit": "ilk-iz",
  "cs-ikilik": "cs-bit basamak us",
  "cs-transistor": "cs-bit",
  "cs-toplayici": "cs-ikilik cs-boole",
  "cs-bellek": "cs-bit",
  "cs-islemci": "cs-bellek",
  "cs-makine-dili": "cs-islemci cs-ikilik",
  "cs-degisken": "cs-bellek",
  "cs-kosul": "cs-degisken cs-onerme",
  "sayma-ilkesi": "carpma",
  "es-sansli-olasilik": "kesir oran",
  "beklenen-deger": "es-sansli-olasilik",
  ornekleme: "es-sansli-olasilik",
  "vektor-toplami": "geo-koordinat",
  "matris-donusumu": "ic-carpim",
  "regresyon-kareler": "cebir-fonksiyon dagilim-yayilim",
  "tekil-deger": "ozdeger-ve-ozvektor",
  "asal-ispati": "asal",
  yuzey: "geo-ucgen hacim",
  dunya: "geo-aci oran ondalik",
  sonsuz: "ilk-es cs-kume cs-bit",
  tumevarim: "us cs-onerme",
  metrik: "geo-pisagor geo-koordinat",
  "dogrusal-programlama": "cebir-esitsizlik cebir-sistem",
  entropi: "cebir-logaritma beklenen-deger cs-bit",
  "yapay-geometri": "geo-ucgen cs-onerme",
  "first-proof": "asal-ispati cs-dongu yapay-geometri",
  konigsberg: "toplama",
  "dort-renk": "konigsberg",
  collatz: "bolme cs-dongu",
  goldbach: "asal",
  "ikiz-asallar": "asal-ispati",
  fermat: "us geo-pisagor",
  durma: "cs-dongu cs-fonksiyon",
  "hilbert-on": "durma cebir-polinom",
  "p-np": "sayma-ilkesi cs-karmasiklik cebir-polinom",
  "sureklilik-hipotezi": "sonsuz",
  riemann: "asal cebir-karmasik analiz-seri analiz-karmasik",
  poincare: "yuzey",
  "birch-swinnerton-dyer": "sayi-egri analiz-seri",
  "navier-stokes": "analiz-kismi analiz-alan",
  "yang-mills": "analiz-alan analiz-fonksiyonel",
  hodge: "yuzey analiz-karmasik",
};
export function prepare(t: Topic): Topic[] {
  const list = groupOf(t).topics,
    i = list.indexOf(t);
  const ids =
    needs[t.id]?.split(" ").filter(Boolean) ?? (i ? [list[i - 1].id] : []);
  return ids.map((id) => {
    const entry = byId.get(id);
    if (!entry) throw Error("Eksik ön bilgi " + id);
    return entry;
  });
}
export const byLearning: Topic[] = [];
function visit(t: Topic, trail: Topic[] = []) {
  if (byLearning.includes(t)) return;
  if (trail.includes(t)) throw Error("Döngü " + t.id);
  for (const entry of prepare(t)) visit(entry, [...trail, t]);
  byLearning.push(t);
}
groups
  .flatMap((g) => g.topics)
  .sort(
    (a, b) =>
      a.level - b.level || Number(a.year === 2026) - Number(b.year === 2026),
  )
  .forEach((t) => visit(t));
