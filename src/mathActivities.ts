import { move, picture, type Activity, type Frame, type Move } from "./play";

// Dimensions are integral positions, switch settings or step counts. Derive
// quantities (including negatives and fractions) on every frame to avoid drift.
function lesson(
  title: string,
  prompt: string,
  initial: number[],
  limits: number[],
  why: string,
  tryIt: string,
  draw: Activity["render"],
): Activity {
  return {
    title,
    prompt,
    initial,
    why,
    tryIt,
    render: (values) =>
      draw(
        initial.map((start, i) =>
          Number.isInteger(values[i]) &&
          values[i] >= 0 &&
          values[i] <= limits[i]
            ? values[i]
            : start,
        ),
      ),
  };
}
const ink = "#252a31",
  pine = "#176456",
  clay = "#aa4525",
  ochre = "#e9ae5f",
  cream = "#fff9ed",
  pale = "#d3c3a9",
  blue = "#2564a0";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const many = (n: number, f: (i: number) => string) => range(n).map(f).join("");
const fmt = (n: number, digits = 3) =>
  Number(n.toFixed(digits)).toString().replace(".", ",").replace("-", "−");
const cycle = (n: number, limit: number) => (n >= limit ? 0 : n + 1);
const line = (
  a: number,
  b: number,
  c: number,
  d: number,
  color = ink,
  width = 2,
) =>
  '<path d="M' +
  a +
  " " +
  b +
  "L" +
  c +
  " " +
  d +
  '" fill="none" stroke="' +
  color +
  '" stroke-width="' +
  width +
  '" stroke-linecap="round"/>';
const box = (x: number, y: number, w: number, h: number, color = pale, r = 5) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  color +
  '"/>';
const dot = (x: number, y: number, r: number, color = pine, stroke = "none") =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  color +
  '" stroke="' +
  stroke +
  '" stroke-width="2"/>';
// The same normalized Move indices power the visible buttons and diagram.
const tap = (index: number, inside: string) =>
  index < 0 ? inside : '<g data-move="' + index + '">' + inside + "</g>";
const label = (
  x: number,
  y: number,
  t: number | string,
  color = ink,
  size = 20,
) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" text-anchor="middle" fill="' +
  color +
  '" font-size="' +
  size +
  '" font-weight="600">' +
  t +
  "</text>";
const svgPath = (
  points: number[][],
  stroke: string,
  fill = "none",
  close = false,
  width = 3,
) =>
  '<path d="M' +
  points.map(([x, y]) => x.toFixed(2) + " " + y.toFixed(2)).join(" L") +
  (close ? " Z" : "") +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-linejoin="round" stroke-width="' +
  width +
  '"/>';
const round = (n: number) => Math.round(n * 1e8) / 1e8;
const tau = 2 * Math.PI;
const circle = (x: number, y: number, r: number, a: number) => [
  x + r * Math.cos(a),
  y - r * Math.sin(a),
];
const arrow = (x: number, y: number, u: number, v: number, color = pine) => {
  const a = Math.atan2(v - y, u - x);
  return (
    line(x, y, u, v, color, 4) +
    svgPath(
      [circle(u, v, 11, -a + 2.65), [u, v], circle(u, v, 11, -a - 2.65)],
      color,
    )
  );
};
const grid = (cx: number, cy: number, unit: number, span: number) =>
  many(span * 2 + 1, (i) => {
    const n = (i - span) * unit,
      l = span * unit,
      c = n === 0 ? ink : pale;
    return (
      line(cx + n, cy - l, cx + n, cy + l, c, n === 0 ? 2 : 1) +
      line(cx - l, cy + n, cx + l, cy + n, c, n === 0 ? 2 : 1)
    );
  });
function scene(
  art: string,
  note: string,
  controls: Move[],
  step?: number[],
): Frame {
  return { art: picture(art), note, controls, step };
}

