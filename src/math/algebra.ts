import type { Topic, Source } from "./model";
import {
  ink,
  teal,
  red,
  blue,
  gold,
  muted,
  cream,
  pale,
  dots,
  line,
  circle,
  box,
  path,
  label,
  fmt,
} from "./draw";

const mt = (title: string, slug: string): Source => [
  "MacTutor · " + title,
  "https://mathshistory.st-andrews.ac.uk/" +
    (slug.includes("/") ? slug : "Biographies/" + slug) +
    "/",
];
const mw = (title: string, slug: string): Source => [
  "MathWorld · " + title,
  "https://mathworld.wolfram.com/" + slug + ".html",
];
const napier = mt("John Napier", "Napier");
const briggs = mt("Henry Briggs", "Briggs");
const logSource = mw("Logaritma", "Logarithm");
const ringSource = mt("Halka kuramı", "HistTopics/Ring_theory");
const trigSource = mt(
  "Trigonometrik fonksiyonlar",
  "HistTopics/Trigonometric_functions",
);
const superDigits = (n: number) =>
  String(n)
    .split("")
    .map((c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]))
    .join("");
const signed = (x: number) => (x < 0 ? "−" : "+") + Math.abs(x);
const complex = (x: number, y: number) =>
  y === 0
    ? String(x)
    : (x === 0 ? (y < 0 ? "−" : "") : x + (y < 0 ? " − " : " + ")) +
      (Math.abs(y) === 1 ? "" : Math.abs(y)) +
      "i";
const row = (x: number, y: number, n: number, c = teal) =>
  dots(n, (i) => circle(x + 22 * (i % 5), y + 23 * Math.floor(i / 5), 9, c));
const arrow = (x: number, y: number, end: number, c = ink) =>
  line(x, y, end, y, c) +
  path(
    `M${end - 9 * Math.sign(end - x)} ${y - 7}L${end} ${y}l${-9 * Math.sign(end - x)} 7`,
    c,
  );
function numberLine(n: number, from: number, to: number) {
  const dx = 414 / (to - from),
    X = (v: number) => 33 + (v - from) * dx;
  return (
    line(33, 104, 447, 104) +
    dots(
      to - from + 1,
      (i) =>
        line(X(i + from), 97, X(i + from), 111) +
        label(X(i + from), 138, i + from, ink, 17),
    ) +
    circle(X(n), 104, 10, red, cream)
  );
}
function plane() {
  return (
    dots(
      9,
      (i) =>
        line(20 + i * 21, 16, 20 + i * 21, 184, pale, 1.5) +
        line(20, 16 + 21 * i, 188, 16 + 21 * i, pale, 1.5),
    ) +
    line(20, 100, 196, 100, ink, 2) +
    line(104, 10, 104, 184, ink, 2) +
    label(125, 119, "1", muted, 15) +
    label(91, 84, "i", muted, 15)
  );
}
function vector(x: number, y: number, c = teal) {
  const X = x * 21,
    Y = -y * 21;
  return (
    line(104, 100, 104 + X, 100 + Y, c, 4) +
    circle(104 + X, 100 + Y, 6, c, cream)
  );
}
const turn = (k: number) => {
  const a = (k * Math.PI) / 2;
  return [Math.round(Math.cos(a)) || 0, Math.round(Math.sin(a)) || 0];
};
const cells = (values: (string | number)[], active: number, y = 72) => {
  const w = 420 / values.length;
  return dots(
    values.length,
    (i) =>
      box(30 + w * i, y, w - 6, 50, i === active ? teal : pale) +
      label(
        27 + w * (i + 0.5),
        y + 32,
        values[i],
        i === active ? cream : ink,
        20,
      ),
  );
};