export const mathActivities: Record<number, Activity> = {
  2: lesson(
    "Kil tabletin iki alanı",
    "Bir damga seç, iki ölçü ekle, sonra birini geri ver.",
    [0, 3, 1, 0],
    [1, 8, 8, 1],
    "Bir çizgi tek başına neyi saydığını söylemez. Ürün damgasını çizgilerin yanına koyunca başka biri işareti okuyabilir. Miktarı değiştirmek için damgayı silmeye gerek kalmaz. Bu modelde her yeni teslimat bir işlem, eski bir işlemi yeniden okumak ise yalnızca bir gözlemdir.",
    "Tahıla iki ekle, kaba geçip bir tane çıkar. Yeniden tahıla döndüğünde kaç çizgi bulacağını arkadaşına anlat.",
    ([type, a, b, replayed]) => {
      const n = type ? b : a,
        update = (k: number) => [type, type ? a : k, type ? k : b, 0];
      const marks = (y: number, j: number) =>
        box(25, y, 370, 67, j === type ? "#ebbc89" : "#e3d2b5", 12) +
        (j === 0
          ? line(65, y + 15, 65, y + 54, ink, 3) +
            many(
              3,
              (i) =>
                line(51, y + 13 + i * 10, 65, y + 24 + i * 10, pine, 5) +
                line(79, y + 13 + i * 10, 65, y + 24 + i * 10, pine, 5),
            )
          : dot(65, y + 33, 18, "none", ink) +
            dot(65, y + 33, 12, "none", clay)) +
        many(j ? b : a, (i) =>
          line(112 + i * 30, y + 17, 109 + i * 30, y + 49, clay, 6),
        ) +
        label(367, y + 42, j ? b : a);
      const plus = update(Math.min(8, n + 2)),
        minus = update(Math.max(0, n - 1));
      return scene(
        tap(type ? 0 : -1, marks(12, 0)) + tap(type ? -1 : 0, marks(90, 1)),
        "Başak " +
          a +
          " ölçü tahıl, yuvarlak damga " +
          b +
          " kap. " +
          (replayed
            ? "Aynı kayıt okundu. Miktar değişmedi."
            : "Seçili ürün " + (type ? "kap." : "tahıl.")),
        [
          move(type ? "Başak seç" : "Kap seç", [1 - type, a, b, 0]),
          ...(n <= 6 ? [move("İki ekle", plus)] : []),
          ...(n ? [move("Bir çıkar", minus)] : []),
          ...(replayed ? [] : [move("Yine oku", [type, a, b, 1])]),
        ],
        n <= 6 ? plus : minus,
      );
    },
  ),
  3: lesson(
    "Bir demet kaç birim?",
    "Üç birimden bir demet kur. Sonra altmışlık sayacı dene.",
    [0, 2],
    [2, 120],
    "Bir demet yapınca içindeki küçük parçalar kaybolmaz. Basamaklı yazımda bir üst konumun ne kadar tuttuğunu seçtiğimiz taban belirler. Babil tabletlerinde altmışlık bir düzen görülür. Karenin köşegenini ölçen başka bir tablet de tam sayılar arasındaki bir uzunluğu yaklaşık yazma gereğini gösterir.",
    "Üçlük ve altmışlıkta bir sonraki demet için gereken parçaları karşılaştır. Kareye geçip iki komşu uzunluğun karelerinin 2’yi nasıl çevrelediğini bul.",
    ([mode, n]) => {
      const modes = [
        move("Üçlü", [0, 2]),
        move("Altmışlı", [1, 59]),
        move("Köşegen", [2, 14]),
      ];
      if (mode === 2) {
        const t = n === 15 ? 15 : 14,
          a = t / 10;
        return scene(
          box(48, 18, 128, 128, pale, 0) +
            line(48, 146, 176, 18, pine, 4) +
            label(112, 166, 1) +
            label(270, 65, fmt(a) + "² = " + fmt(a * a)) +
            label(
              270,
              106,
              fmt(a * a) + (a * a < 2 ? " &lt; 2" : " &gt; 2"),
              clay,
            ),
          "Köşegenin karesi 1² + 1² = 2 olur. Bu uzunluk 1,4 ile 1,5 arasındadır.",
          [
            ...modes.slice(0, 2),
            move(t === 14 ? "1,5 dene" : "1,4 dene", [2, 29 - t]),
          ],
        );
      }
      const base = mode ? 60 : 3,
        c = Math.floor(n / base),
        r = n % base,
        step = [mode, n + 1];
      return scene(
        box(15, 15, 155, 110, pine) +
          label(92, 58, c, cream, 34) +
          label(92, 92, "demet", cream) +
          many(base, (i) =>
            dot(
              207 + (i % 10) * 20,
              mode ? 20 + Math.floor(i / 10) * 19 : 63,
              7,
              i < r ? clay : pale,
            ),
          ) +
          label(210, 155, c + " × " + base + " + " + r + " = " + n),
        c +
          " tam demet ve " +
          r +
          " tek birim var. " +
          (r === base - 1
            ? "Bir tane daha eklersen demet oluşur."
            : "Bir demet için " + (base - r) + " birim daha gerekir."),
        [
          ...(n < 120 ? [move("Bir ekle", step)] : []),
          modes[1 - mode],
          modes[2],
        ],
        n < 120 ? step : undefined,
      );
    },
  ),
  4: lesson(
    "İki ekmek, üç pay",
    "Her ekmeği altı eş parçaya ayır. Her kişiye yarım ve altıda bir ver.",
    [0, 0],
    [3, 1],
    "Bir ekmeğin yarısı, altıda birlik üç parçadır. Yanına bir parça daha koyunca dört altıda bir, yani üçte iki olur. Altıda birin hangi bütüne göre ölçüldüğüne dikkat et. Burada bir bütün tek ekmektir. İki ekmekten çıkan on iki küçük parçanın her biri aynı büyüklüktedir.",
    "Dilimleri üç satıra diz. Her sırada dört parça olduğunda çarpmanın eşit grupları saymayı nasıl kısalttığını göster.",
    ([s, rows]) => {
      const who = ["A", "B", "C"];
      const art = many(12, (i) => {
        const given = i < 4 * s,
          j = Math.floor(i / 4),
          x = rows ? 70 + (i % 4) * 71 : 23 + (i % 6) * 63,
          y = rows ? 11 + j * 50 : 19 + Math.floor(i / 6) * 70;
        return tap(
          given ? -1 : 0,
          box(
            x,
            y,
            59,
            rows ? 45 : 61,
            given ? [pine, clay, blue][j] : ochre,
            9,
          ) +
            label(
              x + 30,
              y + (rows ? 30 : 37),
              given ? who[j] : "⅙",
              given ? cream : ink,
              24,
            ),
        );
      });
      const give = [s + 1, rows];
      return scene(
        art,
        s === 3
          ? "Üç kişi de 4/6 aldı. 3 × 4 = 12 parça iki ekmeğin tamamıdır."
          : 12 -
              4 * s +
              " parça kaldı. Sırada " +
              who[s] +
              " var. Her pay, tek ekmeğin 4/6’sı.",
        [
          ...(s < 3
            ? [move("Bir pay ver", give)]
            : [move("Geri topla", [0, rows])]),
          move(rows ? "İki ekmek" : "Üç sıra", [s, 1 - rows]),
        ],
        s < 3 ? give : undefined,
      );
    },
  ),
  5: lesson(
    "Kural tek yönde mi?",
    "Mavi taşların hepsi yuvarlak. Yuvarlakların hepsi mavi mi?",
    [0, 0],
    [1, 1],
    "Bir kural önce hangi taşlara bakacağını söyler. Mavileri seçiyorsan kırmızı bir taş, biçimi ne olursa olsun bu kuralı bozamaz. Tersini sınarken ise yuvarlakları seçersin. Bu kez bir tane kırmızı yuvarlak, ters yöndeki iddianın her zaman geçerli olmadığını göstermeye yeter.",
    "Kırmızı taşı yuvarlak yapıp baktığın grubu değiştir. Hangi tek örneğin hangi cümleyi çürüttüğünü kendi sözcüklerinle anlat.",
    ([red, inverse]) => {
      const test = !!(red && inverse);
      return scene(
        label(
          210,
          29,
          inverse ? "Her yuvarlak mavi mi?" : "Her mavi yuvarlak mı?",
        ) +
          many(3, (i) => {
            const x = 100 + i * 110,
              c = i === 2 ? clay : blue;
            return tap(
              i === 2 ? 0 : -1,
              (i === 2 && !red
                ? box(x - 31, 61, 62, 62, c, 1)
                : dot(x, 92, 33, c)) +
                label(x, 99, i === 2 ? "K" : "M", cream) +
                (i < 2 || test
                  ? line(x - 27, 143, x + 27, 143, i === 2 ? clay : pine, 6)
                  : ""),
            );
          }),
        (inverse ? "Yuvarlakları" : "Mavileri") +
          " çizgiyle işaretledik. " +
          (test
            ? "Kırmızı yuvarlak ters kurala uymuyor."
            : "Bu gruptakilerin hepsi kurala uyuyor."),
        [
          move(red ? "Kare yap" : "Kırmızıyı yuvarla", [1 - red, inverse]),
          move(inverse ? "Mavileri seç" : "Yuvarlakları seç", [
            red,
            1 - inverse,
          ]),
        ],
      );
    },
  ),
  6: lesson(
    "İpin ortak ölçüsü",
    "Uzun şeritten kısa olanın boyunu çıkar. İki şeridi de artıksız bölen en uzun parçayı bul.",
    [12, 8],
    [18, 18],
    "İki uzunluğu da tam bölen bir ölçü, aralarındaki farkı da tam böler. Yeni çiftin ortak ölçüsü de eski çiftin ölçüsüdür, çünkü çıkardığımız parçayı geri ekleyebiliriz. Her turda pozitif uzunlukların toplamı küçülür. Bu yüzden tamsayı uzunluklarda tarif sonsuza kadar süremez.",
    "18 ile 12’yi dene. Aynı kısa parçayı birer birer çıkarmakla kalanlı bölmeyi kullanmak arasında kaç tur fark var?",
    ([a, b]) => {
      const x = Math.max(1, a, b),
        y = Math.min(a, b),
        size = 310 / Math.max(12, x);
      const strip = (n: number, i: number) =>
        many(n, (j) =>
          box(26 + j * size, 25 + 69 * i, size - 2, 42, i ? clay : pine, 2),
        ) + label(365, 54 + 69 * i, n);
      const next = [Math.max(x - y, y), Math.min(x - y, y)];
      return scene(
        tap(y ? 0 : -1, strip(x, 0)) + strip(y, 1),
        !y
          ? "En uzun ortak parça " +
              x +
              " birim. Küçük şeritte hiç artan kalmadı."
          : x +
              " = " +
              Math.floor(x / y) +
              " × " +
              y +
              " + " +
              (x % y) +
              ". Kısa parça " +
              Math.floor(x / y) +
              " kez sığıyor.",
        [
          ...(y
            ? [move("Bir kez çıkar", next), move("Kalanı bul", [y, x % y])]
            : [move("12 ve 8", [12, 8])]),
          move("18 ve 12", [18, 12]),
        ],
        y ? next : undefined,
      );
    },
  ),
  7: lesson(
    "Çemberi sıkıştır",
    "Çemberi iki çokgenin arasına al. Kenar sayısını artırırken aradaki farkı izle.",
    [0],
    [4],
    "Bir yay boyunca yürümek iki uç arasındaki düz çizgiden daha uzundur. İç çokgenin çevresi bu yüzden alttan bir sınır verir. Dıştaki teğetlerden oluşan çokgen üstten sınırlar. İkisini de çapa bölerek çemberin boyutundan bağımsız bir oranı, π sayısını çevreleriz.",
    "Kenar sayısını iki katına çıkar. Alt sınırın ve üst sınırın hangi yönlere hareket ettiğini karşılaştır. Sayıların ekranda yuvarlandığını unutma.",
    ([q]) => {
      const n = 6 * 2 ** q,
        a = Math.PI / n,
        low = n * Math.sin(a),
        high = n * Math.tan(a);
      const poly = (r: number, off: number, c: string) =>
        svgPath(
          range(n).map((i) => circle(97, 84, r, i * 2 * a + off)),
          c,
          "none",
          true,
          2,
        );
      return scene(
        poly(64 / Math.cos(a), a, clay) +
          dot(97, 84, 64, "none", ink) +
          poly(64, 0, pine) +
          label(290, 48, n + " kenar") +
          label(290, 88, "Alt ≈ " + fmt(low, 5), pine) +
          label(290, 124, "Üst ≈ " + fmt(high, 5), clay),
        n +
          " kenarda π için alt sınır ≈ " +
          fmt(low, 5) +
          ", üst sınır ≈ " +
          fmt(high, 5) +
          ". Fark ≈ " +
          fmt(high - low, 6) +
          ".",
        [
          move(q === 4 ? "6 kenara dön" : "İkiye katla", [cycle(q, 4)]),
          q ? move("Yarıya indir", [q - 1]) : move("24 kenar", [2]),
        ],
        q < 4 ? [q + 1] : undefined,
      );
    },
  ),
  8: lesson(
    "İki sepetin fiyatı",
    "İki sırada da bulunan ürünleri karşılıklı çıkar. Önce elmanın, sonra armudun fiyatını bul.",
    [0, 0],
    [2, 1],
    "Aynı ürünün iki sepette de aynı fiyata satıldığını kabul ediyoruz. Eş tutarları çıkarınca geriye yalnız fazladan alınan ürünün fiyatı kalıyor. İkinci sıraya ilk sıranın aynısını yazsaydık yeni bilgi edinemezdik. Aynı toplama ulaşan birden çok fiyat çifti mümkün olurdu.",
    "Sepetlerden birini ötekinin kopyası yap. Bir elmanın üç, bir armudun iki pul olduğu çözüm tek mi? Aynı toplamı veren başka fiyatlar dene.",
    ([s, same]) => {
      const row = (y: number, k: number) =>
        many(
          k,
          (i) =>
            dot(63 + 66 * i, y, 20, clay) +
            label(63 + 66 * i, y + 6, s === 2 && !same ? "3" : "E", cream, 18),
        ) +
        dot(195, y, 20, pine) +
        label(195, y + 6, s === 2 && !same ? "2" : "A", cream, 18) +
        label(297, y + 7, "= " + (k === 2 ? 8 : 5) + " pul");
      const sub = s
        ? same
          ? "0 = 0"
          : s === 1
            ? "Elma = 8 − 5 = 3"
            : "Armut = 5 − 3 = 2"
        : "E · Elma      A · Armut";
      return scene(
        row(28, 2) +
          row(83, 1 + same) +
          line(33, 115, 380, 115) +
          label(210, 151, sub),
        same
          ? "İki sıra da 8 eder. Elma 2 ve armut 4 de olabilir."
          : s === 2
            ? "İlk sırada 3 + 3 + 2 = 8, ikincide 3 + 2 = 5."
            : s
              ? "Tek elma 3 pul. İkinci sıradaki 5 puldan çıkar."
              : "Sıralar arasında bir elma fark var.",
        [
          move(!s ? "Çıkar" : same || s === 2 ? "Geri koy" : "Yerine koy", [
            !s ? 1 : same || s === 2 ? 0 : 2,
            same,
          ]),
          move(same ? "Farklı sepetler" : "Aynı sepetler", [0, 1 - same]),
        ],
        !s || (!same && s === 1) ? [s + 1, same] : undefined,
      );
    },
  ),
  9: lesson(
    "Takvimde bir üst basamak",
    "19 güne bir ekle. Sonra 359. günde iki farklı sayacı yan yana düşün.",
    [19, 1],
    [499, 1],
    "Bir nokta bir, yatay bir çizgi beş gün sayıyor. Hiç değer taşımayan konuma içi boş bir işaret koyuyoruz. Bu sadeleştirilmiş gösterim, özgün Maya yazısının birebir kopyası değildir. Uzun Sayım takviminde yirmi günlük on sekiz grup bir üst konuma geçer. Saf yirmilikte yirmi grup gerekir.",
    "359’u kur, bir gün ekle ve sayma biçimini değiştir. Aynı gün sayısı neden başka basamaklarla yazılıyor? 399 için tekrarla.",
    ([n, cal]) => {
      const upper = cal ? 360 : 400;
      const glyph = (x: number, d: number) =>
        d === 0
          ? dot(x, 82, 15, "none", ink)
          : many(Math.floor(d / 5), (i) =>
              line(x - 34, 111 - i * 19, x + 34, 111 - i * 19, pine, 10),
            ) +
            many(d % 5, (i) =>
              dot(
                x + (i - ((d % 5) - 1) / 2) * 19,
                111 - Math.floor(d / 5) * 19,
                7,
                clay,
              ),
            );
      return scene(
        [upper, 20, 1]
          .map((weight, i) => {
            const d =
              Math.floor((i ? n % upper : n) / weight) % (i === 2 ? 20 : 100);
            return (
              label(74 + 136 * i, 25, weight + " gün") +
              glyph(74 + 136 * i, d) +
              label(74 + 136 * i, 157, d)
            );
          })
          .join(""),
        (cal ? "Uzun Sayım" : "Saf yirmilik") +
          " · " +
          n +
          " gün. Üst konum " +
          upper +
          " gün değerinde.",
        [
          move(n < 499 ? "Bir gün ekle" : "Sıfırla", [cycle(n, 499), cal]),
          move(cal ? "Saf yirmilik" : "Takvim", [n, 1 - cal]),
          move("359 gün", [359, cal]),
          move("399 gün", [399, cal]),
        ],
        n < 499 ? [n + 1, cal] : undefined,
      );
    },
  ),
  10: lesson(
    "Dönen noktanın yüksekliği",
    "Dönen kolu otuzar derece ilerlet. Kol uzadığında yüksekliğin yarıçapa oranı aynı kalır mı?",
    [0, 1],
    [12, 1],
    "Açı, kolun başlangıç yönünden ne kadar döndüğünü söyler. Noktanın merkeze göre yüksekliğini kolun uzunluğuna bölersek o açının sinüsünü buluruz. Kol uzayınca yükseklik de aynı oranda büyür. Bir tur sonra ilk konuma döndüğümüz için bu değişim her turda tekrar eder.",
    "Doksan dereceye geldiğinde yarıçapı yarıya indir. Sonra iki yüz yetmiş derecede dur. Eksi yükseklik noktanın nerede olduğunu nasıl anlatıyor?",
    ([i, big]) => {
      const a = (tau * i) / 12,
        r = 1 + big,
        v = round(Math.sin(a)),
        [x, y] = circle(84, 85, 32 * r, a),
        p = 203 + 16 * i;
      return scene(
        dot(84, 85, r * 32, "none", pale) +
          line(13, 85, 155, 85) +
          line(84, 85, x, y, pine, 4) +
          line(x, y, x, 85, clay, 3) +
          dot(x, y, 6, clay) +
          line(203, 85, 395, 85) +
          svgPath(
            range(121).map((j) => [
              203 + 1.6 * j,
              85 - 32 * r * Math.sin((j * tau) / 120),
            ]),
            pine,
          ) +
          dot(p, y, 6, clay) +
          label(300, 166, i * 30 + "° · sin ≈ " + fmt(v), ink, 17),
        "Yarıçap " + r + ", yükseklik " + fmt(v * r) + ". Oran " + fmt(v) + ".",
        [
          move("30° dön", [cycle(i, 12), big]),
          move(big ? "Yarıçap 1" : "Yarıçap 2", [i, 1 - big]),
        ],
        i < 12 ? [i + 1, big] : undefined,
      );
    },
  ),
  11: lesson(
    "Artı ile eksiyi eşleştir",
    "Bir borç pulu ile bir varlık pulunu birlikte kaldır. Toplam değişiyor mu?",
    [2, 5, 0],
    [8, 8, 1],
    "Her eksi pul bir birim borcu, her artı pul bir birim varlığı temsil eder. Birer tane eşleştirince net değer sıfır olur. Bu çifti kaldırmak toplamı değiştirmez. Yalnızca bir borcu silmek ise çıkarılan değeri negatif yaptığı için toplamı bir artırır.",
    "Sekiz borç puluna ulaşana kadar borç ekle. Çiftleri ayır ve geriye kalan işareti oku. Şimdi sıfıra bölmenin neden tek bir sonuç vermediğini incele.",
    ([m, p, divide]) => {
      const row = (n: number, y: number, c: string, s: string) =>
        many(
          n,
          (i) =>
            dot(59 + 43 * i, y, 18, c) + label(59 + 43 * i, y + 7, s, cream),
        );
      const next = [m - 1, p - 1, 0];
      return scene(
        row(m, 33, clay, "−") +
          row(p, 86, pine, "+") +
          label(
            210,
            146,
            divide
              ? "0 × ? = " + fmt(p - m)
              : p + " − " + m + " = " + fmt(p - m),
          ),
        divide
          ? p === m
            ? "Her sayı sıfırla çarpılınca sıfır olur. Tek bir bölüm yok."
            : "Hiçbir sayı sıfırla çarpıldığında " +
              fmt(p - m) +
              " vermez. Bölüm tanımsız."
          : "Eşleşen çift sayısı " +
              Math.min(p, m) +
              ". Net değer " +
              fmt(p - m) +
              ".",
        [
          ...(m && p ? [move("Bir çift kaldır", next)] : []),
          move(m === 8 ? "Bir borç sil" : "Borç ekle", [
            m === 8 ? 7 : m + 1,
            p,
            0,
          ]),
          move(p === 8 ? "Bir artı sil" : "Varlık ekle", [
            m,
            p === 8 ? 7 : p + 1,
            0,
          ]),
          move(divide ? "Toplama dön" : "Sıfıra böl", [m, p, 1 - divide]),
        ],
        m && p ? next : undefined,
      );
    },
  ),
  12: lesson(
    "İki torbanın sırrı",
    "Önce iki kefeden üçer taş al. Ardından kalan iki eş grubu paylaş.",
    [0, 0],
    [2, 2],
    "Denge, soldaki miktarın sağdaki miktara eşit olduğunu bildirir. İki tarafa aynı işlemi uyguladığımız için denge korunur. Torbaların aynı sayıda taş taşıdığını biliyoruz. Bu bilgi olmazsa iki torbanın toplam ağırlığını öğrenebiliriz ama tek torbanın değerini kesin olarak bilemeyiz.",
    "Yeni bir sağ kefe seç. Taşları ikiye paylaştır ve bulduğun miktarı başlangıç düzeninde torbaların yerine koyarak eşitliği denetle.",
    ([s, k]) => {
      const x = k + 4,
        bags = s === 2 ? 1 : 2,
        stones = s ? 0 : 3,
        total = x * bags + stones;
      const pan = (cx: number) =>
        line(cx, 28, cx - 73, 106) +
        line(cx, 28, cx + 73, 106) +
        line(cx - 78, 106, cx + 78, 106, clay, 5);
      return scene(
        line(100, 28, 320, 28, ink, 5) +
          line(210, 20, 210, 146, ink, 5) +
          dot(210, 28, 7, pine) +
          pan(100) +
          pan(320) +
          many(
            bags,
            (j) =>
              box(55 + j * 36, 64, 32, 38, pine, 10) +
              label(71 + j * 36, 90, "?", cream),
          ) +
          many(stones, (j) => dot(138, 96 - j * 14, 6, clay)) +
          many(total, (j) =>
            dot(
              269 + (j % 8) * 15 + (j > 7 ? 7 : 0),
              97 - 15 * Math.floor(j / 8),
              6,
              clay,
            ),
          ) +
          label(
            100,
            145,
            (bags === 2 ? "2 × x" : "x") + (stones ? " + 3" : ""),
          ) +
          label(320, 145, total),
        s === 2
          ? "Bir torba " + x + " taş. 2 × " + x + " + 3 = " + (2 * x + 3) + "."
          : s === 1
            ? "İki torba toplam " + total + " taş ediyor."
            : "İki özdeş torba ve üç taş, " + total + " taşla dengede.",
        [
          move(["Üçer taş al", "İkiye böl", "Geri koy"][s], [cycle(s, 2), k]),
          move("Yükü değiştir", [0, cycle(k, 2)]),
        ],
        s < 2 ? [s + 1, k] : undefined,
      );
    },
  ),
  13: lesson(
    "Kutunun yeri değeri belirler",
    "304’ün ortasındaki sıfırı kaldır. Sonra kumaş sayısını seçerek fiyatı hesapla.",
    [0, 0],
    [1, 5],
    "Onluk kutusunun boş olması yüzlük kutusunun da boş olduğu anlamına gelmez. Sayıyı sırayla yazarken boşluğu bir sıfırla belirtiriz. Rakamın konumu onun birlerle mi, onlarla mı sayıldığını gösterir. Alışverişte de sayının yanına birimi koyarız ki neyi saydığımız açık olsun.",
    "Kumaş deneyinde üç parça için on iki pul ödeniyor. Beş parça için yirmi pul gerektiğini hem tek tek hem çarpımla göster.",
    ([trim, k]) => {
      const n = trim ? 34 : 304;
      return scene(
        k
          ? many(
              k,
              (j) =>
                box(40 + j * 70, 23, 59, 81, pine) +
                many(3, (a) =>
                  line(
                    46 + j * 70,
                    43 + a * 18,
                    92 + j * 70,
                    43 + a * 18,
                    ochre,
                    5,
                  ),
                ),
            ) + label(210, 145, k + " × 4 = " + 4 * k + " pul")
          : many(
              3,
              (i) =>
                box(37 + i * 120, 10, 107, 122, pale) +
                label(
                  90 + i * 120,
                  43,
                  ["Yüzlük", "Onluk", "Birlik"][i],
                  ink,
                  17,
                ) +
                label(
                  90 + i * 120,
                  102,
                  trim && i === 0 ? "·" : Math.floor(n / 10 ** (2 - i)) % 10,
                  pine,
                  38,
                ),
            ) + label(210, 159, n),
        k
          ? "Bir parça 12 ÷ 3 = 4 pul. " + k + " parça " + 4 * k + " pul."
          : trim
            ? "Üç artık yüzler yerine onlar basamağında."
            : "Onluk yok. Sıfır, üç yüzlüğün yerini koruyor.",
        k
          ? [
              move(k === 5 ? "1 parça" : "Bir parça ekle", [
                trim,
                k === 5 ? 1 : k + 1,
              ]),
              move("Sayıya dön", [trim, 0]),
            ]
          : [
              move(trim ? "Sıfırı koy" : "Sıfırı sil", [1 - trim, 0]),
              move("Kumaş al", [trim, 3]),
            ],
        k && k < 5 ? [trim, k + 1] : undefined,
      );
    },
  ),
  14: lesson(
    "Çarpınca dönen ok",
    "Başlangıç oku sağa baksın. Her i çarpımında saat yönünün tersine çeyrek tur dön.",
    [0, 0],
    [3, 1],
    "Karmaşık bir sayıyı düzlemde iki bileşenle gösteririz. Yatay bileşen gerçel kısım, dikey bileşen sanal kısmın katsayısıdır. i ile çarpmak (x, y) noktasını (−y, x) konumuna taşır. İki dönüşte her iki bileşenin işareti tersine döner. Bu, eksi birle çarpmanın geometrik karşılığıdır.",
    "Oku uzat. Dört dönüş sonunda yönü ve uzunluğu karşılaştır. Tek adımda eksi birle çarpmanın iki çeyrek dönüşle aynı sonucu verdiğini göster.",
    ([q, k]) => {
      const r = k + 1,
        [x, y] = circle(110, 84, 32 * r, (q * tau) / 4),
        name = ["1", "i", "−1", "−i"][q]
          .replace("1", String(r))
          .replace("i", r === 1 ? "i" : "2i");
      return scene(
        grid(110, 84, 32, 2) +
          dot(110, 84, 32 * r, "none", pine) +
          arrow(110, 84, x, y, clay) +
          label(296, 75, name, pine, 38) +
          label(296, 115, "Açı " + q * 90 + "°"),
        "Okun gösterdiği sayı " + name + ". Uzunluk " + r + " birim.",
        [
          move("i ile çarp", [(q + 1) % 4, k]),
          move("−1 ile çarp", [(q + 2) % 4, k]),
          move(k ? "Kısalt" : "Uzat", [q, 1 - k]),
        ],
        [(q + 1) % 4, k],
      );
    },
  ),
  15: lesson(
    "Kuruş ve bit",
    "On ve yirmi kuruşu önce tamsayıyla topla. Aynı tutarları ikili kesre ayrı ayrı yuvarla.",
    [2, 0],
    [4, 1],
    "Kesir için b bit ayırınca bir lirayı 2 üzeri b eş parçaya böleriz. Onda bir tam olarak bu çizgilerden birine gelmez. Her tutarı ayrı ayrı en yakın çizgiye yuvarlamakla toplamı bir kez yuvarlamak farklı sonuç verebilir. Buradaki model sabit noktalı bir gösterimdir.",
    "Üç kesir biti seç. İki yuvarlama yolunu karşılaştır. Sonra bit sayısını artır. Tutarı kuruş cinsinden tamsayı tutarsan hangi hata ortadan kalkar?",
    ([k, once]) => {
      const bits = 2 + k,
        scale = 2 ** bits,
        r = (n: number) => Math.round(n * scale) / scale,
        shown = once ? r(0.3) : r(0.1) + r(0.2);
      return scene(
        label(210, 29, "10 + 20 = 30 kuruş") +
          many(scale / 2 + 1, (i) =>
            line(
              29 + (720 * i) / scale,
              76,
              29 + (720 * i) / scale,
              104,
              pale,
              2,
            ),
          ) +
          line(29, 90, 389, 90) +
          dot(245, 90, 9, clay) +
          line(29 + shown * 720, 64, 29 + shown * 720, 117, pine, 5) +
          label(210, 148, bits + " bit · " + fmt(shown, 6) + " TL", pine),
        (once ? "Toplamı yuvarla" : fmt(r(0.1), 6) + " + " + fmt(r(0.2), 6)) +
          " → " +
          fmt(shown, 6) +
          " TL. Nokta gerçek tutar, çizgi saklanan tutar.",
        [
          move("Bit sayısını değiştir", [cycle(k, 4), once]),
          move(once ? "Ayrı yuvarla" : "Bir kez yuvarla", [k, 1 - once]),
        ],
        k < 4 ? [k + 1, once] : undefined,
      );
    },
  ),
  16: lesson(
    "Katlama tablosu",
    "İki sayının satır numaralarını topla. Sonuç hangi kuvveti seçti?",
    [2, 3],
    [4, 4],
    "Her adım sayıyı ikiyle çarpar. Dördü elde etmek iki, sekizi elde etmek üç adım sürer. Dörtle sekizi çarpmak bu adımları arka arkaya yapmakla aynıdır. Bir sayıdan onun kaç katlama gerektirdiğine geri gittiğimizde iki tabanında logaritma buluruz.",
    "Satırlardan birini sıfıra getir. Çarpım neden değişmeden öteki sayıyı veriyor? Otuz iki için aynı toplamı veren farklı adım çiftleri bul.",
    ([a, b]) => {
      const pow = a + b;
      return scene(
        many(
          9,
          (i) =>
            box(9 + i * 45, 16, 42, 80, i === pow ? pine : pale) +
            label(30 + i * 45, 44, i, i === pow ? cream : ink, 17) +
            label(30 + i * 45, 79, 2 ** i, i === pow ? cream : ink, 17),
        ) +
          label(210, 143, 2 ** a + " × " + 2 ** b + " = " + 2 ** pow, pine, 26),
        "Üst sıra adım, alt sıra değer. " +
          a +
          " + " +
          b +
          " = " +
          pow +
          " adımda " +
          2 ** pow +
          " elde edilir.",
        [
          move("İlk üs " + cycle(a, 4), [cycle(a, 4), b]),
          move("İkinci üs " + cycle(b, 4), [a, cycle(b, 4)]),
        ],
      );
    },
  ),
  17: lesson(
    "Girdi ve çıktı",
    "Girdi arttıkça noktaları işaretle. Aynı girdiden iki sonuç çıkarsa ne değişir?",
    [0, 0],
    [4, 1],
    "Bir fonksiyon tanımladığımız her girdiye tek bir çıktı verir. Farklı girdilerin aynı çıktıyı vermesine izin vardır. Grafiği okurken bir dikey çizgiyle tek bir girdiyi seçebilirsin. Çizgi iki ayrı yükseklikte noktaya değiyorsa o girdinin iki olası sonucu vardır.",
    "Önce 0, 1 ve 2 için çıktıları bul. İkinci kuralı ekleyip aynı dikey çizgiye denk gelen noktaları göster. Yeniden tek kurala dön.",
    ([x, two]) => {
      const xx = 35 + 77 * x;
      return scene(
        line(35, 10, 35, 144) +
          line(35, 144, 383, 144) +
          line(xx, 13, xx, 144, ochre, 4) +
          many(5, (i) => label(35 + 77 * i, 165, i, ink, 16)) +
          many(
            x + 1,
            (i) =>
              dot(35 + 77 * i, 144 - (2 * i + 1) * 13, 6, pine) +
              (two ? dot(35 + 77 * i, 144 - i * 13, 6, clay) : ""),
          ) +
          label(165, 27, two ? "2x + 1 ve x" : "y = 2x + 1"),
        x +
          " için çıktı " +
          (2 * x + 1) +
          (two
            ? " ve " + x + ". Bu ilişki bir fonksiyon değil."
            : ". Bir adım sağa, iki birim yukarı."),
        [
          move(x === 4 ? "Başa dön" : "Bir artır", [cycle(x, 4), two]),
          move(two ? "Tek kural" : "İkinci kural", [x, 1 - two]),
        ],
        x < 4 ? [x + 1, two] : undefined,
      );
    },
  ),
  18: lesson(
    "Çarkta bekleyen değer",
    "99’a bir eklerken gözünü üst basamağa giden eldenin üzerinde tut.",
    [0, 0],
    [3, 2],
    "Bir çark dokuzdan sıfıra geçince komşu çarka bir adım gönderir. Bu adım onluk çarkında on, yüzlük çarkında yüz değerindedir. Her an göstergenin değeri ile henüz işlenmemiş eldenin toplamı ilk hedefe eşittir. Bu korunan kural, işlemi ortasında da denetlememizi sağlar.",
    "98 ile başla, sonra 199’u dene. Kaç çarkın değiştiğini karşılaştır. Bekleyen eldeyi kaydetmezsen hangi ara durumu yanlış okursun?",
    ([s, k]) => {
      const start = [99, 98, 199][k],
        end = k === 1 ? 1 : 3,
        step = Math.min(s, end);
      let visible = start,
        carry = 1;
      for (let j = 0; j < step; j++) {
        visible += carry;
        carry = visible % 10 ** (j + 1) === 0 ? 10 ** (j + 1) : 0;
        visible -= carry;
      }
      return scene(
        many(
          3,
          (i) =>
            dot(110 + 100 * i, 61, 41, carry === 10 ** (2 - i) ? clay : pine) +
            label(
              110 + 100 * i,
              74,
              Math.floor(visible / 10 ** (2 - i)) % 10,
              cream,
              32,
            ),
        ) +
          label(210, 147, visible + " + " + carry + " = " + (visible + carry)),
        start +
          " + 1 · Gösterge " +
          visible +
          ", bekleyen " +
          carry +
          ". " +
          (carry ? "Çarkı çevir." : "Bütün elde işlendi."),
        [
          move(carry ? "Çarkı çevir" : "Başa dön", [carry ? step + 1 : 0, k]),
          move([98, 199, 99][k] + " ile başla", [0, cycle(k, 2)]),
        ],
        carry ? [step + 1, k] : undefined,
      );
    },
  ),
  19: lesson(
    "Şansı dallara ayır",
    "İki para atışında en az bir yazı gelen yolları say. İki zarın toplamı için de aynı fikri kullan.",
    [0, 0],
    [1, 1],
    "Birinci ve ikinci atışı sırayla yazınca yazı sonra tura ile tura sonra yazının ayrı yollar olduğunu görürüz. Adil ve bağımsız atışlar her sıraya eşit şans verir. İki zarda otuz altı sıralı çift oluşur. Aynı toplama ulaşan çiftlerin sayısı farklı olabilir.",
    "Yedinin yerine sekiz seç. Altı ile birin yanına hangi çift artık sığmıyor? İki atışın da yazı olması ile en az bir yazı gelmesini karşılaştır.",
    ([dice, alt]) => {
      const target = 7 + alt;
      const win = (i: number) =>
        dice
          ? Math.floor(i / 6) + (i % 6) + 2 === target
          : alt
            ? i === 0
            : i !== 3;
      const won = range(dice ? 36 : 4).filter(win).length;
      const art = dice
        ? many(36, (i) => {
            const x = 168 + (i % 6) * 25,
              y = 11 + Math.floor(i / 6) * 25;
            return (
              box(x, y, 23, 23, win(i) ? pine : pale, 3) +
              label(
                x + 11,
                y + 17,
                Math.floor(i / 6) + (i % 6) + 2,
                win(i) ? cream : ink,
                14,
              )
            );
          })
        : many(
            2,
            (j) =>
              line(58, 85, 167, 44 + 82 * j, pale, 4) +
              dot(167, 44 + 82 * j, 18, pine) +
              label(167, 51 + 82 * j, j ? "T" : "Y", cream),
          ) +
          dot(58, 85, 10, ink) +
          many(
            4,
            (i) =>
              line(
                190,
                44 + 82 * Math.floor(i / 2),
                282,
                24 + 41 * i,
                win(i) ? pine : pale,
                3,
              ) +
              box(282, 8 + 41 * i, 86, 32, win(i) ? pine : pale) +
              label(
                325,
                31 + i * 41,
                ["YY", "YT", "TY", "TT"][i],
                win(i) ? cream : ink,
              ),
          );
      return scene(
        art + (dice ? label(89, 93, won + " / 36", pine, 26) : ""),
        (dice ? "Toplam " + target : alt ? "İki yazı" : "En az bir yazı") +
          " için " +
          won +
          " uygun yol var. Olasılık " +
          won +
          "/" +
          (dice ? 36 : 4) +
          ".",
        [
          move(dice ? "İki para" : "İki zar", [1 - dice, 0]),
          move(
            dice
              ? alt
                ? "Toplam 7"
                : "Toplam 8"
              : alt
                ? "En az bir yazı"
                : "İki yazı",
            [dice, 1 - alt],
          ),
        ],
      );
    },
  ),
  20: lesson(
    "Yolun iki okuması",
    "Hız grafiğinin altını dikdörtgenlerle doldur. Konuma geçip iki nokta arasındaki eğimi incele.",
    [0, 0],
    [4, 1],
    "Her küçük aralıkta hızı başlangıçtaki değerde sabit varsayıyoruz. Gerçekte hız artıyor. Bu yüzden dikdörtgenlerin toplamı üçgenin alanından küçük çıkar. Ters yönde, yolun değişimini geçen süreye bölersek ortalama hız elde ederiz. Süreyi küçülterek aynı andaki hıza yaklaşırız.",
    "Dilimleri dört ve sekiz yap. Yol hatası yarıya inerken iş sayısı ne oluyor? Konum grafiğinde birinci saniyenin hemen ardından ölçtüğün eğimi ikiyle karşılaştır.",
    ([q, pos]) => {
      const n = 2 ** (q + 1),
        h = 1 / n,
        plot = (x: number) => 145 - (120 * x * x) / 4;
      let art = line(28, 145, 268, 145) + line(28, 22, 28, 145);
      let note: string;
      if (pos) {
        const x = 148 + 120 * h,
          y = plot(1 + h),
          slope = ((1 + h) ** 2 - 1) / h;
        art +=
          svgPath(
            range(51).map((j) => [28 + j * 4.8, plot(j / 25)]),
            pine,
          ) +
          line(100, plot(1) + 12 * slope, 252, plot(1) - 26 * slope, clay, 3) +
          dot(148, plot(1), 5, ink) +
          dot(x, y, 5, clay) +
          label(338, 68, "Eğim") +
          label(338, 105, fmt(slope, 5), pine);
        note =
          "Yol t². 1 ile " +
          fmt(1 + h, 5) +
          " saniye arasındaki ortalama hız " +
          fmt(slope, 5) +
          ".";
      } else {
        const area = range(n).reduce((sum, i) => sum + 2 * i * h * h, 0);
        art +=
          many(n, (i) =>
            box(
              28 + i * 240 * h,
              145 - 120 * i * h,
              240 * h - 1,
              120 * i * h,
              pine,
              0,
            ),
          ) +
          line(28, 145, 268, 25, clay, 3) +
          label(334, 62, "Alan") +
          label(334, 99, fmt(area, 5), pine);
        note =
          "Hız 2t. " +
          n +
          " dilimin toplamı " +
          fmt(area, 5) +
          ". Üçgenin tam alanı 1, eksik kalan " +
          fmt(1 - area, 5) +
          ".";
      }
      return scene(
        art + label(148, 166, "Zaman", ink, 16),
        note,
        [
          move(q === 4 ? "2 dilime dön" : "Aralığı yarıla", [cycle(q, 4), pos]),
          move(pos ? "Hız grafiği" : "Konum grafiği", [q, 1 - pos]),
        ],
        q < 4 ? [q + 1, pos] : undefined,
      );
    },
  ),
  21: lesson(
    "Dört kutunun dili",
    "Her kutunun değerini bir kez kullan. 13’ü oku, sonra bir tane ekle.",
    [13, 0],
    [15, 1],
    "En sağdaki konum bir, yanındaki iki, sonrakiler dört ve sekiz değerindedir. Her kutuya bir demet sığar. İki dolu birim kutusunu tek bir ikilik demetle değiştirdiğimizde taşıma yapmış oluruz. Dört kutu tam doluysa yeni bir demet için beşinci kutu gerekir.",
    "Yalnız bir kutuyu açıp kapat. Sayı ne kadar değişti? On beşte bir eklemeyi dene. Kaybolan birimlerin toplamı kaç eder?",
    ([n, carry]) => {
      const ws = [8, 4, 2, 1];
      return scene(
        ws
          .map((w, j) => {
            const c = !!(n & w),
              x = 23 + j * 96;
            return tap(
              j + 1,
              box(x, 12, 85, 111, c ? pine : pale) +
                label(x + 42, 44, w, c ? cream : ink) +
                many(w, (i) =>
                  dot(
                    x + 20 + (i % 4) * 15,
                    70 + 20 * Math.floor(i / 4),
                    6,
                    c ? ochre : cream,
                  ),
                ) +
                label(x + 42, 155, c ? 1 : 0),
            );
          })
          .join(""),
        "Gösterge " +
          n.toString(2).padStart(4, "0") +
          " = " +
          n +
          ". " +
          (carry
            ? "Taşma! 16 birim, elde 1."
            : n === 15
              ? "Bir ekleyince 16 için beşinci bit gerekir."
              : "Açık kutuların değerleri toplanır."),
        [
          move(n === 15 ? "1 ekle · taşma" : "1 ekle", [
            (n + 1) % 16,
            Number(n === 15),
          ]),
          ...ws.map((w) => move(String(w), [n ^ w, 0], !!(n & w))),
        ],
        !carry ? [(n + 1) % 16, Number(n === 15)] : undefined,
      );
    },
  ),
  22: lesson(
    "Yedi köprüyü yürümek",
    "A’dan başla. Geçtiğin köprüyü tekrar kullanmadan kıyılar arasında dolaş.",
    [0, 0],
    [3, 127],
    "Her kıyıya bir giriş ve bir çıkış için iki ayrı köprü gerekir. Tek sayıda köprüsü olan bir kıyı ancak başta veya sonda bu eşleşmeyi bozabilir. Yürüyüşün iki ucu vardır. Burada ise dört kıyının da köprü sayısı tek olduğu için hangi sırayı seçersen seç bir köprü açıkta kalır.",
    "İlk denemende kaç köprü geçtin? Yürüyüşü sıfırla ve başka bir kıyıdan başla. Çizimde uzunlukları değiştirmenin neden sonucu etkilemediğini anlat.",
    ([at, mask]) => {
      const names = "ABCD",
        pts = [
          [62, 85],
          [219, 26],
          [219, 144],
          [357, 85],
        ];
      const edges = [
        [0, 1, -18],
        [0, 1, 18],
        [0, 2, 18],
        [0, 2, -18],
        [0, 3, 0],
        [1, 3, 0],
        [2, 3, 0],
      ];
      const choices: Move[] = [];
      const art =
        edges
          .map(([a, b, l], i) => {
            const [x, y] = pts[a],
              [u, v] = pts[b],
              visited = !!(mask & (1 << i));
            if (!visited && (at === a || at === b)) {
              const dest = at === a ? b : a;
              if (!choices.some((c) => c.next[0] === dest))
                choices.push(
                  move(names[dest] + " kıyısı", [dest, mask | (1 << i)]),
                );
            }
            return (
              '<path d="M' +
              x +
              " " +
              y +
              " Q" +
              (x + u) / 2 +
              " " +
              ((y + v) / 2 + l * 2) +
              " " +
              u +
              " " +
              v +
              '" fill="none" stroke="' +
              (visited ? clay : pine) +
              '" stroke-width="5" ' +
              (visited ? 'stroke-dasharray="5 6"' : "") +
              "/>"
            );
          })
          .join("") +
        pts
          .map(([x, y], j) =>
            tap(
              choices.findIndex((m) => m.next[0] === j),
              dot(x, y, 22, at === j ? clay : ink) +
                label(x, y + 7, names[j], cream),
            ),
          )
          .join("");
      const used = edges.filter((_, i) => mask & (1 << i)).length;
      return scene(
        art,
        names[at] +
          " kıyısındasın. " +
          used +
          "/7 köprü geçildi. " +
          (choices.length
            ? "Kesik çizgiler daha önce geçtiğin yollar."
            : "Bu kıyıda yeni köprü kalmadı."),
        [
          ...choices,
          move(mask ? "Yeniden başla" : "Başlangıcı değiştir", [
            (at + 1) % 4,
            0,
          ]),
          ...(mask && !choices.length
            ? [move(names[at] + " kıyısından başla", [at, 0])]
            : []),
        ],
        choices[0]?.next,
      );
    },
  ),
  23: lesson(
    "Uyarı gerçekten ne söylüyor?",
    "Geciken paketleri üst sırada izle. İki sorunun baktığı grupları değiştir.",
    [8, 9, 0],
    [10, 20, 1],
    "Bir uyarının işe yarayıp yaramadığını görmek için önce hangi grubu saydığımızı belirleriz. Geciken paketler arasındaki uyarılar kaç gecikmeyi yakaladığımızı gösterir. Uyarı verilenler içindeki gecikmeler ise bir uyarı aldığımızda gerçekte ne kadar endişelenmemiz gerektiğini anlatır.",
    "Yakalanan gecikme sayısını değiştirmeden yanlış uyarıları artır. Hangi oran sabit kaldı? Hiç uyarı verilmediğinde o grupta bir oran hesaplanabilir mi?",
    ([yes, no, condition]) => {
      const den = condition ? 10 : yes + no;
      const art =
        many(100, (i) => {
          const late = i < 10,
            on = late ? i < yes : i - 10 < no,
            x = 21 + (i % 10) * 15,
            y = 16 + Math.floor(i / 10) * 15;
          return (
            dot(x, y, 6, late ? clay : pale) + (on ? dot(x, y, 3, ink) : "")
          );
        }) +
        label(289, 50, "Geciken 10") +
        label(289, 84, "Uyarı " + (yes + no)) +
        label(289, 133, den ? yes + " / " + den : "Tanımsız", pine, 30);
      return scene(
        art,
        "Nokta uyarı demek. " +
          (condition ? "Gecikenlerde uyarı" : "Uyarılarda gecikme") +
          " oranı " +
          (den
            ? yes + "/" + den + " ≈ %" + fmt((100 * yes) / den, 1)
            : "tanımsız") +
          ".",
        [
          move("Grubu değiştir", [yes, no, 1 - condition]),
          move("Yanlış uyarı +1", [yes, cycle(no, 20), condition]),
          move("Yakalanan +1", [cycle(yes, 10), no, condition]),
        ],
      );
    },
  ),
  24: lesson(
    "Kuyruğun başına dön",
    "Sayacı artır. Yuva numarası son koltuktan sonra başa dönsün.",
    [0, 0],
    [20, 2],
    "Sayacı yuva sayısına böldüğümüzde bölüm kaç tam tur yaptığımızı, kalan ise konumumuzu verir. Aralarında bir tam tur olan iki kayıt aynı yuvayı ister. Yuva numarasına bakmak hangi kaydın daha yeni olduğunu söylemez. Bu yüzden sıra sayısını ayrıca tutarız.",
    "Üç yuvada önce 8’i seç ve sonra 11’i seç. Sıra numaraları aynı yuvada mı? Yuva sayısını dörde çıkardığında kalanları yeniden karşılaştır.",
    ([n, k]) => {
      const m = k + 3,
        r = n % m,
        t = Math.floor(n / m);
      return scene(
        dot(103, 85, 61, "none", pale) +
          many(m, (i) => {
            const [x, y] = circle(103, 85, 61, Math.PI / 2 - (i * tau) / m);
            return (
              dot(x, y, 20, i === r ? clay : pine) + label(x, y + 7, i, cream)
            );
          }) +
          label(289, 58, n + " = " + t + " × " + m + " + " + r) +
          label(289, 104, "Yuva " + r, pine, 26),
        "Sayaç " +
          n +
          ", tam tur " +
          t +
          ", kalan " +
          r +
          ". " +
          m +
          " adım sonra yine bu yuvadayız.",
        [
          move(n === 20 ? "Sıfırla" : "İlerle", [cycle(n, 20), k]),
          move(n === 8 ? "11’i seç" : "8’i seç", [n === 8 ? 11 : 8, k]),
          move("Yuva sayısı", [n, cycle(k, 2)]),
        ],
        n < 20 ? [n + 1, k] : undefined,
      );
    },
  ),
  25: lesson(
    "Bir satırdan üç desen",
    "Kartın aynı satırını üç kere işle. Sonra tek bir deliği değiştir.",
    [0, 0, 0],
    [3, 1, 1],
    "Her delik bir ipliğin üstte görünmesini belirler. Karttaki tek bir tarifi tekrar edersek değişiklik ona bağlı bütün satırlara yansır. Satırları ayrı ayrı yazarsak yalnızca değiştirdiğimiz kopya farklı görünür. Burada dokumayı yeniden hesaplıyoruz. Bitmiş kumaş kendi kendine değişmez.",
    "Üç sırayı elle oluştur. Sadece ortadaki satırın deliğini değiştir. Tekrar kuralına geçtiğinde aynı değişiklik neden üç kez görünür?",
    ([n, alter, repeat]) => {
      const count = repeat ? 3 : n;
      const art = many(18, (k) => {
        const i = Math.floor(k / 6),
          j = k % 6,
          x = 63 + j * 50,
          y = 15 + i * 48,
          hole = !!(
            [1, 2, 5].includes(j) !==
            (j === 3 && !!alter && (i === 1 || !!repeat))
          );
        return tap(
          j === 3 ? 2 : -1,
          box(x, y, 45, 43, i < count ? (hole ? pine : ochre) : pale) +
            (i < count
              ? hole
                ? dot(x + 22, y + 21, 7, cream)
                : line(x + 4, y + 21, x + 41, y + 21, clay, 4)
              : ""),
        );
      });
      return scene(
        art,
        (repeat ? "Tek tariften üç satır." : count + " ayrı satır.") +
          " " +
          (alter
            ? "Dördüncü delik " +
              (repeat ? "her sırada." : "yalnız ortadaki satırda işlenecek.")
            : "Örnek kart kullanılıyor."),
        [
          move(repeat || n === 3 ? "Elle başla" : "Bir satır işle", [
            repeat ? 0 : cycle(n, 3),
            alter,
            0,
          ]),
          move(
            repeat ? "Tekrarı çöz" : "Üç kez tekrarla",
            [3, alter, 1 - repeat],
            !!repeat,
          ),
          move("Deliği değiştir", [Math.max(n, 2), 1 - alter, repeat]),
        ],
        !repeat && n < 3 ? [n + 1, alter, 0] : undefined,
      );
    },
  ),
  26: lesson(
    "Ölçümlerin ortası",
    "Tahmini değiştir. Ölçüm ile tahmin arasındaki her farkın karesini topla.",
    [3, 0],
    [9, 1],
    "Aynı uzunluğu birkaç kez ölçtüğümüzde küçük hatalar ortaya çıkar. İşaretli farklar birbirini götürebilir. Karelerini alırsak hepsi toplama eklenir ve büyük farkların etkisi artar. Kareler toplamını en küçük yapan sabit tahmin aritmetik ortalamadır. Ortanca ise sıralı verilerin ortasına bakar.",
    "Tahmin 3 iken toplamla 2 iken toplamı karşılaştır. Listeye 9 girince ortalamanın ve ortancanın nasıl değiştiğini hesapla. Hangisi daha az oynadı?",
    ([n, out]) => {
      const values = out ? [2, 3, 4, 9] : [2, 3, 4],
        mean = values.reduce((s, x) => s + x, 0) / values.length,
        med = out ? 3.5 : 3;
      const error = values.reduce((s, x) => s + (x - n) ** 2, 0);
      return scene(
        many(values.length, (i) => {
          const v = values[i],
            y = 20 + 31 * i;
          return (
            line(48 + n * 32, y, 48 + v * 32, y, clay, 4) +
            dot(48 + v * 32, y, 10, pine) +
            label(390, y + 6, (v - n) ** 2, ink, 17)
          );
        }) +
          line(48 + n * 32, 7, 48 + n * 32, 133, ink) +
          label(210, 160, "Tahmin " + n + " · Kareler toplamı " + error),
        "Ölçüler " +
          values.join(" / ") +
          ". Ortalama " +
          fmt(mean) +
          ", ortanca " +
          fmt(med) +
          ". Kareler toplamı " +
          error +
          ".",
        [
          move("Tahmin −1", [n ? n - 1 : 9, out]),
          move("Tahmin +1", [cycle(n, 9), out]),
          move(out ? "9’u çıkar" : "9’u ekle", [n, 1 - out]),
        ],
      );
    },
  ),
  27: lesson(
    "Karekökü iki sınırla ara",
    "Orta noktayı seç ve karesini ikiyle kıyasla. Kökü içeren yarıyı sakla.",
    [0, 0],
    [10, 1],
    "Birden ikiye doğru giderken pozitif sayıların kareleri büyür. Orta noktanın karesi ikiden küçükse aranan sayı onun sağında kalır. Her turda aralığın yarısını atabiliriz. Sınırlı basamakla hesap yaparken yuvarlanan orta nokta uçlardan biriyle aynı olabilir. O zaman aynı işlemi tekrarlamak boşuna olur.",
    "Dört adımda aralığı 1/16 genişliğe getir. Sonra tek ondalık basamakla dene. Daha fazla adım atamamanın nedeni kökü tam bulmuş olman mı?",
    ([s, coarse]) => {
      let lo = 1,
        hi = 2;
      const mid = () =>
        coarse ? Math.round((lo + hi) * 5) / 10 : (lo + hi) / 2;
      for (let i = 0; i < s; i++) {
        const m = mid();
        if (m === lo || m === hi) break;
        if (m * m < 2) lo = m;
        else hi = m;
      }
      const m = mid(),
        stuck = m === lo || m === hi,
        x = 50 + (320 * (m - lo)) / (hi - lo);
      return scene(
        line(50, 95, 370, 95, pine, 5) +
          dot(50, 95, 7, ink) +
          dot(370, 95, 7, ink) +
          dot(x, 95, 8, clay) +
          label(70, 131, fmt(lo, 6), ink, 16) +
          label(350, 131, fmt(hi, 6), ink, 16) +
          label(210, 42, fmt(m, 7) + "² ≈ " + fmt(m * m, 6), clay),
        "Genişlik " +
          fmt(hi - lo, 10) +
          ". " +
          (stuck
            ? "Yuvarlama aynı ucu verdi, işlem durdu."
            : s === 10
              ? "On adımlık örnek tamamlandı."
              : m * m < 2
                ? "Sağ yarıyı al."
                : "Sol yarıyı al."),
        [
          move(stuck || s === 10 ? "Baştan ara" : "Yarıya indir", [
            stuck ? 0 : cycle(s, 10),
            coarse,
          ]),
          move(coarse ? "Hassas hesap" : "Bir ondalık", [0, 1 - coarse]),
        ],
        !stuck && s < 10 ? [s + 1, coarse] : undefined,
      );
    },
  ),
  28: lesson(
    "Dalgayı örnekle",
    "Ana dalgaya iki kat hızlı bir dalga ekle. Noktaları seyrekleştirip iki çizimi karşılaştır.",
    [0, 0],
    [1, 3],
    "Sürekli bir değişimi aralıklı ölçerek sayılara dönüştürürüz. Ölçümler arasında ne olduğunu doğrudan görmeyiz. Eklediğimiz ikinci sinüs bazı noktalarda tam sıfırdır. Yalnızca o noktalarda ölçüm yaparsak iki ayrı dalga aynı sayı dizisini bırakır. Hızlı değişimleri yakalamak için yeterince sık örnek gerekir.",
    "Bir turu dört eşit aralığa böl. İkinci dalgayı açıp kapat. Çizgi değişirken noktalar sabit mi? Ardından sekiz aralığa dönüp farkın nerede göründüğünü anlat.",
    ([extra, k]) => {
      const n = 32 / 2 ** k;
      const wave = (u: number) =>
        85 - 45 * Math.sin(tau * u) - extra * 23 * Math.sin(tau * u * 2);
      return scene(
        line(21, 85, 399, 85, pale) +
          svgPath(
            range(121).map((i) => [21 + (378 * i) / 120, wave(i / 120)]),
            pine,
          ) +
          many(n + 1, (i) => dot(21 + (i * 378) / n, wave(i / n), 5, clay)),
        n +
          " aralık. " +
          (n === 4
            ? "Ek sinüs örnek anlarında sıfır."
            : extra
              ? "İki dalganın toplamını ölçüyoruz."
              : "Tek sinüsü ölçüyoruz."),
        [
          move(extra ? "İkinciyi çıkar" : "İkinciyi ekle", [1 - extra, k]),
          move(k === 3 ? "Sıklaştır" : "Seyrekleştir", [extra, cycle(k, 3)]),
        ],
        k < 3 ? [extra, k + 1] : undefined,
      );
    },
  ),

  29: lesson(
    "Dirençten geçen akım",
    "Sanal devrede gerilimi sabit tutup direnci değiştir. Ampermetredeki akımı oku.",
    [1, 0],
    [3, 2],
    "Bir iletkendeki elektrik yükünün akış hızını akım olarak ölçeriz. Uçlar arasındaki gerilim arttıkça ideal bir dirençten geçen akım artar. Aynı gerilimde daha büyük bir direnç daha az akım geçirir. Volt değerini kiloohm değerine bölünce sonuç miliamper cinsinden çıkar.",
    "Altı voltta direnci iki katına çıkar. Akımı yeniden iki miliampere getirmek için gerilimi kaç volt yapmalısın? Gücü de karşılaştır.",
    ([i, j]) => {
      const v = 3 * (i + 1),
        r = 3 * 2 ** j,
        a = v / r;
      const wire =
        svgPath(
          [
            [63, 70],
            [63, 30],
            [190, 30],
          ],
          ink,
        ) +
        tap(
          0,
          svgPath(
            [
              [190, 30],
              [198, 15],
              [214, 45],
              [230, 15],
              [246, 45],
              [262, 15],
              [270, 30],
            ],
            ink,
          ) + label(229, 80, r + " kΩ", pine),
        ) +
        svgPath(
          [
            [270, 30],
            [356, 30],
            [356, 139],
            [63, 139],
            [63, 100],
          ],
          ink,
        );
      return scene(
        wire +
          tap(
            1,
            line(39, 70, 87, 70, ink, 5) +
              line(50, 100, 76, 100, ink, 5) +
              label(24, 76, "+") +
              label(24, 107, "−") +
              label(119, 92, v + " V"),
          ) +
          dot(356, 85, 27, cream, ink) +
          label(356, 91, "mA", ink, 16) +
          arrow(131, 30, 163, 30, clay) +
          label(209, 123, fmt(a) + " mA", clay, 25),
        "Akım " +
          v +
          " V ÷ " +
          r +
          " kΩ = " +
          fmt(a) +
          " mA. Güç " +
          fmt(v * a) +
          " mW.",
        [
          move("Direnç " + (j === 2 ? "3 kΩ" : "× 2"), [i, cycle(j, 2)]),
          move("Gerilim " + (i === 3 ? "3 V" : "+3 V"), [cycle(i, 3), j]),
        ],
      );
    },
  ),
  30: lesson(
    "Sepetleri tek tek topla",
    "Sıradaki sepetin taşlarını toplama ekle. Boş listede koşulun ne zaman sınandığına bak.",
    [0, 0, 0],
    [3, 1, 1],
    "Makine her turda sıradaki sepeti okur, toplamı günceller ve bir sonraki sepete geçer. Toplam önce sıfırdır. Sepet kalıp kalmadığını okumadan önce kontrol edersek boş listede hiç işlem yapmayız. Kontrolü sona bırakırsak boş listede ilk okumada sorun çıkar.",
    "Her adımdan önce yeni toplamı tahmin et. Listeyi boşalt ve iki denetim sırasını karşılaştır. İlk okuma girişiminin nerede durması gerekir?",
    ([count, empty, post]) => {
      const n = empty ? 0 : 3,
        s = Math.min(n, count),
        total = (s * (s + 1)) / 2,
        fail = empty && post && count > 0,
        end = fail || (!empty && s === 3) || (empty && !post);
      const next = [end ? 0 : count + 1, empty, post];
      const art =
        many(n, (i) => {
          const x = 34 + i * 84;
          return tap(
            i === s ? 0 : -1,
            box(x, 26, 77, 78, i === s ? ochre : pale) +
              many(i + 1, (j) =>
                dot(x + 17 + 21 * j, 63, 9, i < s ? cream : pine),
              ) +
              label(x + 39, 133, i + 1),
          );
        }) +
        (empty ? label(151, 80, "Liste boş", clay) : "") +
        label(340, 55, "Toplam") +
        label(340, 112, total, pine, 43);
      return scene(
        art,
        (post ? "Sonda" : "Başta") +
          " denetim. " +
          (fail
            ? "Hata! İlk sepet yok."
            : end
              ? "Dur. Toplam " + total + "."
              : empty
                ? "İlk sepeti okumayı dene."
                : total + " + " + (s + 1) + " işlemi sırada."),
        [
          move(end ? "Başa dön" : "Sepeti oku", next),
          move(empty ? "Listeyi doldur" : "Listeyi boşalt", [
            0,
            1 - empty,
            post,
          ]),
          move(post ? "Başta denetle" : "Sonda denetle", [0, empty, 1 - post]),
        ],
        end ? undefined : next,
      );
    },
  ),
  31: lesson(
    "İki yön bir ok",
    "Yatay ve dikey adımları değiştir. Diğer okun seçilen vektöre dik olup olmadığını dene.",
    [5, 4, 0],
    [6, 6, 1],
    "Bir ok başlangıçtan bitişe olan yer değiştirmeyi gösterir. İlk sayı yatay, ikinci sayı dikey adımdır. Yalnız doğu ve batı adımlarının dikey toplamı hep sıfır kalır. İki okun karşılıklı bileşenlerini çarpıp toplamak noktasal çarpımı verir. Sıfırdan farklı iki ok için bu toplam sıfırsa oklar diktir.",
    "Önce kuzey adımını sıfır yap. Yatay adımları değiştirerek yukarı çıkmaya çalış. Ardından diğer oku çeyrek tur döndürülmüş eş olarak seç.",
    ([i, j, perp]) => {
      const x = i - 3,
        y = j - 3,
        u = perp ? -y : 1,
        v = perp ? x : 0,
        p = x * u + y * v;
      const vec = (a: number, b: number) => "(" + fmt(a) + ", " + fmt(b) + ")";
      const draw = (a: number, b: number, c: string) =>
        a || b
          ? arrow(100, 85, 100 + a * 24, 85 - b * 24, c)
          : dot(100, 85, 5, c);
      return scene(
        grid(100, 85, 24, 3) +
          draw(u, v, clay) +
          draw(x, y, pine) +
          label(301, 44, "A " + vec(x, y), pine) +
          label(301, 82, "B " + vec(u, v), clay) +
          label(301, 130, "A · B = " + fmt(p)),
        fmt(x) +
          " × " +
          fmt(u) +
          " + " +
          fmt(y) +
          " × " +
          fmt(v) +
          " = " +
          fmt(p) +
          ". " +
          (!x && !y
            ? "Sıfır okunun yönü yok."
            : p
              ? "Oklar dik değil."
              : "Oklar dik."),
        [
          move("Yatay adım", [cycle(i, 6), j, perp]),
          move("Dikey adım", [i, cycle(j, 6), perp]),
          move(perp ? "B doğuya" : "B dik olsun", [i, j, 1 - perp]),
        ],
      );
    },
  ),
  32: lesson(
    "İki kola ayrılan akım",
    "Gelen akım ve üst koldaki payı seç. Aynı iki düğüm arasındaki kollarda gerilimi karşılaştır.",
    [2, 1, 0],
    [4, 1, 1],
    "Kararlı bir düğümde yük birikmez. Gelen akımın tamamı kollara dağılır. Paralel kolların başlangıçları ortak, bitişleri de ortaktır. Bu yüzden iki kolun gerilim düşüşü aynıdır. Kaynaktaki yükselişi ve bir koldaki düşüşü işaretleriyle toplarsak sonuç sıfır olur. Her direnci gerilimi kendi akımına bölerek bulabiliriz.",
    "Gelen akımı beş, üst kolu iki miliamper yap. Alt kolun direncini hesapla. Gerilimi iki katına çıkarıp aynı akımları koruyacak dirençlere bak.",
    ([i, j, k]) => {
      const a = i + 3,
        b = j + 1,
        c = a - b,
        v = k ? 12 : 6;
      const branch = (y: number, n: number) =>
        line(105, y, 312, y) +
        box(146, y - 19, 126, 38, pine) +
        label(209, y + 7, fmt(v / n) + " kΩ", cream, 18) +
        arrow(113, y, 138, y, clay) +
        label(362, y + 7, n + " mA", clay, 17);
      return scene(
        line(105, 54, 105, 132) +
          line(312, 54, 312, 132) +
          arrow(12, 93, 105, 93, clay) +
          label(52, 74, a + " mA", clay, 17) +
          arrow(312, 93, 391, 93) +
          dot(105, 93, 6, ink) +
          dot(312, 93, 6, ink) +
          branch(54, b) +
          branch(132, c) +
          label(210, 22, "+" + v + " V − " + v + " V = 0 V", ink, 17),
        "Düğümde " +
          a +
          " = " +
          b +
          " + " +
          c +
          " mA. İki kolda da " +
          v +
          " V düşüş var.",
        [
          move("Gelen akım", [cycle(i, 4), j, k]),
          move("Üst kol", [i, 1 - j, k]),
          move("Kaynak " + (k ? "6" : "12") + " V", [i, j, 1 - k]),
        ],
      );
    },
  ),
  33: lesson(
    "Büyüt ve döndür",
    "Yatay yönde ikiye katla ve sola çeyrek tur döndür. Sırayı değiştirince son noktayı izle.",
    [0, 0, 0],
    [4, 2, 1],
    "Döndürmek okun yönünü değiştirirken uzunluğunu korur. Sola çeyrek turda ilk bileşen ikinciye geçer, eski ikinci bileşenin işareti değişerek yeni ilk bileşen olur. Yalnız yatay büyütme okun o andaki yatay bileşenini ikiye katlar. Hangi bileşeni büyüttüğümüz bu nedenle sıraya bağlıdır.",
    "İki işlem sırasını aynı okla tamamla. Sonra başlangıcı iki birim sağa, bir yukarı al. Yalnız döndürme seçeneğiyle dört adımda başa dönebildin mi?",
    ([s, mode, other]) => {
      const start = other ? [2, 1] : [1, 0];
      const turn = ([a, b]: number[]) => [-b, a],
        scale = ([a, b]: number[]) => [2 * a, b];
      const ops =
        mode === 2
          ? [turn, turn, turn, turn]
          : mode
            ? [turn, scale]
            : [scale, turn];
      const count = Math.min(s, ops.length),
        [x, y] = ops.slice(0, count).reduce((p, f) => f(p), start);
      const end = count === ops.length,
        next = [end ? 0 : count + 1, mode, other];
      return scene(
        grid(105, 85, 19, 4) +
          dot(105 + start[0] * 19, 85 - start[1] * 19, 6, clay) +
          arrow(105, 85, 105 + 19 * x, 85 - 19 * y) +
          label(
            301,
            57,
            ["Genişlet, döndür", "Döndür, genişlet", "Dört dönüş"][mode],
            ink,
            18,
          ) +
          label(301, 108, "(" + fmt(x) + ", " + fmt(y) + ")", pine, 25),
        count +
          "/" +
          ops.length +
          " işlem. (" +
          start.join(", ") +
          ") → (" +
          fmt(x) +
          ", " +
          fmt(y) +
          "). " +
          (end
            ? "Sona geldin."
            : ops[count] === turn
              ? "Sırada dönüş var."
              : "Şimdi yatayı ikiye katla."),
        [
          move(
            end ? "Başa dön" : ops[count] === turn ? "Döndür" : "Genişlet",
            next,
          ),
          move("İşlem sırası", [0, cycle(mode, 2), other]),
          move("Başlangıç oku", [0, mode, 1 - other]),
        ],
        end ? undefined : next,
      );
    },
  ),

  34: lesson(
    "Hangi parçalar kalsın?",
    "A yuvarlak demek, B çizgili demek. Kuralını seç ve dört satırda hangi parçaların geçtiğini karşılaştır.",
    [0, 0],
    [4, 3],
    "İki özellik için dört ayrı durum vardır. VE yalnız iki özellik birlikte varsa, VEYA ise en az biri varsa doğru olur. DEĞİL sonucu tersine çevirir. Bir özellik çifti için aynı sonucu almak iki kuralın eş olduğunu göstermez. Dört satırın tamamı aynıysa bütün olasılıkları kontrol etmiş oluruz.",
    "Son iki kuralı sırayla seç. Yuvarlak ve çizgili olmanın tersini, yuvarlak olmamak veya çizgili olmamakla karşılaştır. Çıktı sütunu değişiyor mu?",
    ([rule, at]) => {
      const names = [
        "A VE B",
        "A VEYA B",
        "DEĞİL A",
        "DEĞİL (A VE B)",
        "DEĞİL A VEYA DEĞİL B",
      ];
      const rows = range(4).map((i) => {
        const a = i >> 1,
          b = i % 2;
        return [a, b, Number([a && b, a || b, !a, !(a && b), !a || !b][rule])];
      });
      const art =
        label(107, 47, names[rule], ink, 16) +
        ["A", "B", "Çıktı"]
          .map((n, k) => label(231 + k * 68, 23, n, ink, 16))
          .join("") +
        rows
          .map(([a, b, c], i) => {
            const y = 46 + i * 34;
            return tap(
              i === (at + 1) % 4 ? 1 : -1,
              (at === i ? box(196, y - 16, 207, 32, ochre) : "") +
                [a, b, c]
                  .map((n, j) =>
                    label(231 + j * 68, y + 6, n, j === 2 ? pine : ink),
                  )
                  .join(""),
            );
          })
          .join("") +
        ((rows[at][0] ? dot(107, 108, 40, pine) : box(67, 68, 80, 80, pine)) +
          (rows[at][1]
            ? many(3, (i) => line(85, 90 + 18 * i, 129, 90 + 18 * i, cream, 4))
            : ""));
      const [a, b, c] = rows[at];
      return scene(
        art,
        "A = " +
          a +
          ", B = " +
          b +
          ". " +
          names[rule] +
          " sonucu " +
          c +
          ". " +
          (c ? "Parça geçer." : "Parça elenir."),
        [
          move("Kuralı değiştir", [cycle(rule, 4), at]),
          move("Sonraki parça", [rule, cycle(at, 3)]),
        ],
        at < 3 ? [rule, at + 1] : undefined,
      );
    },
  ),
  35: lesson(
    "Sonsuza uzanan eşler",
    "Pozitif tam sayıları pozitif çift sayılara bağla. Oku ters çevir ve hiçbir çiftin açıkta kalmadığını düşün.",
    [0, 0],
    [12, 1],
    "Her pozitif tam sayıyı ikiyle çarparsan bir çift sayı elde edersin. Farklı sayılar aynı çifti veremez, çünkü çarpımı ikiye bölersek başladığımız sayıyı buluruz. Üstelik her pozitif çift sayıyı ikiye böldüğümüzde bir pozitif tam sayı çıkar. Böylece eşleştirme iki yönüyle de çalışır.",
    "Örnekleri ilerlet ve okları ters çevir. Kırk altı hangi sayıdan gelir? Çarpanı üç yaparsan çift sayıların tümünü yakalayabilir misin?",
    ([n, back]) => {
      const art = many(3, (i) => {
        const x = 86 + i * 124,
          h = n + i + 1;
        return (
          dot(x, 35, 24, pine) +
          label(x, 42, h, cream) +
          dot(x, 135, 24, clay) +
          label(x, 142, h * 2, cream) +
          arrow(x, back ? 105 : 65, x, back ? 65 : 105) +
          label(x + 34, 91, back ? "÷ 2" : "× 2", ink, 15)
        );
      });
      return scene(
        art,
        (back ? "Ters kural 2n ÷ 2 = n. " : "Kural n → 2n. ") +
          (back
            ? (n + 3) * 2 + " ÷ 2 = " + (n + 3)
            : n + 3 + " × 2 = " + (n + 3) * 2) +
          ".",
        [
          move(n === 12 ? "İlk üç" : "Sonraki üç", [
            n === 12 ? 0 : Math.min(12, n + 3),
            back,
          ]),
          move("Yönü çevir", [n, 1 - back]),
        ],
        n < 12 ? [Math.min(n + 3, 12), back] : undefined,
      );
    },
  ),
  36: lesson(
    "Aynı kart iki kere",
    "Teslimat kartlarını geliş sırasıyla okut. Tekrarları ayırmak için kayıt anahtarını değiştir.",
    [0, 0],
    [3, 2],
    "Kuryenin elindeki cihaz aynı teslimatı iki kez yollayabilir. Bir kutu iki kez sayılırsa toplam şişer. Öte yandan iki ayrı şehirdeki iki cihaz aynı yerel saati gösterebilir. Bu kayıtları tek teslimat saymak da eksik sonuç verir. Her teslimata değişmeyen bir kimlik verirsek geç ulaşan kaydı doğru sayabiliriz.",
    "Üç kartı da okut. Ham sayıyı, kimlik sayısını ve farklı saat sayısını karşılaştır. B kartının sonradan gelmesi onun ne zaman düzenlendiğini kanıtlar mı?",
    ([n, key]) => {
      const ids = ["A", "A", "B"],
        times = ["09.00", "09.00", "09.00"],
        keys = [["1", "2", "3"], ids, times][key],
        unique = new Set(keys.slice(0, n)).size;
      const art = many(3, (i) => {
        const x = 12 + i * 134,
          duplicate = i < n && keys.indexOf(keys[i]) < i;
        return tap(
          i === n ? 0 : -1,
          box(x, 12, 125, 111, i < n ? (duplicate ? ochre : pine) : pale) +
            label(x + 62, 44, ids[i], i < n && !duplicate ? cream : ink) +
            label(x + 62, 77, times[i], i < n && !duplicate ? cream : ink, 17) +
            label(
              x + 62,
              105,
              i < n ? (duplicate ? "Tekrar" : "+1") : "Bekliyor",
              i < n && !duplicate ? cream : ink,
              16,
            ),
        );
      });
      return scene(
        art +
          label(
            210,
            154,
            ["Her kart", "Kimliğe göre", "Saate göre"][key] + " · " + unique,
          ),
        n +
          " kart okundu. " +
          unique +
          " teslimat sayıldı." +
          (n === 3 ? " B geç gelen ayrı bir kayıttır." : ""),
        [
          move(n === 3 ? "Başa dön" : "Kart okut", [cycle(n, 3), key]),
          move("Sayım kuralı", [n, cycle(key, 2)]),
        ],
        n < 3 ? [n + 1, key] : undefined,
      );
    },
  ),
  37: lesson(
    "İki yöntemi ölç",
    "A ve B yöntemlerine aynı işleri ver. Milisaniye cinsinden süreleri ve en yavaş işi karşılaştır.",
    [0, 0],
    [1, 1],
    "Az sürede bitiren yöntem daha hızlıdır. Kolay işleri hep aynı yönteme verince bu fark yöntemin kendisinden mi yoksa işlerden mi geliyor anlayamayız. Ortalama bütün süreleri hesaba katar. Ortanca sıralı sürelerin ortasını gösterir. En uzun süre ise ortada görünmeyen bir bekleme sorununu ortaya çıkarabilir.",
    "İki yönteme de aynı görevleri ver. Bir işteki büyük gecikmeyi bul. Sırayı ters çevirince ölçüleri karşılaştır. Gerçek bir makinede önbellek bu sonucu nasıl etkileyebilir?",
    ([fair, reverse]) => {
      const data = fair
        ? [
            [2, 3, 6, 8, 22],
            [3, 4, 5, 7, 9],
          ]
        : [
            [2, 3, 2, 3, 2],
            [7, 9, 7, 9, 7],
          ];
      const results: string[] = [];
      const art = data
        .map((d, j) => {
          const y = 16 + j * 80;
          if (reverse) d.reverse();
          const mean = fmt(d.reduce((a, b) => a + b) / d.length),
            med = d.slice().sort((a, b) => a - b)[2],
            max = Math.max(...d);
          results.push(
            (j ? "B" : "A") + " " + mean + " / " + med + " / " + max,
          );
          return (
            label(21, y + 34, j ? "B" : "A") +
            d
              .map(
                (x, i) =>
                  box(
                    46 + i * 40,
                    y + 39 - x * 1.8,
                    31,
                    x * 1.8,
                    j ? clay : pine,
                  ) + label(61 + i * 40, y + 59, x, ink, 16),
              )
              .join("") +
            label(332, y + 14, "Ort. " + mean + " ms", ink, 17) +
            label(332, y + 35, "Ortanca " + med, ink, 16) +
            label(332, y + 55, "En uzun " + max, ink, 16)
          );
        })
        .join("");
      return scene(
        art,
        (fair ? "A ve B aynı beş işi yaptı." : "A kolay, B zor işleri yaptı.") +
          (reverse ? " Sıra ters." : " İlk sıra.") +
          " Örnek ortalama, ortanca, en uzun süre (ms) " +
          results.join(" ve ") +
          ".",
        [
          move(fair ? "Farklı işler" : "Aynı işler", [1 - fair, reverse]),
          move("Sırayı çevir", [fair, 1 - reverse]),
        ],
      );
    },
  ),
  38: lesson(
    "İkişer harf ekle",
    "Bir A ile başla. Her adımda sona iki A ekle. Seçtiğin uzunluğun mümkün olup olmadığını araştır.",
    [0, 0],
    [7, 1],
    "Bir işaretin yanına iki işaret eklersek toplamın tek ya da çift oluşu değişmez. Başlangıçta tek işaret bulunduğuna göre kaç adım atarsak atalım uzunluk tek kalır. Bu değişmeyen özellik belirli bir çift uzunluğa ulaşmanın imkânsız olduğunu gösterir. Sınırlı sayıda denemeden sonuç çıkarma tehlikesini böyle aşarız.",
    "Önce dokuz harfi üret. Ardından sekiz harf seç. Daha uzun arama yerine her adımda korunan özelliği kullanarak neden sekize ulaşamayacağını anlat.",
    ([n, odd]) => {
      const len = 2 * n + 1,
        goal = 8 + odd;
      return scene(
        label(210, 38, "Hedef " + goal) +
          many(
            len,
            (i) =>
              box(210 - len * 13 + i * 26, 64, 24, 41, i === 0 ? clay : pine) +
              label(222 - len * 13 + i * 26, 91, "A", cream, 17),
          ) +
          label(210, 145, "1 + 2 × " + n + " = " + len),
        len +
          " işaret. " +
          (goal === len
            ? "Hedefe ulaştın."
            : odd
              ? len > goal
                ? "Hedefi geçtin. Başa dön."
                : "İkişer ekleyerek devam et."
              : "Sekiz çift, uzunluk hep tek."),
        [
          move(n === 7 ? "Başa dön" : "AA ekle", [cycle(n, 7), odd]),
          move("Hedef " + (odd ? 8 : 9), [n, 1 - odd]),
        ],
        n < 7 ? [n + 1, odd] : undefined,
      );
    },
  ),
  39: lesson(
    "Bir zar, iki olay",
    "Çift gelen yüzleri A ile işaretle. B olayını ve yapılan hesabı değiştir. Her yüz eş olasılıklı.",
    [0, 0],
    [1, 2],
    "Birleşimde iki gruptan en az birine giren her sonucu yalnız bir defa sayarız. Kesişimde her ikisine birden girenleri tutarız. B gerçekleşmişse artık yalnız B içindeki yüzler mümkündür. Bunlar içinde çiftlerin oranı bütün yüzlerdekiyle aynıysa B bilgisi çift gelme olasılığını değiştirmez. Bu iki olay bağımsızdır.",
    "Önce üçten büyük yüzlerle çalış. Koşullu olasılığı bul. Sonra B olayını dörtten büyük yüzlere daralt. Hangi durumda çiftlerin oranı hâlâ yarı yarıya?",
    ([k, op]) => {
      const b = 3 + k,
        den = op === 2 ? 6 - b : 6;
      let num = 0;
      const art = many(6, (i) => {
        const x = 17 + i * 66,
          n = i + 1,
          a = n % 2 === 0,
          p = n > b,
          on = op ? a && p : a || p;
        if (on) num++;
        return (
          box(x, 31, 56, 56, on ? pine : cream) +
          label(x + 28, 67, n, on ? cream : ink, 24) +
          (a ? label(x + 15, 112, "A", pine, 17) : "") +
          (p ? label(x + 41, 112, "B", clay, 17) : "")
        );
      });
      return scene(
        art +
          label(
            210,
            153,
            ["Birleşim", "Kesişim", "B içinde A"][op] + " = " + num + "/" + den,
          ),
        "B, " +
          (k ? "dörtten" : "üçten") +
          " büyükler. " +
          num +
          "/" +
          den +
          ". " +
          (op === 2
            ? num * 2 === den
              ? "Oran 1/2. Olaylar bağımsız."
              : "Oran 1/2’den farklı. Olaylar bağımlı."
            : "Seçilen " + num + " yüz var."),
        [
          move("B olayını değiştir", [1 - k, op]),
          move("Hesabı değiştir", [k, cycle(op, 2)]),
        ],
        op < 2 ? [k, op + 1] : undefined,
      );
    },
  ),
};