export const algebra: Topic[] = [
  {
    id: "cebir-bilinmeyen",
    title: "Bilinmeyen sayı ve eşitlik",
    level: 1,
    year: -1550,
    when: "Yaklaşık MÖ 1550",
    history:
      "Rhind papirüsünün 26. sorusunda bir miktar ile onun dörtte birinin toplamı 15. Eski Mısır’daki bu soruyu bugünkü işaretlerle kurabiliriz. Verilen tarih müzenin papirüs için yaptığı tahmindir.",
    ask: "Kesede saklı taşlar var. Dışarıdaki iki taşı da sayınca yedi taş ediyor. Keseyi açmadan içindeki taşların sayısını bulabilir misin?",
    idea: "Kaç tane olduğunu henüz bilmediğimiz miktara bilinmeyen diyelim. Kesedeki taşların sayısına x diyelim. Eşittir (=) işareti, iki yanın aynı miktarı gösterdiğini söyler.",
    worked: [
      "x + 2 = 7 yaz. Yedi taş diz. Kesenin dışındaki iki taşı bu sıradan ayır.",
      "Geriye 7 − 2 = 5 taş kaldı. Demek ki x yerine 5 yazabiliriz.",
      "Denetle. Kesenin içindeki 5 taş ile dışarıdaki 2 taş, 7 eder.",
    ],
    lab: {
      knob: "Kesedeki taş",
      min: 0,
      max: 8,
      start: 3,
      try: "Üstteki sıra alttakiyle aynı olana kadar kesedeki taş sayısını değiştir.",
      run: (n) => ({
        result: `${n} + 2 ${n === 5 ? "=" : n < 5 ? "<" : ">"} 7`,
        why:
          n === 5
            ? "İki sıra aynı uzunlukta. Bilinmeyen beş."
            : `Üst sırada ${Math.abs(5 - n)} taş ${n < 5 ? "eksik. < işareti üsttekinin daha az olduğunu söyler." : "fazla. > işareti üsttekinin daha çok olduğunu söyler."}`,
        art:
          circle(35, 28, 9, teal) +
          label(54, 34, "Kese", teal, 18, "start") +
          circle(151, 28, 9, red) +
          label(170, 34, "Dışarıda", red, 18, "start") +
          label(22, 85, "Üst", ink, 17, "start") +
          label(22, 151, "Alt", ink, 17, "start") +
          dots(n + 2, (i) => circle(92 + 39 * i, 78, 16, i < n ? teal : red)) +
          dots(7, (i) => circle(92 + 39 * i, 144, 16, blue)),
      }),
    },
    explore: [
      [
        0,
        "Kesede taş yok. Üstte yalnız dışarıdaki iki taş var. Her birini bir mavi taşla eşleştir. Beş mavi taş açıkta kaldı.",
      ],
      [
        3,
        "Keseye üç taş koyduk. Dışarıdaki iki taşla birlikte beş oldu. Altta hâlâ iki taşın karşısı boş.",
      ],
      [
        5,
        "İki taşı daha keseye ekledik. Şimdi her mavi taşın karşısında bir taş var. Üstte de altta da yedi taş sayabilirsin.",
      ],
    ],
    terms: [
      [
        "x",
        "Kesenin içinde kaç taş olduğunu henüz bilmiyoruz. Bu sayının yerine x yazıyoruz.",
        "unknown x",
      ],
      ["x + 2", "Kesedeki taşlara dışarıdaki iki taşı da ekle.", "x plus two"],
      [
        "=",
        "İki tarafta da aynı miktar var. Bu işaret “eşittir” diye okunur.",
        "equals sign",
      ],
      [
        "< ve >",
        "İşaretin açık yanı daha büyük sayıya bakar. 5 < 7, beşin yediden küçük olduğunu söyler.",
        "less-than and greater-than signs",
      ],
    ],
    uses: "Bir oyunda harcanan para ile kalan paranın toplamı başlangıç parasına eşit mi? Eksik kaydı aynı yolla bulabilirsin.",
    sources: [
      mt("Mısır matematiği", "HistTopics/Egyptian_mathematics"),
      [
        "British Museum · Rhind papirüsü",
        "https://www.britishmuseum.org/collection/object/Y_EA10057",
      ],
      mt("Eşittir işareti", "Recorde"),
    ],
    link: 410,
  },
  {
    id: "cebir-denklem",
    title: "Denklem çözmek ve dengeyi korumak",
    level: 1,
    year: 825,
    when: "9. yüzyılın ilk yarısı",
    history:
      "Hârizmî’nin cebir kitabında doğrusal ve ikinci dereceden denklemler sözcüklerle çözülür. Kitabın adındaki el-cebr, cebir sözcüğünün kaynağıdır. Harfler ve eşitlik işareti çok daha sonra yaygınlaştı.",
    ask: "İki torbada eşit sayıda bilye var. Dışarıdaki üç bilyeyi de sayınca on üç ediyor. Tek torbada kaç bilye var?",
    idea: "İçinde bilinmeyen olan eşitliğe denklem denir. 2x, iki tane x demek. Eşit iki taraftan aynı miktarı çıkarırsan kalanlar da eşit olur. İkisini de aynı sayıda eş paya bölebilirsin.",
    worked: [
      "2x + 3 = 13 yaz.",
      "İki taraftan üç çıkar. 2x = 10 kaldı.",
      "İki tarafı da ikiye böl. x = 5.",
      "Başlangıçta yerine koy. 2 × 5 + 3 = 13.",
    ],
    lab: {
      knob: "Fazladan bilye",
      min: 0,
      max: 8,
      start: 3,
      try: "Toplamı 13 tut. Fazladan bilyeyi bir artırınca iki torba eşit dolabiliyor mu?",
      run: (n) => ({
        result: `2x = ${13 - n}    →    x = ${fmt((13 - n) / 2)}`,
        why:
          n % 2 === 0
            ? "Eşit paylaştırınca ortada bir bilye arttı. Sonuç yarım bilye içerdiği için torbaları tam bilyelerle eşit dolduramazsın."
            : "Kırmızıları ayırınca kalan bilyeleri iki torbaya eşit paylaştırabilirsin.",
        art:
          dots(13, (i) => circle(42 + i * 33, 33, 13, i < n ? red : ink)) +
          line(20, 66, 460, 66, muted, 2) +
          dots(
            2,
            (j) =>
              box(25 + 231 * j, 87, 200, 92, pale) +
              row(78 + 231 * j, 119, Math.floor((13 - n) / 2), j ? blue : teal),
          ) +
          (n % 2 === 0 ? circle(240, 131, 10, red) : ""),
      }),
    },
    explore: [
      [
        3,
        "Üstteki 13 bilyeden 3 kırmızıyı ayırdık. Kalan 10 bilyeyi paylaştırdık. Alttaki iki kutuda da 5 bilye var.",
      ],
      [
        4,
        "Bir bilye daha ayırınca 9 kaldı. İki kutuya dörder bilye koyduk, biri arttı. 4,5 demek dört buçuk. Bilyeyi bölemiyoruz.",
      ],
      [
        5,
        "Şimdi üstten 5 bilye ayırdık. Kalan 8 bilye iki kutuya dörder dörder sığdı. Ortada bilye kalmadı.",
      ],
    ],
    terms: [
      [
        "Denklem",
        "İçinde bilmediğimiz bir sayı olan eşitlik. O sayıyı, iki yanı aynı yapacak biçimde ararız.",
        "equation",
      ],
      [
        "2x",
        "Bir torbada x bilye varsa aynı miktarı taşıyan iki torbada x + x, kısaca 2x bilye olur.",
        "twice x",
      ],
      [
        "2x = 10",
        "İki eşit torba birlikte 10 bilye tutuyor. Bir torbanın payını bulmak için 10’u ikiye böl.",
        "twice x equals ten",
      ],
    ],
    uses: "Bir cihazın toplam süresinden açılış süresini çıkarıp kalanını işlem sayısına bölmek, işlem başına ortalama süreyi verir.",
    sources: [mt("Hârizmî", "Al-Khwarizmi")],
    link: 410,
  },
  {
    id: "cebir-esitsizlik",
    title: "Eşitsizlik ve sınırlar",
    year: 1631,
    when: "1631 · basılı işaretler",
    level: 2,
    history:
      "Harriot’ın ölümünden sonra yayımlanan cebir kitabında < ve > işaretleri yer aldı. MacTutor bunları kitabın editörüne bağlar. İnsanlar elbette işaretler basılmadan çok önce de büyüklükleri karşılaştırıyordu.",
    ask: "Bir asansör en çok 12 kutu taşıyor. İçinde beş kutu var. Daha kaç kutu ekleyebilirsin?",
    idea: "< daha küçük, > daha büyük demek. Altlarına çizgi eklersen eşitliğe de izin verirsin. x ≤ 7, x’in en çok yedi olmasıdır. Bir eşitsizliğin birçok çözümü olabilir.",
    worked: [
      "Eklenen kutu sayısına x de. 5 + x ≤ 12.",
      "Her iki taraftan beş çıkar. x ≤ 7.",
      "Kutu sayısı eksi olamaz. Sıfırdan yediye kadar her tam sayı uygundur.",
      "Yönün neden bazen döndüğüne bak. 2 < 5 iken ikisini de −1 ile çarparsak −2 > −5. Sayı doğrusunda noktalar sıfırın öteki yanına yansır.",
    ],
    lab: {
      knob: "Yeni kutu",
      min: 0,
      max: 10,
      start: 6,
      try: "7 ve 8 ekle. Çizginin hangi tarafında kapasite aşılıyor?",
      run: (n) => ({
        result: `5 + ${n} = ${5 + n}   ${n <= 7 ? "≤" : ">"} 12`,
        why:
          n === 7
            ? "Tam sınırdasın. Eşitliğe izin verildiği için son kutu da sığdı."
            : n < 7
              ? `${7 - n} kutu daha sığabilir.`
              : `${n - 7} kutuyu dışarıda bırakmalısın.`,
        art:
          label(30, 35, "Eklenen kutular", ink, 20, "start") +
          box(23, 83, 310, 42, "#9dd8ba") +
          numberLine(n, 0, 10) +
          label(177, 179, "Uygun", teal) +
          label(400, 179, "Fazla", red),
      }),
    },
    explore: [
      [
        6,
        "Nokta 6’da. Asansördeki 5 kutuyla birlikte 11 kutu oldu. 12 kutuluk yerin biri boş.",
      ],
      [
        7,
        "Nokta yeşil bölgenin sonundaki 7’ye geldi. 5 + 7 = 12. Tam dolu asansör de izin verilen sınırda.",
      ],
      [
        8,
        "Bir kutu daha ekleyince nokta yeşil bölgeden çıktı. Artık 13 kutu var. Sınırı bir kutu aştık.",
      ],
    ],
    terms: [
      [
        "Sınır",
        "Bu asansörde izin verilen en büyük kutu sayısı 12.",
        "upper bound",
      ],
      [
        "x ≤ 7",
        "“x yediden küçük veya yediye eşit” diye okunur. Yedi yeni kutu eklemek serbest.",
        "x is less than or equal to seven",
      ],
      [
        ">",
        "“Büyüktür” diye okunur. 13 > 12, on üç kutunun on ikiden fazla olduğunu söyler.",
        "greater-than sign",
      ],
    ],
    uses: "Bir dizideki on yere sıfırdan başlayarak ad verirsen son yer dokuzdur. Burada doğru sınır x < 10 olur.",
    sources: [mt("Thomas Harriot ve editörü", "Harriot")],
  },
  {
    id: "cebir-sistem",
    title: "İki bilinmeyen ve doğrusal sistem",
    year: -200,
    when: "Yaklaşık MÖ 200 – MS 50",
    level: 2,
    history:
      "Çin’de derlenen Dokuz Bölüm’ün sekizinci bölümünde sayılar bir tabloya yerleştirilir. Birlikte çözülmesi gereken ilişkilerden bazı sayılar adım adım elenir. Liu Hui, MS 263’te metne yorum yazdı.",
    ask: "Bir defter ve bir kalem 9 lira. İki defter ve bir kalem 15 lira. Kalemin fiyatı nedir?",
    idea: "Aynı bilinmeyenleri paylaşan ve birlikte sağlanması gereken denklemler bir sistem kurar. Burada fiyatları birbiriyle çarpmıyoruz ve karelerini almıyoruz. Bu nedenle sistem doğrusal.",
    worked: [
      "Deftere d, kaleme k de. d + k = 9 ve 2d + k = 15.",
      "İkinci fişten ilkini çıkar. İki fişteki aynı kalem gider, bir defter kalır.",
      "d = 15 − 9 = 6. İlk fişten k = 9 − 6 = 3.",
      "Diğer fişi denetle. 2 × 6 + 3 = 15.",
    ],
    lab: {
      knob: "İkinci fişin tutarı",
      min: 10,
      max: 17,
      start: 15,
      try: "İlk fiş 9 lirada sabit. İkinci fişin tutarı artınca hangi renk kısalıyor?",
      run: (n) => {
        const d = n - 9,
          k = 9 - d,
          w = 21;
        return {
          result: `Defter ${d} TL, kalem ${k} TL`,
          why: `İkinci fiş ilk fişten bir defter daha içeriyor. Aradaki ${d} lira bir defterin fiyatı.`,
          art:
            label(35, 32, "Defter", teal, 19, "start") +
            label(159, 32, "Kalem", blue, 19, "start") +
            dots(
              2,
              (i) =>
                box(30, 54 + 72 * i, k * w, 41, blue) +
                dots(i + 1, (j) =>
                  box(
                    30 + (k + j * d) * w,
                    54 + 72 * i,
                    d * w,
                    41,
                    teal,
                    4,
                    cream,
                  ),
                ) +
                label(411, 82 + 72 * i, i ? n : 9),
            ),
        };
      },
    },
    explore: [
      [
        10,
        "İki fişin mavi parçalarını karşılaştır. İkisinde de aynı kalem var. Alttaki fazladan defterin fiyatı 10 − 9 = 1 lira.",
      ],
      [
        15,
        "Şimdi iki fişin farkı 6 lira. Üstteki tek defter 6 lirayı kaplayınca 9 liranın 3 lirası mavi kaleme kalıyor.",
      ],
      [
        17,
        "İkinci fişte iki defterin her biri 8 lira oldu. Kalem 1 lira. Hem 8 + 1 = 9 hem de 8 + 8 + 1 = 17 sağlandı.",
      ],
    ],
    terms: [
      [
        "d ve k",
        "Her iki fişte de d bir defterin, k bir kalemin fiyatını gösterir.",
        "prices d and k",
      ],
      [
        "2d + k",
        "İki defterle bir kalemin toplam fiyatı. Önce defter fiyatını ikiyle çarp, sonra kalemin fiyatını ekle.",
        "twice d plus k",
      ],
      [
        "Sistem",
        "Aynı fiyatların uyması gereken iki eşitliği birlikte ele alıyoruz.",
        "system of equations",
      ],
      [
        "Eleme",
        "Fişlerin farkını alınca iki tarafta da bulunan aynı kalem çıkar. Geriye tek bir defter kalır.",
        "elimination",
      ],
    ],
    uses: "İki farklı uzunlukta dosyanın aktarım süreleri, sabit bağlantı gecikmesiyle her ek baytın maliyetini ayırmaya yardım eder.",
    sources: [mt("Dokuz Bölüm", "HistTopics/Nine_chapters")],
    link: 406,
  },
  {
    id: "cebir-ikinci-derece",
    title: "İkinci derece ve kareye tamamlama",
    year: -1800,
    when: "Yaklaşık MÖ 1800",
    level: 2,
    history:
      "Eski Babil’de kimi uzunluk ve alan soruları bugünkü kareye tamamlama yöntemine benzeyen işlemlerle çözüldü. Tabletlerde bugünkü x’li denklemler yoktu. Aşağıdaki çizim eski yöntemin çağdaş bir açıklaması.",
    ask: "Bir kareye, onun kenarı boyunca toplam genişliği dört birim olan şeritler ekledin. Yeni alan 21. Kare kaç birim genişliğinde?",
    idea: "x², kenarı x olan karenin alanıdır. En yüksek kuvvet iki olduğunda denkleme ikinci derece deriz. 4x’lik şeridi ikiye bölüp karenin sağ ve altına koyunca köşede küçük bir kare eksik kalır.",
    worked: [
      "x² + 4x = 21. Her şeridin eni iki.",
      "Boş köşenin alanı 2 × 2 = 4. İki yana dört ekle. (x + 2)² = 25.",
      "Kenar uzunluğu pozitif olduğu için x + 2 = 5. Böylece x = 3.",
      "Denklemde x + 2 = −5 de mümkündür. Ama x = −7 bir uzunluk olamaz.",
    ],
    lab: {
      knob: "Şerit eni",
      min: 1,
      max: 5,
      start: 2,
      try: "Asıl kareyi üç birimde tut. Her şeridin eni iki katına çıktığında köşe kaç kat büyür?",
      run: (n) => {
        const a = 3 * 21,
          b = n * 21;
        return {
          result: `(3 + ${n})² = 9 + ${6 * n} + ${n * n} = ${(3 + n) ** 2}`,
          why: `İki mavi şeridin toplam alanı ${6 * n}. Sarı köşenin iki kenarı da ${n} olunca alanı ${n * n}.`,
          art:
            box(23, 16, a, a, teal, 0) +
            box(23 + a, 16, b, a, blue, 0) +
            box(23, 16 + a, a, b, blue, 0) +
            box(23 + a, 16 + a, b, b, gold, 0) +
            label(54, 55, "9", cream) +
            label(230, 55, "Asıl kare  9", teal, 22, "start") +
            label(230, 102, `İki şerit  ${6 * n}`, blue, 22, "start") +
            label(230, 149, `Köşe  ${n * n}`, ink, 22, "start"),
        };
      },
    },
    explore: [
      [
        1,
        "Yeşil karenin her kenarı 3 birim. Birer birim enindeki iki mavi şeridi ekledik. Sarı köşe 1 × 1 alan kaplıyor.",
      ],
      [
        2,
        "Mavi şeritlerin eni iki katına çıktı. Sarı köşenin de hem eni hem boyu iki katına çıktı. Alanı 2 × 2 = 4 oldu.",
      ],
      [
        4,
        "Şeritlerin enini yeniden ikiye katladık. Sarı köşe 4 × 4 = 16 birim kareye çıktı. Büyük karenin her kenarı 3 + 4 = 7.",
      ],
    ],
    terms: [
      [
        "x²",
        "“x kare” diye okunur. Kenarı x olan kareyi kaplayan alanı bulmak için x’i kendisiyle çarp.",
        "x squared",
      ],
      [
        "4x",
        "Burada her biri 2 birim eninde ve x birim uzunluğunda iki şeridin toplam alanı.",
        "four times x",
      ],
      [
        "(x + 2)²",
        "Önce x’e 2 ekle. Sonra çıkan uzunluğu kendisiyle çarp. Böylece köşesi tamamlanan karenin alanını bulursun.",
        "x plus two, all squared",
      ],
    ],
    uses: "Bir yazılımcı bu düzeni kullanarak ekrana yeni kenarlık eklendiğinde kaç piksel daha çizileceğini hesaplayabilir.",
    sources: [
      mt("Eski Babil ve denklemler", "HistTopics/Quadratic_etc_equations"),
      mw("İkinci derece denklem", "QuadraticEquation"),
    ],
  },
  {
    id: "cebir-polinom",
    title: "Polinomlar, çarpanlar ve kökler",
    year: 1591,
    when: "1591",
    level: 2,
    history:
      "François Viète, 1591’deki kitabında bilinen ve bilinmeyen miktarları harflerle temsil etti. Böylece her sayısal örneği ayrı çözmek yerine bir denklem ailesini aynı biçimde ele almak kolaylaştı.",
    ask: "Bir topun yerden yüksekliği ilk ve son anda sıfır. Hangi iki anda yere değdiğini formülden okuyabilir misin?",
    idea: "Sabit bir sayıya x, x², x³ gibi pozitif tam kuvvetlerin katlarını eklersen bir polinom elde edersin. Kök, sonucu sıfır yapan x değeridir. Bir çarpımın parçalarına çarpan deriz.",
    worked: [
      "Örnek modelde saniye t, yükseklik h olsun. h = t(6 − t). Yan yana yazmak çarpma demek.",
      "Parantezi açınca h = 6t − t² olur. Bu bir polinom.",
      "t = 0 ya da 6 − t = 0 olursa bir çarpan sıfırdır. Top, 0 ve 6. saniyelerde yerdedir.",
      "t = 2 için h = 2 × 4 = 8 birim.",
    ],
    lab: {
      knob: "Geçen saniye",
      min: 0,
      max: 6,
      start: 2,
      try: "Noktayı soldan sağa gezdir. İkinci saniyedeki yüksekliğe tekrar ne zaman gelirsin?",
      run: (n) => ({
        result: `${n} × (6 − ${n}) = ${n * (6 - n)}`,
        why:
          n === 3
            ? "İki çarpan da üç. Bu aralıkta en yüksek noktadasın."
            : `${6 - n}. saniyede aynı çarpanların yeri değişir, yükseklik aynı kalır.`,
        art:
          line(30, 157, 450, 157) +
          path("M60 157 Q240 -95 420 157", teal, 4) +
          dots(7, (i) => label(60 + i * 60, 185, i)) +
          line(60 + n * 60, 157, 60 + n * 60, 157 - n * (6 - n) * 14, blue) +
          circle(60 + n * 60, 157 - n * (6 - n) * 14, 10, red),
      }),
    },
    explore: [
      [
        2,
        "Topu gösteren nokta yükseliyor. Geçen süre 2, yere inene kadar kalan süre 4 saniye. Modelde yükseklik 2 × 4 = 8 birim.",
      ],
      [
        4,
        "Nokta şimdi iniş tarafında. Süreler yer değiştirdi. 4 × 2 de 8 ettiği için top aynı yükseklikten tekrar geçiyor.",
      ],
      [
        6,
        "Kalan süre sıfıra indi. 6 × 0 = 0. Nokta, ilk anda olduğu gibi yer çizgisine değiyor.",
      ],
    ],
    terms: [
      [
        "t ve h",
        "t geçen saniye sayısı, h ise topun o andaki yüksekliğidir.",
        "time t and height h",
      ],
      [
        "Çarpan",
        "Birbiriyle çarpılan sayılardan her biri. Burada geçen süre t ile kalan süre 6 − t çarpılıyor.",
        "factor",
      ],
      [
        "Polinom",
        "Bir sayıyı, o sayının karesini ve daha yüksek tam kuvvetlerini sabit sayılarla çarpıp toplayarak kurulan ifade.",
        "polynomial",
      ],
      [
        "Kök",
        "Sonucu sıfır yapan değer. Yükseklik için bunlar topun yere değdiği anlardır.",
        "root of a polynomial",
      ],
    ],
    uses: "Oyunlarda bir nesneyle zeminin buluşmasını ararken yüksekliği sıfır yapan gelecek zamanı seçebilirsin. Bu model hava direncini dışarıda bırakır.",
    sources: [mt("François Viète", "Viete")],
  },
  {
    id: "cebir-koklu",
    title: "Köklü ifadeleri sadeleştirme",
    year: 1525,
    when: "1525 · gösterim",
    level: 2,
    history:
      "Christoff Rudolff, Coss adlı kitabında karekök için √ işaretini kullandı ve köklü ifadelerle hesap örnekleri verdi. Karekök hesabı bu gösterimden çok daha eskidir.",
    ask: "Bir karonun alanı iki birim kare. Dört karoyu kare şeklinde dizersek tüm karenin kenarı kaç olur?",
    idea: "√2 pozitif olup karesi ikiye eşit sayıdır. Yeni karenin kenarında iki karo varsa uzunluk 2√2 olur. Sıfır ve pozitif sayılarda çarpımın karekökü, kareköklerin çarpımına eşittir.",
    worked: [
      "Toplam alan 4 × 2 = 8.",
      "Dolayısıyla büyük kenar √8 = √4 × √2 = 2√2.",
      "Denetle. (2√2)² = 4 × 2 = 8.",
      "Bu kural toplama için geçmez. √(9 + 16) = 5 iken √9 + √16 = 7.",
    ],
    lab: {
      knob: "Kenardaki karo",
      min: 1,
      max: 6,
      start: 2,
      try: "Kenar boyunca üç karo diz. Toplam alanın karekökünde hangi tam kare saklı?",
      run: (n) => {
        const w = 25;
        return {
          result: `√${2 * n * n} = ${n} × √2 ≈ ${fmt(n * Math.sqrt(2))}`,
          why: `${n * n} karo var. Tam kare olan ${n * n} kökten ${n} diye çıkar. ≈ işareti yuvarlanmış sonucu gösterir.`,
          art:
            dots(n * n, (i) =>
              box(
                30 + (i % n) * w,
                172 - (Math.floor(i / n) + 1) * w,
                w - 2,
                w - 2,
                Math.floor(i / n) === 0 ? blue : teal,
                2,
              ),
            ) +
            label(330, 80, `${n * n} karo`) +
            label(330, 130, `Kenar  ${n} × √2`, blue),
        };
      },
    },
    explore: [
      [
        1,
        "Tek mavi karonun alanı 2 birim kare. Kenarını kendisiyle çarpınca 2 bulmalıyız. O uzunluğa √2 diyoruz.",
      ],
      [
        2,
        "Altta iki mavi karo yan yana duruyor. İki sıra toplam dört karo eder. Alan 8, kenar ise iki karo uzunluğunda, yani 2 × √2.",
      ],
      [
        3,
        "Üç sırada dokuz karo var. Toplam alan 9 × 2 = 18. Alttaki üç mavi karo, √18’in neden 3 × √2 olduğunu gösteriyor.",
      ],
    ],
    terms: [
      [
        "√",
        "Karekök işareti. Alanı verilen karenin kenar uzunluğunu anlatır.",
        "square root sign",
      ],
      [
        "Tam kare",
        "Bir tam sayının kendisiyle çarpımı. Örneğin 3 × 3 = 9 olduğu için 9 bir tam karedir.",
        "perfect square",
      ],
      [
        "≈",
        "“Yaklaşık eşittir” diye okunur. √2 için 1,414 yazdığımızda uzunluğun yalnızca yaklaşık değerini veririz.",
        "approximately equal to",
      ],
    ],
    uses: "Kare piksellerde köşegen uzunluklarını karşılaştırmak için uzunlukların karelerini kullanabilir, son ana kadar yuvarlamayı erteleyebilirsin.",
    sources: [mt("Christoff Rudolff", "Rudolff")],
  },

  {
    id: "cebir-fonksiyon",
    title: "Fonksiyon, girdi ve çıktı",
    year: 1734,
    when: "1734 · f(x) yazımı",
    level: 2,
    history:
      "Euler 1734’te f(x) gösterimini kullandı. 1748’de analiz kitabını fonksiyon kavramı etrafında düzenledi. Zamanla tek bir hesap formülüne sığmayan kurallar da fonksiyon kavramına katıldı.",
    ask: "Bir bisikleti kiralamak için üç lira, her saat için ayrıca iki lira veriyorsun. Kaç lira ödersin?",
    idea: "Bir fonksiyon izin verilen her girdiye tam bir çıktı bağlayan kuraldır. Saat sayısı x, fiyat kuralı f olsun. f(x) ifadesi bu kurala x verdiğinde çıkan değerdir. Burada yalnız tam saatleri inceliyoruz.",
    worked: [
      "Bir kez üç lira öde. Her saat için iki lira daha ekle. f(x) = 2x + 3.",
      "Dört saat için f(4) = 2 × 4 + 3 = 11.",
      "Bir saat ekleyince f(5) = 13. Açılış ücretini bir kez saydık.",
    ],
    lab: {
      knob: "Saat",
      min: 0,
      max: 8,
      start: 4,
      try: "Sıfırı seç. Hiç süre geçmeden neden üç lira görüyorsun?",
      run: (n) => ({
        result: `f(${n}) = 2 × ${n} + 3 = ${2 * n + 3} TL`,
        why: `Sarı bölüm giriş ücretini gösterir. ${n} saat için mavi bölümde ${2 * n} lira birikti.`,
        art:
          label(240, 41, `${n} saat`) +
          box(28, 70, 66, 50, gold) +
          dots(n, (i) => box(94 + 44 * i, 70, 43, 50, blue)) +
          label(61, 103, "3") +
          dots(n, (i) => label(115 + 44 * i, 103, "2", cream)) +
          label(240, 167, `Toplam ${2 * n + 3} TL`, teal, 25),
      }),
    },
    explore: [
      [
        0,
        "Bisikleti şimdi aldın. Henüz bir saat geçmedi. Çizimde yalnız bir sarı kutu var. Kiralamayı başlatmanın bedeli 3 lira.",
      ],
      [
        1,
        "Bir saat geçti. Sarı kutunun yanına bir mavi kutu geldi. Başlangıçtaki 3 liraya 2 lira ekledik. Toplam 5 lira.",
      ],
      [
        4,
        "Dört mavi kutu 8 lira tutuyor. Sarı kutu hâlâ bir tane. Açılış ücretini bir kez ekliyoruz. Toplam 11 lira.",
      ],
    ],
    terms: [
      [
        "Girdi",
        "Hesaplamak için seçtiğimiz değer. Bu örnekte bisikleti kaç saat kullandığımız.",
        "input",
      ],
      [
        "Çıktı",
        "Kuralı çalıştırınca elde ettiğimiz sonuç. Burada ödenecek tutar.",
        "output",
      ],
      [
        "Fonksiyon",
        "İzin verilen her girdi için tek bir çıktı veren kural. Aynı süreyi girersen hep aynı fiyat çıkar.",
        "function",
      ],
      [
        "f(4)",
        "“f dört” diye okunur. f adını verdiğimiz fiyat kuralında saat sayısını 4 seç.",
        "f of four",
      ],
    ],
    uses: "Bir programda yalnız girdileriyle sonuç üreten bir işlevi denetlemek için örnek girdilere karşılık beklenen çıktıları yazabilirsin.",
    sources: [
      mt("Fonksiyon simgeleri", "Miller/mathsym/functions"),
      mt("Fonksiyon kavramı", "HistTopics/Functions"),
    ],
    link: 415,
  },
  {
    id: "cebir-ters",
    title: "Ters fonksiyon",
    year: 1816,
    when: "1816 · terim örneği",
    level: 2,
    history:
      "Lacroix’nın kitabının 1816 tarihli İngilizce çevirisinde üstel fonksiyon ve logaritma birbirinin tersi olarak anlatılır. Ters işlem düşüncesi daha eski. Bu tarih, terimin kullanıldığı bir örneği gösteriyor.",
    ask: "Bir makine sayıyı üçle çarpıp sonuca bir ekliyor. Çıkan 16 sayısından başlayarak ilk sayıyı geri bulabilir misin?",
    idea: "Ters fonksiyon çıkan değeri eski girdiye götürür. Bunun için iki farklı girdinin aynı çıktıya gitmemesi gerekir. f⁻¹ burada f kuralının tersidir. Bu simgeyi 1/f(x) kesriyle karıştırma.",
    worked: [
      "f(x) = 3x + 1. En son yapılan işi önce geri al. 16 − 1 = 15.",
      "Önceki çarpmayı tersine çevir. 15 ÷ 3 = 5.",
      "Yani f⁻¹(16) = 5. Doğrulama için f(5) = 16.",
      "Kare almada 2 ve −2 aynı 4 sonucunu verir. Bunları ayırmak için başlangıçta yalnız sıfır ve pozitif sayılara izin verebilirsin.",
    ],
    lab: {
      knob: "Girdi",
      min: 1,
      max: 10,
      start: 5,
      try: "Üstteki işlemleri izle. Altta aynı sayıya dönmek için uygulanan sırayı oku.",
      run: (n) => ({
        result: `(${3 * n + 1} − 1) ÷ 3 = ${n}`,
        why: "Önce son eklenen 1’i çıkardın. İlk sayının üç katı kaldı. Üçe bölünce başlangıca döndün.",
        art:
          dots(2, (i) =>
            dots(
              3,
              (j) =>
                circle(
                  50 + 190 * j,
                  50 + 100 * i,
                  29,
                  j === 0 ? teal : j === 1 ? blue : ink,
                ) +
                label(
                  50 + 190 * j,
                  58 + 100 * i,
                  [n, n * 3, 3 * n + 1][j],
                  cream,
                  23,
                ),
            ),
          ) +
          dots(
            2,
            (j) =>
              arrow(88 + j * 190, 50, 202 + j * 190) +
              arrow(202 + j * 190, 150, 88 + j * 190) +
              label(145 + 190 * j, 37, j ? "+ 1" : "× 3") +
              label(145 + 190 * j, 137, j ? "− 1" : "÷ 3"),
          ),
      }),
    },
    explore: [
      [
        1,
        "Üstte soldan başla. 1’i 3 ile çarpınca 3, bir ekleyince 4 bulursun. Alttaki oklar bu yolu geri izliyor.",
      ],
      [
        2,
        "Bu kez son sayı 7. Alt sırayı sağdan oku. Önce eklenen 1’i çıkar. Kalan 6’yı üçe bölünce yine 2’ye dönersin.",
      ],
      [
        5,
        "Üst sırada 5, 15 ve 16 var. Altta aynı duraklardan ters sırada geçiyorsun. 16 − 1 = 15 ve 15 ÷ 3 = 5.",
      ],
    ],
    terms: [
      [
        "f",
        "Sayıyı önce 3 ile çarpan, sonra 1 ekleyen kurala verdiğimiz ad.",
        "function f",
      ],
      [
        "f⁻¹",
        "“f’nin tersi” diye okunur. f’nin sonucunu alıp başlangıçtaki sayıyı bulur.",
        "inverse function",
      ],
      [
        "Ters işlem",
        "Bir işlemin etkisini geri alan işlem. Eklediğin 1’i çıkarmak, sonra 3 ile çarpmayı 3’e bölerek geri almak gibi.",
        "inverse operation",
      ],
    ],
    uses: "Bir dosyayı kayıpsız sıkıştırırken farklı dosyaları aynı çıktıya çeviremezsin. Aksi halde açarken hangisini geri getireceğini bilemezsin.",
    sources: [mt("Ters fonksiyon terimi", "Miller/mathword/i")],
  },
  {
    id: "cebir-ustel",
    title: "Üstel büyüme ve negatif üs",
    year: 1661,
    when: "1661",
    level: 2,
    history:
      "Huygens 1661’de her eşit aralıkta değeri aynı oranla değişen bir eğriyi inceledi. Onun logaritmik dediği eğriyi bugün üstel fonksiyonla anlatıyoruz.",
    ask: "Bir kâğıdı her seferinde ortadan ikiye katlıyorsun. Katman sayısı her defasında iki katına çıkıyor. Bir önceki adımı bulmak için ne yaparsın?",
    idea: "2 üzeri n ifadesinde ikiye taban, n’ye üs deriz. n pozitif tam sayıysa ikiyi n kez çarpan olarak yazarsın. Adımı bir geri almak ikiye bölmek demektir. Bu kuralı sıfırdan geriye de sürdürebiliriz.",
    worked: [
      "2³ = 8. Bir geri gel. 2² = 4.",
      "İkiye bölmeye devam et. 2¹ = 2 ve 2⁰ = 1.",
      "Bir adım daha geri gidersen 2⁻¹ = 1/2, sonra 2⁻² = 1/4 bulursun. Bunlar katman sayısı yerine bir bütünün kesirlerini anlatabilir.",
    ],
    lab: {
      knob: "Üs",
      min: -3,
      max: 5,
      start: 1,
      try: "Sıfırdan başlayıp her seferinde bir geri git. Sonuç sıfırın altına iner mi?",
      run: (n) => ({
        result: `2${superDigits(n)} = ${fmt(2 ** n)}`,
        why:
          n < 0
            ? `Bir bütünü ${2 ** -n} eş parçaya böldün. Sonuç pozitif kaldı.`
            : "Her yeni adım mevcut miktarın bir kopyasını daha eklediği için miktar iki katına çıkar.",
        art:
          cells(["⅛", "¼", "½", 1, 2, 4, 8, 16, 32], n + 3, 73) +
          dots(9, (i) =>
            label(51 + (420 * i) / 9, 55, i - 3, i - 3 === n ? teal : ink, 18),
          ) +
          label(240, 166, "Üstte üs, altta değer", muted, 19),
      }),
    },
    explore: [
      [
        0,
        "Üst sıradaki 0’ın altında 1 var. İkiyle çarpmaya başlamadan önce bir bütünümüz var.",
      ],
      [
        -1,
        "Bir kutu sola kaydık. Geri gitmek için bütünü ikiye böldük. ½ ile 0,5 aynı miktarı, yarımı gösterir.",
      ],
      [
        -2,
        "Bir kutu daha sola geldik. Yarımın yarısı bir çeyrek, yani 0,25. Üs eksi olsa da miktar sıfırdan büyük.",
      ],
    ],
    terms: [
      [
        "Taban",
        "Bu örnekte 2. Sağa attığın her adımda önceki değeri bu sayıyla çarparsın.",
        "base",
      ],
      [
        "Üs",
        "Tabanın sağ üstündeki küçük sayı. Burada 1’den başlayarak kaç adım gittiğini ve yönünü gösterir.",
        "exponent",
      ],
      [
        "2⁻²",
        "“İki üzeri eksi iki” diye okunur. 1’i önce 2’ye, çıkan yarımı da 2’ye böl.",
        "two to the negative second power",
      ],
    ],
    uses: "Her yeni açma kapama düğmesi toplam durum sayısını ikiye katlar. Beş anahtarın birlikte alabileceği durum sayısı 2⁵ = 32’dir.",
    sources: [mt("Üstel eğri ve e", "HistTopics/e")],
    link: 414,
  },
  {
    id: "cebir-logaritma",
    title: "Logaritma hangi üssü arar?",
    year: 1614,
    when: "1614",
    level: 2,
    history:
      "Napier uzun çarpımları kolaylaştıran logaritma çizelgesini 1614’te yayımladı. Onun ölçeği bugünkü iki tabanlı örnekten farklıydı. Bürgi de benzer bir fikri bağımsız geliştirdi.",
    ask: "Birden başlayıp her seferinde iki katına çıktın. 32’ye varmak için kaç defa ikiyle çarptın?",
    idea: "2⁵ = 32 işleminde sonucu biliyor ama üssü arıyorsan log₂(32) yazarsın. Bu, iki tabanında otuz ikinin logaritması diye okunur. log₂(x) = y ve 2ʸ = x aynı bilgiyi verir.",
    worked: [
      "1 → 2 → 4 → 8 → 16 → 32. Altı sayı ve arada beş geçiş var.",
      "O hâlde log₂(32) = 5. Tersine denetle. 2 × 2 × 2 × 2 × 2 = 32.",
      "Birden başlarsan bire varmak için hiç geçiş gerekmez. log₂(1) = 0.",
      "8 ile 16 arasındaki 12 için tam adım çıkmaz. log₂(12) yaklaşık 3,585 olur.",
    ],
    lab: {
      knob: "Ulaşılacak sayı",
      min: 1,
      max: 32,
      start: 8,
      try: "Önce 8, sonra 9, sonra 16 seç. Üs tam sayı olmadığında işaret nereye düşüyor?",
      run: (n) => {
        const y = Math.log2(n),
          a = Math.floor(y);
        return {
          result: `log₂(${n}) ${a === y ? "=" : "≈"} ${fmt(y)}`,
          why:
            y === a
              ? `1’den başla. İkiyle ${a} kez çarpınca ${n} elde edersin.`
              : `${2 ** a} ile ${2 ** (a + 1)} arasındasın. Aradığın üs de ${a} ile ${a + 1} arasındadır.`,
          art:
            label(223, 31, "Değer", teal, 19) +
            line(40, 102, 440, 102) +
            dots(
              6,
              (i) =>
                line(40 + 80 * i, 93, 40 + 80 * i, 111) +
                label(40 + 80 * i, 76, 2 ** i, teal) +
                label(40 + 80 * i, 141, i, blue),
            ) +
            circle(40 + 80 * y, 102, 10, red, cream) +
            label(225, 180, "Üs", blue, 19),
        };
      },
    },
    explore: [
      [
        8,
        "Üstte 1’den 8’e giderken 2 ve 4’ten geç. Üç kez ikiye katladın. 8’in altındaki 3, adımların sayısı.",
      ],
      [
        9,
        "Nokta 8’i aştı ama 16’ya varmadı. Üç katlama 8, dört katlama 16 verir. 9’a karşılık gelen üs 3 ile 4 arasında.",
      ],
      [
        16,
        "Üstteki 16’nın tam altında 4 var. 1’den dört kez ikiyle çarparak 16’ya gelirsin. Tersine log₂(16) sana bu 4’ü verir.",
      ],
    ],
    terms: [
      [
        "Üs",
        "2³ içinde küçük yazılan 3. Bu örnekte 2’yi üç kez çarpan olarak yazıyoruz. 2 × 2 × 2 = 8.",
        "exponent",
      ],
      [
        "Taban",
        "2³ içindeki 2. Katlama adımında hangi sayıyla çarpacağını gösterir.",
        "base",
      ],
      [
        "log₂(x)",
        "“İki tabanında x’in logaritması” diye okunur. 2’nin hangi kuvvetinin x’e eşit olduğunu verir.",
        "log base two of x",
      ],
      [
        "≈",
        "İşaretin sağında yuvarlanmış bir değer görüyorsun. Gerçek değer ona çok yakın.",
        "approximately equal to",
      ],
    ],
    uses: "Aramayı her soruda tam yarıya indirebiliyorsan 32 ihtimali beş evet-hayır sorusuyla bire indirebilirsin. Bu nedenle ikili aramanın adım sayısı logaritmayla büyür.",
    sources: [napier, mt("Jost Bürgi", "Burgi"), logSource],
    link: 414,
  },
  {
    id: "cebir-taban",
    title: "Logaritmada taban ve taban değiştirme",
    year: 1617,
    when: "1617",
    level: 2,
    history:
      "Briggs, Napier ile görüşmelerinin ardından 1617’de on tabanlı logaritma cetvelini yayımladı. 1624’te çok daha geniş bir cetvel hazırladı. Bugünkü taban değiştirme hesabını bu cetvel fikriyle okuyabiliriz.",
    ask: "1’den 64’e ulaşırken her adımda ikiyle mi, dörtle mi çarpmak daha az adım gerektirir?",
    idea: "Alttaki β (beta) tabanı gösterir. logᵦ(x), β’yı hangi üsse yükseltince x olur diye sorar. Sayı doğrusunda β pozitif ve 1’den farklı, x pozitiftir. Birin her kuvveti birdir. Pozitif tabanın hiçbir kuvveti sıfıra veya eksilere inmez.",
    worked: [
      "2⁶ = 64 ama 4³ = 64. log₂(64) = 6, log₄(64) = 3.",
      "Dörtle çarpmak, iki kez ikiyle çarpmakla aynı sonucu verir. Altı adımı ikişer grupla.",
      "Genel hesapta aynı tabanda ölçülen iki üssü bölersin. logᵦ(x) = log₁₀(x) / log₁₀(β).",
      "Örneğin log₄(64) için log₂(64) / log₂(4) = 6 / 2 = 3.",
    ],
    lab: {
      knob: "Taban",
      min: 2,
      max: 10,
      start: 4,
      try: "Tabanı 2, 4 ve 8 yap. Her birinde 64 için gereken üssü karşılaştır.",
      run: (n) => {
        const y = Math.log2(64) / Math.log2(n);
        return {
          result: `${n} tabanında log(64) ${Number.isInteger(y) ? "=" : "≈"} ${fmt(y)}`,
          why: `Bu tabanda bir adım yaklaşık ${fmt(Math.log2(n))} ikili adım eder. Altıyı bu değere böl.`,
          art:
            label(38, 32, "2 tabanında", teal, 20, "start") +
            box(38, 47, 396, 27, teal) +
            label(445, 70, "6", ink, 18) +
            label(38, 121, `${n} tabanında`, blue, 20, "start") +
            box(38, 134, 66 * y, 27, blue) +
            label(38, 189, `Üs  ${fmt(y)}`, ink, 17, "start"),
        };
      },
    },
    explore: [
      [
        2,
        "İki çubuk aynı uzunlukta. 1 → 2 → 4 → 8 → 16 → 32 → 64 yolunda altı kez 2 ile çarptık.",
      ],
      [
        4,
        "Mavi çubuk yarıya indi. 4 ile çarpmak iki kez 2 ile çarpmaya denk. Üç adımda 1 → 4 → 16 → 64 yolunu aldık.",
      ],
      [
        8,
        "Bir kez 8 ile çarpmak üç kez 2 ile çarpmaya denk. Mavi çubuk yeşilin üçte biri kadar. 8 × 8 = 64.",
      ],
    ],
    terms: [
      [
        "β",
        "Yunanca beta harfi. Burada bir adımda hangi sayıyla çarptığımızı, yani tabanı gösterir.",
        "base beta",
      ],
      [
        "logᵦ(64)",
        "64’ü elde etmek için β sayısının hangi üssü gerektiğini gösterir.",
        "log base beta of sixty-four",
      ],
      [
        "Taban değiştirme",
        "Aynı sonuca yeni bir çarpanla ulaşırken gereken üssü bulma. Yeni bir adım iki eski adımsa adım sayısı yarıya iner.",
        "change of base",
      ],
    ],
    uses: "Bir sayının kaç ikili basamak istediğini bulmak için pozitif tam sayının iki tabanındaki logaritmasını aşağı yuvarla ve bir ekle. 64 için yedi basamak gerekir.",
    sources: [briggs, napier, logSource],
    link: 419,
  },
  {
    id: "cebir-log-kurallari",
    title: "Logaritma kuralları ve hesap cetveli",
    year: 1623,
    when: "1623",
    level: 2,
    history:
      "Edmund Gunter, sayıların yerini logaritmalarıyla belirleyen bir cetveli 1623’te anlattı. Pergelle iki uzaklığı üst üste ekleyen denizciler, sayıların çarpımını bulabiliyordu.",
    ask: "Bir cetvelde 2’den 4’e kadar olan uzaklık 4’ten 8’e kadar olanla aynıysa cetvel nasıl çalışır?",
    idea: "a ve b pozitif olsun. Aynı tabanın kuvvetlerini çarpınca üsler toplanır. Logaritma o üsleri okuduğundan log(a × b) = log(a) + log(b). Bölmede logaritmalar çıkarılır. Kuvvetler için log(aⁿ) = n × log(a). Her satırda taban aynı kalır.",
    worked: [
      "8 × 4 = 2³ × 2² = 2⁵. Cetvelde üç adımın ucuna iki adım ekle.",
      "Beşinci adımda 32 yazıyor. Tersine 32 ÷ 4 için 5 − 2 = 3 adım, yani 8.",
      "8² için üç adımlık yolu iki kez geçersin. log₂(8²) = 6.",
      "Toplama kuralı çarpım içindir. log₂(4 + 4) = 3 iken log₂(4) + log₂(4) = 4.",
    ],
    lab: {
      knob: "Çarpan",
      min: 1,
      max: 16,
      start: 4,
      try: "Yeşil parça 4’e ulaşıyor. İkinci çarpanı ikiye katla ve mavi parçanın uzamasına bak.",
      run: (n) => {
        const end = 175 + 65 * Math.log2(n);
        return {
          result: `4 × ${n} = ${4 * n}`,
          why: `İlk uzaklık 2 adım. İkinci uzaklık yaklaşık ${fmt(Math.log2(n))} adım. Birleştirince cetvelde ${4 * n} sayısına vardın.`,
          art:
            dots(
              7,
              (i) =>
                label(45 + 65 * i, 50, 2 ** i) +
                line(45 + 65 * i, 63, 45 + 65 * i, 103, muted, 2),
            ) +
            line(45, 83, 175, 83, teal, 10) +
            line(175, 83, end, 83, blue, 10) +
            circle(end, 83, 10, red, cream) +
            label(240, 153, `2 + log₂(${n}) = log₂(${4 * n})`, ink, 23),
        };
      },
    },
    explore: [
      [
        1,
        "Yeşil çizgide 1’den 4’e iki aralık var. 1 ile çarpmak sayıyı değiştirmedi. Kırmızı nokta 4’te kaldı.",
      ],
      [
        2,
        "Mavi çizgi bir aralık uzadı. Her aralıkta değer iki katına çıktığı için 4’ten 8’e geldik. Toplam üç aralık var.",
      ],
      [
        4,
        "Mavi çizgi iki aralık uzunluğunda. 4’ü iki kez ikiye katlayınca 16 oluyor. İki yeşil ve iki mavi aralık toplam dört ediyor.",
      ],
    ],
    terms: [
      [
        "Çarpan",
        "Çarpma işleminde kullandığın sayılardan biri. İlk çarpan 4, ikincisini sen seçersin.",
        "factor",
      ],
      [
        "Logaritmik cetvel",
        "Üzerinde eşit uzunlukta ilerledikçe sayının hep aynı katına çıktığı cetvel. Burada her aralık değeri iki katına çıkarır.",
        "logarithmic scale",
      ],
      [
        "log₂(4) + log₂(2)",
        "1’den 4’e iki aralık, sonra 2 ile çarpmak için bir aralık daha git. Toplam 3 aralık sonunda 8’e varırsın.",
        "sum of two base-two logarithms",
      ],
    ],
    uses: "Bir öğrenme modelinde çok sayıda küçük olasılığın çarpımı bilgisayarda sıfıra yuvarlanabilir. Pozitif olasılıkların logaritmalarını toplamak karşılaştırmayı korur.",
    sources: [
      mt("Gunter cetveli", "Gunter"),
      mt("Hesap cetveli", "Oughtred"),
      logSource,
    ],
    link: 414,
  },

  {
    id: "cebir-karmasik",
    title: "Karmaşık sayılar ve sanal birim i",
    year: 1545,
    when: "1545 ve 1572",
    level: 2,
    history:
      "Cardano, 1545’te yayımladığı Ars Magna’da negatif sayıların karekökleriyle karşılaştı. Bombelli 1572’de yayımlanan Cebir kitabında bu niceliklerle tutarlı hesaplar yaptı. Bugün kullandığımız i harfi daha sonra geldi.",
    ask: "Toplamı dört, çarpımı beş olan iki sayı bulabilir misin? İkiden iki yana eşit uzaklaşmayı dene.",
    idea: "Sayı doğrusundakilere gerçek sayı deriz. Hiçbirinin karesi negatif olamaz. i² = −1 kuralını sağlayan yeni bir birim tanımlayalım. a ve b gerçekse a + bi bir karmaşık sayıdır. a gerçek kısım, b sanal kısımdır.",
    worked: [
      "İki sayı 2 + t ve 2 − t olsun. Toplamları dört.",
      "Çarpımları 4 − 2t + 2t − t² = 4 − t². Beşe ulaşmak için t² = −1 gerekir.",
      "t yerine i koy. 2 + i ile 2 − i’nin toplamı 4, çarpımı 4 − i² = 5.",
      "Gerçek kısmı aynı, sanal kısımları birbirinin eksisi olan bu iki sayıya eşlenik deriz.",
    ],
    lab: {
      knob: "Sanal kısmın büyüklüğü",
      min: 0,
      max: 6,
      start: 1,
      try: "İki rengin uzunluğunu eşit artır. Toplam sabitken çarpım nasıl değişiyor?",
      run: (n) => ({
        result: `Toplam 4, çarpım 4 + ${n * n} = ${4 + n * n}`,
        why: n
          ? `+${n}i ve −${n}i toplamda silinir. Çarpımda i² yerine −1 yazılır ve iki eksi artı olur.`
          : "İki sayı da gerçek ve ikisi de 2. Çarpım 4.",
        art:
          line(240, 27, 240, 135, muted, 2) +
          box(240, 47, 32 * n, 30, teal) +
          box(240 - 32 * n, 87, 32 * n, 30, blue) +
          label(348, 32, complex(2, n), teal) +
          label(132, 70, complex(2, -n), blue) +
          label(240, 171, `(${complex(2, n)}) + (${complex(2, -n)}) = 4`),
      }),
    },
    explore: [
      [
        0,
        "İki tarafta da 2 yazıyor. Renkli şerit yok. Bu iki sayıyı toplarsan 4, çarparsan yine 4 elde edersin.",
      ],
      [
        1,
        "Yeşil şerit +i, mavi şerit −i kadar uzandı. Toplayınca birbirlerini götürürler. Çarptığımızda ise −i² = 1 eklenir.",
      ],
      [
        2,
        "Şeritlerin boyu iki katına çıktı. İkisini de çarptığımız için eklenen miktar 2 × 2 = 4 oldu. Toplam hâlâ 4, çarpım 8.",
      ],
    ],
    terms: [
      [
        "i",
        "Kendisiyle çarpınca −1 veren bir sayı tanımlıyor, adına sanal birim diyoruz.",
        "imaginary unit",
      ],
      [
        "2 + 2i",
        "İlk 2 gerçek kısım. i’nin önündeki 2 ise kaç sanal birim eklediğimizi söyler.",
        "two plus two i",
      ],
      [
        "Eşlenik",
        "Sanal kısmın işaretini çevirince elde ettiğin sayı. 2 + i’nin eşleniği 2 − i.",
        "complex conjugate",
      ],
    ],
    uses: "Ses çözümlemesinde gerçek bir ses kaydındaki karşılıklı frekansların karmaşık katsayıları eşleniktir. Böyle eşleri topladığında sanal kısımlar silinir.",
    sources: [
      mt("Girolamo Cardano", "Cardan"),
      mt("Rafael Bombelli", "Bombelli"),
    ],
    link: 412,
  },
  {
    id: "cebir-i-kuvvet",
    title: "i’nin kuvvetleri ve dört adımlı döngü",
    year: 1777,
    when: "1777 · sunum",
    level: 2,
    history:
      "Euler, 1777’de sunduğu ve 1794’te basılan bir metinde sanal birim için i harfini kullandı. Kısa gösterim, aynı birimle peş peşe çarpmayı kolayca izlememizi sağlar.",
    ask: "Bir ekran her dokunuşta gösterdiği sayıyı i ile çarpıyor. Başlangıçta 1 görüyorsan yüzüncü dokunuşta ne görürsün?",
    idea: "i’nin her yeni kuvveti, önceki kuvveti bir kez daha i ile çarpar. Aynı değere geri dönersen bundan sonraki adımlar da aynı sırayla tekrarlanır.",
    worked: [
      "i⁰ = 1 ve i¹ = i.",
      "i² = −1 olduğundan i³ = −i.",
      "i⁴ = (−i) × i = −i² = 1. Döngü dört adımda kapandı.",
      "100 = 25 × 4. Yirmi beş tam tur attın. Sonuç yine 1.",
    ],
    lab: {
      knob: "Çarpma sayısı",
      min: 0,
      max: 20,
      start: 3,
      try: "Üssü 3’ten 7’ye, sonra 11’e getir. İşaret her seferinde hangi kutuya döner?",
      run: (n) => {
        const cycle = ["1", "i", "−1", "−i"],
          k = n % 4;
        return {
          result: `i${superDigits(n)} = ${cycle[k]}`,
          why: `${n} çarpmada ${Math.floor(n / 4)} tam tur, ardından ${k} adım var. Sonucu belirleyen, tam turlardan sonra kalan adımlardır.`,
          art:
            dots(4, (i) =>
              label(
                79 + 105 * i,
                52,
                `i${superDigits(n - k + i)}`,
                i === k ? teal : ink,
              ),
            ) +
            cells(cycle, k) +
            path("M394 133V157H79V136M71 144L79 136L87 144", blue, 3),
        };
      },
    },
    explore: [
      [
        1,
        "1 ile başlamıştık. Bir kere i ile çarpınca ikinci kutudaki i’ye geldik. Üstteki küçük 1, bir çarpma yaptığımızı söylüyor.",
      ],
      [
        2,
        "Bir kutu sağa kaydık. i’yi bir kez daha i ile çarptık. Bu iki i’nin çarpımı, seçtiğimiz kurala göre −1.",
      ],
      [
        4,
        "−1’den −i’ye, oradan 1’e geldik. Çünkü −i × i = −(−1) = 1. Mavi ok, dört çarpmada ilk kutuya geri döndüğümüzü gösteriyor.",
      ],
    ],
    terms: [
      [
        "i²",
        "“i kare” diye okunur. i ile i’nin çarpımıdır. Bu çarpım tanım gereği −1 eder.",
        "i squared",
      ],
      [
        "Döngü",
        "Başa dönünce aynı sırayla tekrar eden adımlar. Burada dört kutu bir tur ediyor.",
        "cycle",
      ],
      [
        "i⁰",
        "Hiç çarpma yapmadığımızdaki başlangıç değeri 1.",
        "i to the zeroth power",
      ],
    ],
    uses: "Bir programda döngünün uzunluğu belliyse tüm adımları tek tek hesaplamak yerine bölmeden kalana bakabilirsin.",
    sources: [mt("Sanal birim simgesi", "Miller/mathsym/constants")],
  },
  {
    id: "cebir-duzlem",
    title: "Karmaşık düzlem ve mutlak değer",
    year: 1799,
    when: "1799",
    level: 2,
    history:
      "Haritacı Caspar Wessel’in 1799’da basılan çalışması karmaşık sayıları bir düzlemdeki yönlü uzunluklarla ilişkilendirdi. Bu çizimler bugün Argand diyagramı adıyla da bilinir.",
    ask: "Bir robot üç adım sağa ve dört adım yukarı gidiyor. Başladığı yerden kuş uçuşu ne kadar uzaklaştı?",
    idea: "a + bi sayısını bir nokta gibi çiz. Sıfırdan sağa a, yukarı b adım git. Negatif değerler ters yöne götürür. Noktanın sıfıra uzaklığına mutlak değer veya modül deriz ve |a + bi| yazarız.",
    worked: [
      "Robotun konumu 3 + 4i. Yatay ve dikey yollar dik üçgenin iki kısa kenarı.",
      "Pisagor kuralına göre karşı kenarın karesi kısa kenarların kareleri toplamıdır. 3² + 4² = 9 + 16 = 25.",
      "Uzaklık √25 = 5. Yürüdüğü yol ise 3 + 4 = 7 adımdı.",
    ],
    lab: {
      knob: "Dikey adım",
      min: -4,
      max: 4,
      start: 4,
      try: "4’ten −4’e geç. Konumun hangi bileşeni değişti, uzaklık değişti mi?",
      run: (n) => {
        const d = Math.sqrt(9 + n * n);
        return {
          result: `|${complex(3, n)}| = √${9 + n * n} ${Number.isInteger(d) ? "=" : "≈"} ${fmt(d)}`,
          why: `Dikey değişim ${n}. Karesi ${n * n}. Sıfırdan uzaklığı bulmak için yatay değişimin karesi olan 9’u ekleyip kök aldın.`,
          art:
            plane() +
            line(104, 100, 167, 100, blue, 4) +
            line(167, 100, 167, 100 - 21 * n, red, 4) +
            vector(3, n) +
            label(336, 54, "Yatay  3", blue) +
            label(336, 103, `Dikey  ${n}`, red) +
            label(336, 154, `Uzaklık  ${fmt(d)}`, teal),
        };
      },
    },
    explore: [
      [
        0,
        "Çizgilerin kesiştiği yerden üç kare sağa git. Yukarı ya da aşağı hareket yok. Bu yüzden kuş uçuşu uzaklık da 3.",
      ],
      [
        4,
        "Şimdi üç kare sağa, dört kare yukarı git. Yeşil çizgi köşeyi kesiyor. Uzunluğu 5 çünkü 3 × 3 + 4 × 4 = 5 × 5.",
      ],
      [
        -4,
        "Kırmızı çizgi bu kez aşağı iniyor. Üçgen ters döndü ama kenarları aynı uzunlukta. 3 − 4i de başlangıçtan 5 birim uzakta.",
      ],
    ],
    terms: [
      [
        "Düzlem",
        "Enine ve boyuna gidebildiğin düz yüzey. Kareli bir kâğıt gibi düşünebilirsin.",
        "complex plane",
      ],
      [
        "3 + 4i",
        "Sıfırdan başlayıp üç birim sağa ve dört birim yukarı gidince ulaştığın noktanın sayısı.",
        "three plus four i",
      ],
      [
        "|3 + 4i|",
        "İki dik çizgi, aralarındaki sayının sıfıra uzaklığını gösterir. Bu uzaklığa mutlak değer denir.",
        "modulus of three plus four i",
      ],
    ],
    uses: "Bir sinyalin birbirine dik iki bileşeninden toplam genliğini, yani büyüklüğünü, bu uzaklıkla hesaplayabilirsin.",
    sources: [
      mt("Caspar Wessel", "Wessel"),
      mt("Jean-Robert Argand", "Argand"),
    ],
  },
  {
    id: "cebir-carpim",
    title: "Karmaşık çarpım ve döndürme",
    year: 1806,
    when: "1806",
    level: 3,
    history:
      "Argand 1806’da karmaşık sayıların geometrik anlamı üzerine bir metin hazırladı. Az sayıda kopya dolaştı. Çalışma daha sonra Fransızca matematik dergilerinde tartışıldı.",
    ask: "Ekranda sağa iki, yukarı bir birim uzanan bir oku saat yönünün tersine çeyrek tur nasıl çevirirsin?",
    idea: "Çarpımı açarken her terimi diğer parantezdeki her terimle çarp. i² yerine −1 yaz. Özellikle (a + bi)i = −b + ai olur. Yatay ve dikey değerler yer değiştirir, eski dikey değerin işareti döner.",
    worked: [
      "İlk konum 2 + i. i ile çarpınca 2i + i² = −1 + 2i gelir.",
      "Tekrar i ile çarp. −i + 2i² = −2 − i. Artık ters yöne bakıyorsun.",
      "Kuralı başka çarpanla dene. (2 + i)(1 + i) = 2 + 2i + i + i² = 1 + 3i.",
    ],
    lab: {
      knob: "Çeyrek tur",
      min: 0,
      max: 8,
      start: 1,
      try: "İki, sonra dört çeyrek tur döndür. Uç noktanın çemberden ayrılıp ayrılmadığını kontrol et.",
      run: (n) => {
        const [x, y] = turn(n),
          a = 2 * x - y,
          b = x + 2 * y;
        return {
          result: `(2 + i) × i${superDigits(n)} = ${complex(a, b)}`,
          why: `Yeni yatay değer ${a}, dikey değer ${b}. Karelerinin toplamı hep 5. i ile çarpmak uzunluğu korur.`,
          art:
            plane() +
            circle(104, 100, Math.sqrt(5) * 21, "none", muted, 1.5) +
            vector(2, 1, red) +
            vector(a, b) +
            label(340, 58, "İlk konum  2 + i", red) +
            label(340, 104, `Son  ${complex(a, b)}`, teal) +
            label(340, 150, `Dönüş  ${90 * n}°`),
        };
      },
    },
    explore: [
      [
        1,
        "Kırmızı uç iki kare sağda ve bir kare yukarıda. i ile çarpınca sağ yön yukarıya, yukarı yön sola döndü. Yeni konum −1 + 2i.",
      ],
      [
        2,
        "Yeşil uç şimdi kırmızının tam karşısında. İki kez i ile çarpmak −1 ile çarpmaya denk. İki yön de tersine döndü.",
      ],
      [
        4,
        "Yeşil uç kırmızı ucun üstüne geldi. Dört çeyrek tur bir tam tur yapar. Uç, dönüş boyunca aynı çemberde kaldı.",
      ],
    ],
    terms: [
      [
        "Çeyrek tur",
        "Tam dönüşün dört eşit parçasından biri. Sağa bakan bir ok saatin tersine çeyrek tur dönünce yukarı bakar.",
        "quarter turn",
      ],
      [
        "90°",
        "“Doksan derece” diye okunur. Çeyrek turun açı ölçüsüdür.",
        "ninety degrees",
      ],
      [
        "i ile çarpmak",
        "Oku, boyunu koruyarak saatin tersine çeyrek tur döndürmek. Dönme merkezi çizgilerin kesiştiği noktadır.",
        "multiplication by i",
      ],
    ],
    uses: "Bir şeklin her köşesini i ile çarpınca şekil sıfır etrafında döner. Ekranın dikey ekseni aşağı doğru büyüyorsa çizime geçerken işareti değiştir.",
    sources: [
      mt("Argand ve geometrik yorum", "Argand"),
      mt("Wessel", "Wessel"),
    ],
  },
  {
    id: "cebir-euler",
    title: "Euler formülü ve karmaşık üstel",
    year: 1748,
    when: "1748",
    level: 3,
    history:
      "Euler, 1748’de Cotes’un daha önce bulduğu bağıntıya denk bir formülle üstel fonksiyonu sinüs ve kosinüse bağladı. Aşağıda onun bağıntısını bugünkü gösterimle kullanıyoruz.",
    ask: "Çeyrek turu i ile yapabiliyorsak bir okun yönünü sekizde bir tur değiştiren sayıyı nasıl buluruz?",
    idea: "Yarıçapı 1 olan çemberde sağdan başla. Saatin tersine gittiğin yayın uzunluğu, θ (teta) açısının radyan ölçüsüdür. Yarım tur π ≈ 3,142. Yatay konum cos θ (kosinüs), dikey konum sin θ (sinüs).",
    worked: [
      "e yaklaşık 2,718 olan doğal üstel tabandır. Euler formülü e^(iθ) = cos θ + i sin θ der. ^ üs işaretidir.",
      "Sekizde bir tur için θ = π/4. Yatay ve dikey konumlar eşit, ikisine de a de.",
      "a² + a² = 1 olduğu için a = √2/2. Çarpanımız (1 + i)/√2.",
      "İki kez uygula. (1 + i)² / 2 = (1 + 2i − 1) / 2 = i. Çeyrek turu bulduk.",
      "Yarım turda konum −1. Böylece e^(iπ) + 1 = 0.",
    ],
    lab: {
      knob: "Sekizde bir tur",
      min: 0,
      max: 8,
      start: 1,
      try: "Dört adımda e^(iπ) değerini gör. Sekiz adımda başladığın yere dönebildin mi?",
      run: (n) => {
        const a = (n * Math.PI) / 4,
          x = Math.cos(a),
          y = Math.sin(a),
          t = ["0", "π/4", "π/2", "3π/4", "π", "5π/4", "3π/2", "7π/4", "2π"][n],
          c = Number(x.toFixed(3)) || 0,
          s = Number(y.toFixed(3)) || 0,
          X = 110 + 75 * x,
          Y = 100 - 75 * y;
        return {
          result: `θ = ${t}    cos θ ${n % 2 ? "≈" : "="} ${fmt(c)}    sin θ ${n % 2 ? "≈" : "="} ${fmt(s)}`,
          why: `Yatay bileşen ${fmt(c)}, dikey bileşen ${fmt(s)}. ${n % 2 ? "Gösterimde yuvarlama var. " : ""}Çember üzerindeki noktanın sıfıra uzaklığı 1.`,
          art:
            circle(110, 100, 75, "none", muted) +
            line(18, 100, 202, 100, ink, 1.5) +
            line(110, 9, 110, 191, ink, 1.5) +
            line(110, 100, X, 100, blue, 6) +
            line(X, 100, X, Y, red, 6) +
            line(110, 100, X, Y, teal, 3) +
            circle(X, Y, 7, teal, cream) +
            label(340, 54, `θ = ${t}`) +
            label(340, 106, `cos θ  ${fmt(c)}`, blue) +
            label(340, 156, `sin θ  ${fmt(s)}`, red),
        };
      },
    },
    explore: [
      [
        1,
        "Çemberin sağ ucundan sekizde bir tur ilerledik. Sağ uç ile tepe arasındaki yayın ortasındayız. Mavi ve kırmızı kenarlar eşit.",
      ],
      [
        2,
        "İki adımda tepeye geldik. Nokta tam merkezin üstünde. Bu yüzden yatay uzaklık 0, yukarı yöndeki uzaklık 1. Sayımız i.",
      ],
      [
        4,
        "Yarım turda sol uca ulaştık. Merkezden bir birim solda, aynı yükseklikteyiz. Bu noktadaki sayı −1. Yani e^(iπ) = −1.",
      ],
    ],
    terms: [
      [
        "θ",
        "“Teta” diye okunur. Başlangıç yönünden ne kadar döndüğümüzü anlatan açıya bu adı verdik.",
        "angle theta",
      ],
      [
        "π",
        "“Pi” diye okunur. Yarıçapı 1 olan çemberin yarısını izlersen yaklaşık 3,14 birim yol alırsın. Bu uzunluk π’dir.",
        "pi",
      ],
      [
        "cos θ ve sin θ",
        "Noktanın merkeze göre yatay ve dikey konumları. İlkini sağa, ikincisini yukarı doğru artacak şekilde ölçüyoruz.",
        "cosine and sine of theta",
      ],
      [
        "e^(iθ)",
        "“e üzeri i teta” diye okunur. Çemberde θ kadar döndüğünde ulaştığın karmaşık sayıyı verir.",
        "e to the power of i theta",
      ],
    ],
    uses: "Bir ses sinyalini farklı hızlarda dönen sayıların toplamı olarak incelemek Fourier analizinin temelidir. Hangi hızın baskın olduğunu ölçerek notaları ayırabilirsin.",
    sources: [trigSource, mt("Doğal üstel taban", "HistTopics/e")],
    link: 426,
  },

  {
    id: "cebir-mod",
    title: "Modüler aritmetik ve kalan sınıfları",
    year: 1801,
    when: "1801 · denklik işareti",
    level: 2,
    history:
      "Gauss, 1801’de yayımladığı Disquisitiones Arithmeticae’de aynı kalanı veren sayıları ≡ işaretiyle gösterdi. Saat hesabı, bu kavramı somutlaştırmak için kullandığımız bir örnektir.",
    ask: "Saat 10’da çıkan bir tren 17 saat sonra varıyor. On iki saatlik kadranda akrep hangi sayıyı gösterir?",
    idea: "Modül, kaç adımda başa döndüğünü söyler. 12’ye bölümde aynı kalanı veren sayılar aynı noktaya düşer. 15 ≡ 3 (mod 12) ifadesi, 15 ve 3’ün farkı 12’nin katı demektir. Kadranda 12 yerine 0 yazalım.",
    worked: [
      "Başladığın 10’a geçen 17 saati ekle. 27 buldun.",
      "27 = 2 × 12 + 3. İki tam turu çıkarınca kadranda 3 kaldı.",
      "Geriye de gidebilirsin. 0’dan bir önceki yer 11. Böylece −1 ≡ 11 (mod 12).",
    ],
    lab: {
      knob: "Saat farkı",
      min: -12,
      max: 24,
      start: 17,
      try: "10’dan başlayarak önce 5, sonra 17 saat ileri git. İki sonuç neden aynı?",
      run: (n) => {
        const r = (22 + n) % 12,
          a = (r * Math.PI) / 6;
        return {
          result: `10 ${signed(n)} ≡ ${r} (mod 12)`,
          why: `${10 + n} ile ${r} arasındaki fark ${10 + n - r}. Bu fark 12’nin tam ${Math.floor((10 + n) / 12)} katı.`,
          art:
            circle(110, 100, 60, "none", muted, 2) +
            dots(12, (i) =>
              label(
                110 + 80 * Math.sin((i * Math.PI) / 6),
                106 - 80 * Math.cos((i * Math.PI) / 6),
                i,
                i === r ? red : ink,
                17,
              ),
            ) +
            line(110, 100, 110 - 30 * Math.sqrt(3), 70, blue, 5) +
            line(
              110,
              100,
              110 + 60 * Math.sin(a),
              100 - 60 * Math.cos(a),
              red,
              5,
            ) +
            circle(110, 100, 6, ink) +
            label(334, 56, "Başlangıç  10", blue) +
            label(334, 106, `Fark  ${signed(n)}`) +
            label(334, 156, `Varış  ${r}`, red),
        };
      },
    },
    explore: [
      [
        2,
        "Mavi ibre 10’da. İki saat ileri giderken 11’i geçip tepedeki 0’a geldik. Her 12 saatte bir saymaya baştan başlıyoruz.",
      ],
      [
        5,
        "Kırmızı ibre üç saat daha ilerleyip 3’e vardı. Başlangıca 5 ekleyince 15 eder. Bir tam turu çıkarınca 15 − 12 = 3 kalır.",
      ],
      [
        17,
        "Bu kez 12 saat daha ekledik. İbre tam bir tur fazladan attı ve yine 3’e geldi. 27 ile 15 aynı yeri gösteriyor.",
      ],
    ],
    terms: [
      [
        "Kadran",
        "Saatin, üzerinde sayılar olan yüzü. Burada 12’nin yerine 0 yazdık.",
        "clock face",
      ],
      [
        "mod 12",
        "12’ye böldüğünde kalan sayıya bak. Bu sayı, tam turlardan sonra kaç saat ilerlediğini gösteriyor.",
        "modulo twelve",
      ],
      [
        "≡",
        "Denklik işareti. 15 ≡ 3 (mod 12), 15 ve 3’ün 12’ye bölümünde aynı kalanı verdiğini anlatır.",
        "congruence sign",
      ],
    ],
    uses: "Sonundan sonra tekrar başa dönen bir bellekte 12 yer varsa 11. yerden sonraki konumu (11 + 1) mod 12 = 0 diye hesaplayabilirsin.",
    sources: [
      mt("Gauss ve denklik simgesi", "Miller/mathsym/nth"),
      mw("Denklik", "Congruence"),
    ],
    link: 422,
  },
  {
    id: "cebir-fermat",
    title: "Asallar ve Fermat’nın küçük teoremi",
    year: 1640,
    when: "1640 · önerme",
    level: 3,
    history:
      "Fermat 1640’ta asal sayılarla kuvvetler arasındaki bu ilişkiyi ortaya koydu ve ispatını paylaşmadı. Leibniz’in yayımlanmamış bir ispatı bilinir. Euler de 18. yüzyılda bir ispat verdi. Bu, Fermat’nın Son Teoremi’nden farklı bir sonuçtur.",
    ask: "Bir çemberde yedi yer var. Başlangıç noktası 0. İkişer sayarak tüm yerlere basmadan başa dönebilir misin?",
    idea: "Birden büyük, yalnız bire ve kendine tam bölünen doğal sayı asaldır. ^ işareti üs almayı gösterir. p asal ve a tam sayısı p’ye tam bölünmüyorsa a^(p−1) ≡ 1 (mod p). Üs p’den bir eksiktir. Örneğin neden 2⁶ bu kuralı izliyor?",
    worked: [
      "1, 2, 3, 4, 5, 6 sayılarını ikiyle çarp ve yediye bölümden kalanları sırala. 2, 4, 6, 1, 3, 5.",
      "Aynı sayılar başka sırada. Çarpımları da aynı kalanı verir. İlk çarpıma M dersek yeni çarpım 2⁶ × M.",
      "M = 720, yediye bölümde 6 kalır. 6 × 6 ≡ 1 olduğundan eşit kalanlı iki çarpımı da 6 ile çarparak M’yi kaldırabilirsin.",
      "Geriye 2⁶ ≡ 1 kalır. Denetle. 64 = 9 × 7 + 1.",
      "Genelinde aynı kalan iki kez gelseydi p, a ile iki farklı sıra numarasının farkının çarpımını bölerdi. Asal p ikisini de bölmediğinden bu imkânsızdır.",
    ],
    lab: {
      knob: "Adım uzunluğu",
      min: 1,
      max: 6,
      start: 2,
      try: "Adım uzunluğunu değiştir. Alt sırada bir kalan iki kez görünüyor mu?",
      run: (n) => {
        const vals = Array.from({ length: 6 }, (_, i) => (n * (i + 1)) % 7);
        return {
          result: `${n}⁶ = ${n ** 6} ≡ 1 (mod 7)`,
          why: "Üstte adım sayısı, altta varılan yer var. Sıra değişebilir. Altta 1’den 6’ya her sayı tam bir kez bulunur.",
          art:
            cells([1, 2, 3, 4, 5, 6], -1, 12) +
            cells(vals, vals.indexOf(1), 139) +
            dots(
              6,
              (i) =>
                line(62 + 70 * i, 68, 62 + 70 * i, 131, blue, 2) +
                circle(62 + i * 70, 99, 21, blue) +
                label(62 + i * 70, 106, `×${n}`, cream, 17),
            ),
        };
      },
    },
    explore: [
      [
        1,
        "Üstteki sayıları 1 ile çarptık. Hepsi 7’den küçük olduğu için alt sırada aynı sayıları görüyorsun. Yeşil kutu ilk sırada.",
      ],
      [
        2,
        "İkişer ilerle. 2, 4, 6’dan sonra 8’e geldik. 8’den 7’yi çıkarınca 1 kalıyor. Bu yüzden yeşil kutu dördüncü adımda.",
      ],
      [
        3,
        "Beş adımda 3 × 5 = 15. Yine 1 kaldı. Alttaki sayıların yalnız yerleri değişti. 3⁶ = 729’u da 7’ye bölersen 1 artar.",
      ],
    ],
    terms: [
      [
        "Asal sayı",
        "1’den büyük, yalnızca 1’e ve kendine kalansız bölünebilen doğal sayı. Burada 7’yi kullanıyoruz.",
        "prime number",
      ],
      [
        "Kalan",
        "Tam yedilik gruplar yaptıktan sonra elde kalan miktar. 15’te iki yedilik ve bir artan vardır.",
        "remainder",
      ],
      [
        "3⁶",
        "“Üç üzeri altı” diye okunur. Altı tane 3’ü yan yana yazıp çarp. Burada 6’yı, asal sayı 7’den bir çıkararak bulduk.",
        "three to the sixth power",
      ],
    ],
    uses: "Bu sınamayı geçmek asallığı kanıtlamaz. Örneğin 2³⁴⁰ sayısının 341’e bölümünde kalan 1 olsa da 341 = 11 × 31. Böyle örnekler daha güçlü asallık sınamalarını gerekli kılar.",
    sources: [
      [
        "Britannica · Fermat’nın küçük teoremi",
        "https://www.britannica.com/science/Fermats-theorem",
      ],
      [
        "PrimePages · İspat tarihi",
        "https://t5k.org/glossary/page.php?sort=FermatsLittleTheorem",
      ],
      mt("Asal sayılar", "HistTopics/Prime_numbers"),
    ],
  },
  {
    id: "cebir-grup",
    title: "Grup ve simetri",
    year: 1854,
    when: "1854",
    level: 3,
    history:
      "Cayley 1854’te iki çalışmasında grupları soyut biçimde ele aldı. Böylece farklı nesneler üzerinde çalışan işlemlerin aynı yapıyı izleyip izlemediği sorusunu sormak kolaylaştı.",
    ask: "Bir kare kartın sağ üst köşesini işaretle. Kartı döndürdükten sonra dış kenarlar masadaki eski izlerine tam olarak hangi açılarda oturur?",
    idea: "Bir grup, bir öğe kümesi ve onları birleştiren bir işlemdir. Sonuç kümede kalır. Üç öğeyi sırayı bozmadan farklı gruplayabilirsin. Hiçbir şeyi değiştirmeyen birim ve her öğenin etkisini geri alan bir ters bulunur.",
    worked: [
      "Karenin merkez çevresindeki dönüşleri 0, 1, 2, 3 çeyrek turdur. Dördüncüde başa döneriz.",
      "Peş peşe dönüşleri topla, dörde bölümünden kalanı al. Yine bu dört değerden birindesin.",
      "(1 + 2) + 3 ve 1 + (2 + 3) aynı yarım turu verir. Genel olarak toplamın parantezi kalanı değiştirmez.",
      "Birim 0. Ters çiftleri 1 ile 3, 2 ile 2, 0 ile 0. Bu dönüşler bir grup.",
    ],
    lab: {
      knob: "Çeyrek tur",
      min: 0,
      max: 3,
      start: 1,
      try: "İşaretli köşeyi iki çeyrek tur döndür. Aynı hareketle başa dönülebiliyor mu?",
      run: (n) => {
        const [a, b] = turn(n),
          r = (4 - n) % 4;
        return {
          result: `${n} + ${r} ≡ 0 (mod 4)`,
          why: `Saatin tersine ${n} çeyrek tur döndün. Aynı yönde ${r} çeyrek tur daha dönünce ilk köşeye varırsın.`,
          art:
            box(37, 28, 144, 144, pale, 4, ink) +
            circle(161, 48, 16, "none", blue, 3) +
            line(109, 100, 109 + 52 * (a - b), 100 - 52 * (a + b), red, 3) +
            circle(109 + 52 * (a - b), 100 - 52 * (a + b), 12, red) +
            label(333, 56, "İlk köşe", blue) +
            label(333, 103, `Dönüş  ${90 * n}°`, red) +
            label(333, 150, `Ters dönüş  ${90 * r}°`),
        };
      },
    },
    explore: [
      [
        0,
        "Sağ üstteki kırmızı nokta mavi halkanın içinde. Hiç döndürmediğimiz için her köşe yerinde. Dönüş açısı 0°.",
      ],
      [
        1,
        "Kırmızı nokta sol üste geldi. Aynı yönde üç köşe daha ilerlerse mavi halkaya döner. Bir çeyrek turu üç çeyrek tur geri alır.",
      ],
      [
        2,
        "İşaret mavi halkanın çaprazında. İki köşe geldik, geri dönmek için iki köşe daha var. Yarım turun tersi yine yarım tur.",
      ],
    ],
    terms: [
      [
        "Simetri",
        "Bir şekli hareket ettirip eski iziyle tam örtüştürebilmek. Kareyi merkezi çevresinde çeyrek tur döndürmek gibi.",
        "symmetry",
      ],
      [
        "Birim",
        "Hiçbir şeyi değiştirmeyen hareket. Burada 0° dönüş.",
        "identity element",
      ],
      [
        "Ters",
        "Önceki hareketin etkisini geri alan hareket. İkisini art arda yapınca her köşe eski yerine döner.",
        "inverse element",
      ],
      [
        "Grup",
        "Birleştirebildiğimiz ve geri alabildiğimiz hareketlerin oluşturduğu yapı. Burada kareyi eski izine oturtan dört dönüş var.",
        "group",
      ],
    ],
    uses: "Bir çizim aracında dönüş komutlarını birleştirip tek komutla geri alabilirsin. Genel gruplarda işlem sırasını değiştirmek sonucu değiştirebilir.",
    sources: [mt("Arthur Cayley", "Cayley"), mw("Sonlu grup", "FiniteGroup")],
  },
  {
    id: "cebir-halka",
    title: "Halka ve sıfır bölenler",
    year: 1921,
    when: "1921",
    level: 3,
    history:
      "Emmy Noether’in 1921 tarihli çalışması değişmeli halkaları ortak işlem kurallarıyla ele aldı. İdealler denen özel alt kümelerin nasıl ayrıştığına ilişkin sonuçları modern cebiri etkiledi.",
    ask: "Altı konumlu bir düğmeyi her seferinde iki çentik çevir. Hiç durmadan hareket ettiğin hâlde üç hamle sonunda sıfırda olabilir misin?",
    idea: "Burada birimli, değişmeli bir halkaya bakalım. Toplama bir grup oluşturur, terimlerin sırası sonucu değiştirmez. Çarpmada sıra ve parantez değişebilir, birim 1 vardır. Çarpma, toplama üzerine dağılır. a(b + c) = ab + ac.",
    worked: [
      "0’dan 5’e kadar kalanları al. Topladıktan veya çarptıktan sonra altıya göre kalanı sakla. Tam sayılardaki toplama ve çarpma kuralları bu kalanlara geçer.",
      "2 × 3 = 6 ≡ 0 (mod 6). Sıfırdan farklı iki öğe çarpılınca sıfır çıktı. Böyle öğelere sıfır bölen denir.",
      "2 × 3 ile 2 × 0 aynı kalanı verir. İki taraftan 2’yi silersen 3 ile 0’ı yanlışlıkla eşit sayarsın.",
    ],
    lab: {
      knob: "Çarpan",
      min: 1,
      max: 5,
      start: 2,
      try: "2 ve 5’i karşılaştır. Hangi satırda sıfır birden fazla kez görünüyor?",
      run: (n) => {
        const vals = Array.from({ length: 6 }, (_, i) => (n * i) % 6),
          k = vals.indexOf(0, 1);
        return {
          result:
            k > 0
              ? `${n} × ${k} ≡ 0 (mod 6)`
              : `${n} ile çarpınca 6 ayrı kalan var`,
          why:
            k > 0
              ? "Birden fazla girdi sıfır sonucunu veriyor. Çıktıdan girdiyi her zaman geri bulamazsın."
              : "Her sonuç tek bir girdiden gelir. Bu çarpma işlemi geri alınabilir.",
          art:
            label(238, 28, `Girdiyi ${n} ile çarp`) +
            cells([0, 1, 2, 3, 4, 5], k, 42) +
            label(238, 121, "6’ya bölümden kalan") +
            cells(vals, k, 132),
        };
      },
    },
    explore: [
      [
        1,
        "Üst sıradaki her sayıyı 1 ile çarpıp altıya böl. Hepsi 6’dan küçük. Alt sırada her sayı tam bir kez görünüyor.",
      ],
      [
        2,
        "Yeşil kutuda 3 var. 3 × 2 = 6 olduğu için altta 0 görüyoruz. İlk kutunun altında da 0 var. İki girdi aynı sonucu verdi.",
      ],
      [
        3,
        "Alt sırayı izle. Üçer ilerleyince iki adımda bir 6’ya ulaşıp başa dönüyoruz. Bu kez 0, 2 ve 4’ün altında sıfır var.",
      ],
    ],
    terms: [
      [
        "mod 6",
        "6’ya böldükten sonra kalanı yaz. 12 tam iki grup ettiği için kalan 0.",
        "modulo six",
      ],
      [
        "Sıfır bölen",
        "Kendisi sıfır olmadığı hâlde, sıfırdan farklı başka bir sayıyla çarpılınca sıfır veren sayı. Bu hesapta 2 ile 3 gibi.",
        "zero divisor",
      ],
      [
        "Halka",
        "Toplama, çıkarma ve çarpmayı kendi içinde yapabildiğimiz, belirli kuralları olan sayı yapısı. Burada altı farklı kalan var.",
        "ring",
      ],
    ],
    uses: "Üç bitlik işaretsiz bir sayaç yalnız sekiz farklı değeri saklar. Taşan kısmı atınca 2 × 4 işleminin sonucu sıfır görünür.",
    sources: [ringSource, mt("Emmy Noether", "Noether_Emmy")],
  },
  {
    id: "cebir-cisim",
    title: "Cisim ve çarpma tersi",
    year: 1858,
    when: "1858 · terim",
    level: 3,
    history:
      "Dedekind 1858’deki derslerinde sayı cismi anlamına gelen Zahlenkörper terimini kullandı. Sonraki yıllarda kavram belirli sayı ailelerinin ötesine taşındı.",
    ask: "Beş konumlu bir çarkta her adımda üç yer ilerliyorsun. Tek yer ilerlemiş olmak için kaç adım atmalısın?",
    idea: "Bir cisimde toplama, çıkarma ve çarpma aynı sayı topluluğu içinde kalır. Alıştığın işlem kuralları geçerlidir. 0 ve 1 farklıdır. Sıfır dışındaki her a için a ile çarpınca 1 veren bir sayı vardır. Bu sayıya a’nın çarpma tersi deriz. a’ya bölmek bu tersle çarpmaktır.",
    worked: [
      "3 × 2 = 6 ≡ 1 (mod 5). Üçün çarpma tersi iki.",
      "3x ≡ 4 (mod 5) denkleminin iki yanını ikiyle çarp. 6x ≡ 8. Böylece x ≡ 3.",
      "Sıfır dışındaki 1, 2, 3, 4 için tersler sırasıyla 1, 3, 2, 4. Hepsini bulduk.",
      "Genel olarak p asalsa Fermat’nın küçük teoremi a × a^(p−2) ≡ 1 verir. p’ye bölünmeyen her a için bir tersin vardır.",
    ],
    lab: {
      knob: "Tersi aranacak sayı",
      min: 0,
      max: 4,
      start: 3,
      try: "Alt sıradaki 1’i bul. Seçtiğin sayı sıfır olduğunda ne oluyor?",
      run: (n) => {
        const vals = [0, n, (2 * n) % 5, (3 * n) % 5, (4 * n) % 5],
          k = vals.indexOf(1);
        return {
          result: n ? `${n} × ${k} ≡ 1 (mod 5)` : "Sıfırın çarpma tersi yok",
          why: n
            ? `${k} ile çarptığında 1 kalıyor. Böylece ${n} ile çarpmayı geri alabilirsin.`
            : "Sıfırı neyle çarparsan çarp sonuç sıfır kalır. Bir elde edemezsin.",
          art:
            cells([0, 1, 2, 3, 4], k, 15) +
            label(240, 106, `× ${n}   (mod 5)`) +
            cells(vals, k, 134),
        };
      },
    },
    explore: [
      [
        3,
        "Alt sırada 1’in üstüne bak. Orada 2 var çünkü 3 × 2 = 6. Bir beşlik grubu ayırdığında geriye 1 kalır.",
      ],
      [
        2,
        "Şimdi 1’in üstünde 3 var. Çarpanların yerini değiştirince aynı 6’yı bulduk. Bu hesapta 2 ile 3 birbirinin çarpma tersi.",
      ],
      [
        0,
        "Üstten hangi kutuyu seçersen seç altta 0 var. Sıfırla çarpınca hiç 1 elde edemediğimiz için sıfırın çarpma tersi yok.",
      ],
    ],
    terms: [
      [
        "mod 5",
        "Beşerli gruplar yapıp artanları say. Örneğin 8’den bir grup yapar, 3 tane artırırsın.",
        "modulo five",
      ],
      [
        "Çarpma tersi",
        "Seçtiğimiz sayı ile çarpınca 1 sonucunu veren sayı. Bu hesapta çarptıktan sonra 5’e bölümden kalanı alıyoruz.",
        "multiplicative inverse",
      ],
      [
        "Cisim",
        "Dört işlemi aynı sayı topluluğu içinde yapabildiğimiz yapı. Sıfıra bölme dışarıda kalır.",
        "field",
      ],
    ],
    uses: "Bir iletişim sisteminde simgeleri sıfır dışındaki bir cisim öğesiyle çarparak dönüştürürsen alıcı ters öğeyle çarparak simgeleri geri bulur.",
    sources: [mt("Cisim terimi", "Miller/mathword/f"), mw("Cisim", "Field")],
  },

  {
    id: "cebir-sonlu-cisim",
    title: "Sonlu cisimler ve dört öğeli aritmetik",
    year: 1893,
    when: "1893",
    level: 4,
    history:
      "Eliakim Hastings Moore 1893’te her sonlu cismin bir Galois cismi olduğunu gösterdi. Sonlu bir cismin öğe sayısı mutlaka bir asalın pozitif tam sayı kuvvetidir.",
    ask: "Bir bit 0 ya da 1 tutar. İki bitin dört olası durumuyla, sıfır dışındaki her değere bölme yapabilen bir hesap kurabilir miyiz?",
    idea: "Dörde göre kalanlarda 2 × 2 sıfır verir. Başka bir çarpma kuralı deneyelim. Her biri 0 ya da 1 olan iki basamakla bα + c yaz. α (alfa) yeni bir simge. b ve c katsayılarını hesaplarken ikiye bölümden kalanı al, yani 1 + 1 = 0.",
    worked: [
      "Durumları 00 → 0, 01 → 1, 10 → α, 11 → α + 1 diye oku.",
      "x² + x + 1 ifadesini 0 ve 1’de dene. İki sonuç da ikili hesapta 1. Demek ki bu ikinci derece polinom iki doğrusal çarpana ayrılamaz.",
      "Yeni öğemizi bu polinomun kökü yap. α² + α + 1 = 0, yani α² = α + 1. Bu kural her yüksek kuvveti tekrar iki basamağa indirir.",
      "α(α + 1) = α² + α = (α + 1) + α = 1. Bu iki öğe birbirinin tersi, 1’in tersi de 1. Sıfır dışında terssiz öğe kalmadı.",
    ],
    lab: {
      knob: "α ile çarpma sayısı",
      min: 0,
      max: 9,
      start: 2,
      try: "1’den başla. Kaç çarpımdan sonra 01 yazan duruma geri dönüyorsun?",
      run: (n) => {
        const k = n % 3,
          states = ["1", "α", "α + 1"],
          a = [1, 2, 3][k];
        return {
          result: `α${superDigits(n)} = ${states[k]}`,
          why: `α³ = 1 olduğundan döngü üç adım sürer. Sol bit α’nın katsayısını, sağ bit sabit kısmı saklar. Bu adımda kod ${a.toString(2).padStart(2, "0")}.`,
          art: dots(
            3,
            (i) =>
              box(
                25 + i * 150,
                21,
                130,
                156,
                i === k ? pale : cream,
                10,
                i === k ? teal : muted,
              ) +
              label(90 + i * 150, 64, states[i], i === k ? teal : ink, 24) +
              dots(
                2,
                (j) =>
                  box(42 + i * 150 + j * 50, 90, 45, 54, i === k ? teal : ink) +
                  label(
                    64 + i * 150 + j * 50,
                    126,
                    ((i + 1) >> (1 - j)) & 1,
                    cream,
                    24,
                  ),
              ),
          ),
        };
      },
    },
    explore: [
      [
        1,
        "İlk sayı 1’di. α ile bir kez çarpınca α oldu. Ortadaki kartta 10 yazıyor. Soldaki 1, bir α olduğunu söylüyor.",
      ],
      [
        2,
        "Tekrar α ile çarptık. Kuralımıza göre α² = α + 1. Hem bir α hem bir tane 1 var. Sağdaki kartın iki kutusunda da 1 yazıyor.",
      ],
      [
        3,
        "Bir kez daha çarpınca α² + α elde ettik. α² yerine α + 1 koy. İki α birbirini silince geriye 1 kaldı. İlk kartın kodu 01.",
      ],
    ],
    terms: [
      [
        "Bit",
        "0 ya da 1 yazabileceğin tek bir kutu. İki kutuyla 00, 01, 10 ve 11 yazabilirsin.",
        "bit",
      ],
      [
        "α",
        "“Alfa” diye okunur. Bu hesapta karesi α + 1 olan yeni bir sayı.",
        "alpha",
      ],
      [
        "α + α = 0",
        "İki α’yı toplayınca katsayı 2 olur. Katsayının 2’ye bölümünden kalanı kullandığımız için sonuç 0.",
        "alpha plus alpha equals zero",
      ],
      [
        "01",
        "Soldaki 0 hiç α olmadığını, sağdaki 1 ise bir tane 1 olduğunu anlatır.",
        "two-bit code zero one",
      ],
    ],
    uses: "Reed–Solomon hata düzeltme kodlarında simgeler sonlu bir cismin öğeleridir. Sağlam kalan simgelerden eksik verileri hesaplamak için cisim içinde bölme gerekir.",
    sources: [
      mt("Eliakim Moore", "Moore_Eliakim"),
      mw("Sonlu cisim", "FiniteField"),
    ],
  },
  {
    id: "cebir-galois",
    title: "Galois kuramı ve denklemlerin simetrileri",
    year: 1830,
    when: "1830 ve 1846",
    level: 4,
    history:
      "Abel 1824’te her beşinci derece denkleme uyan bir köklü çözüm formülü olamayacağını gösterdi. Galois 1830’da hangi denklemlerin köklerle çözülebileceğini ele alan çalışmasını sundu. Liouville onun yazılarını 1846’da yayımladı.",
    ask: "x² = 2 ve x² = 4 denklemlerinin ikişer kökü var. Kesirlerin değerini sabit tutarak hangi denklemde iki kökün yerini değiştirebilirsin?",
    idea: "İki tam sayının oranı olarak yazılabilen sayılar rasyoneldir. Payda sıfır olamaz. Rasyonel sayılara kökleri ekle. Dört işlemle elde edebildiğin tüm sayıları ele al. Sıfıra bölme yok. Bu sayılar arasında rasyonelleri sabit tutan, toplamayı ve çarpmayı koruyan, geri alınabilir eşlemeler denklemin Galois grubunu oluşturur.",
    worked: [
      "x² = 2 için kökler √2 ve −√2. √2 rasyonel değildir. Bu köklerle oluşturduğumuz cisimde her sayı tek biçimde a + b√2 yazılır. a ve b rasyoneldir.",
      "√2 yerine −√2 koyan dönüşümü dene. Toplamda √2’li terimlerin işareti birlikte değişir.",
      "Çarpımda (a + b√2)(c + d√2) = ac + 2bd + (ad + bc)√2. Değişim yalnız son terimin işaretini çevirir. Önce değiştirip sonra çarpsan da aynı sonucu alırsın.",
      "İki kez değiştirince başa dönersin. Karesi 2 olan sayı yine karesi 2 olan bir sayıya gitmeli. Kök ya yerinde kalır ya ötekine gider. Her seçim tüm sayıları belirler. Grubun iki öğesi var.",
      "x² = 4 için 2 ve −2 zaten rasyonel. Yerlerini değiştiremezsin. Yalnızca her şeyi sabit tutan dönüşüm kalır.",
    ],
    lab: {
      knob: "x² için sağ taraf",
      min: 2,
      max: 15,
      start: 2,
      try: "8, 9 ve 10’u karşılaştır. İki ayrı gerçek kök varken dönüşüm sayısı neden değişiyor?",
      run: (n) => {
        const d = Math.sqrt(n),
          fixed = Number.isInteger(d),
          z = fixed ? String(d) : "√" + n;
        return {
          result: `x² = ${n}    Grup büyüklüğü  ${fixed ? 1 : 2}`,
          why: fixed
            ? `${d} bir tam sayı. Dolayısıyla ±${d} köklerinin ikisi de sabit kalmalı.`
            : `${n} bir tam kare değil. √${n} rasyonel olmadığı için işaret değişimi de geçerli. Her şeyi sabit bırakan dönüşüm daima var.`,
          art:
            label(
              240,
              30,
              fixed ? "Her kök sabit" : "Kökleri değiştiren dönüşüm",
              ink,
              19,
            ) +
            dots(2, (i) =>
              line(
                108 + 264 * i,
                98,
                108 + 264 * (fixed ? i : 1 - i),
                133,
                teal,
                3,
              ),
            ) +
            dots(2, (j) =>
              dots(
                2,
                (i) =>
                  box(48 + i * 264, 49 + j * 85, 120, 48, i ? blue : teal) +
                  label(
                    108 + i * 264,
                    81 + j * 85,
                    (i ? "−" : "") + z,
                    cream,
                    22,
                  ),
              ),
            ),
        };
      },
    },
    explore: [
      [
        8,
        "Çapraz çizgileri izle. √8 ve −√8 yer değiştirdi. İkisinin karesi de 8. Bu değişim, kesir olarak yazılan sayıları yerinde bırakıyor.",
      ],
      [
        9,
        "Çizgiler düz indi. Kökler 3 ile −3. Bunları 3/1 ve −3/1 olarak yazabildiğimiz için ikisi de yerinde kalmalı.",
      ],
      [
        10,
        "Çizgiler yine çapraz. 10 bir tam kare olmadığı için kökler kesirle yazılamıyor. İki yol var. Kökleri sabit tut veya değiştir.",
      ],
    ],
    terms: [
      [
        "Kök",
        "x yerine yazıldığında denklemi doğru yapan sayı. 3 ve −3, x² = 9’un iki köküdür.",
        "root of an equation",
      ],
      [
        "Rasyonel sayı",
        "Bir tam sayıyı sıfırdan farklı başka bir tam sayıya bölerek yazabildiğin sayı. Tam sayılar da buna dâhil.",
        "rational number",
      ],
      [
        "Dönüşüm",
        "Sayıları birbirine eşleyen kural. Burada eşlemeyi geri alabilmeli, toplama ve çarpmayı korumalıyız.",
        "field automorphism",
      ],
      [
        "Grup büyüklüğü",
        "Kurallara uyan farklı dönüşümlerin sayısı. Her sayıyı olduğu gibi bırakmak da bir dönüşümdür.",
        "order of a group",
      ],
    ],
    uses: "Galois ölçütüne göre rasyonel katsayılı bir denklem, ancak ve ancak grubu çözülebilirse dört işlem ve kök almalarla çözülür. Burada çözülebilirlik grubun adım adım değişmeli parçalara ayrılabilmesidir. Yaklaşık sayısal kök bulmak ayrı bir iştir.",
    sources: [
      mt("Évariste Galois", "Galois"),
      mt("Niels Henrik Abel", "Abel"),
      mw("Galois grubu", "GaloisGroup"),
    ],
  },
];
