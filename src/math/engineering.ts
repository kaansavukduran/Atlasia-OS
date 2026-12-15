import { assemble, bin, CPU } from "../machine";
import { execute } from "../atlas";
import type { Topic, Source } from "./model";
import {
  box,
  circle,
  dots,
  label,
  line,
  path,
  ink,
  cream,
  gold,
  blue,
  red,
  teal,
  muted,
  pale,
} from "./draw";

const biography = (name: string): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + name + "/",
];
const museum = (year: number): Source => [
  "Computer History Museum · " + year,
  "https://www.computerhistory.org/timeline/" + year + "/",
];
const nand = (i: number): Source => [
  "Nand2Tetris · Proje " + i,
  "https://www.nand2tetris.org/project0" + i,
];
const princeton = (part: string, name: string): Source => [
  "Princeton · " + name,
  "https://algs4.cs.princeton.edu/" + part + "/",
];
const language = (page: string, name: string): Source => [
  "Crafting Interpreters · " + name,
  "https://craftinginterpreters.com/" + page + ".html",
];
const algol: Source = [
  "ALGOL 60 · Dil raporu (PDF)",
  "https://www.softwarepreservation.org/projects/ALGOL/report/Algol60_revised_report_CACM.pdf",
];
const mit: Source = [
  "MIT · Algoritmalara giriş",
  "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
];
const logic: Source = [
  "MIT · Bilgisayar biliminin matematiği",
  "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
];
const lisp: Source = [
  "John McCarthy · Lisp ve özyineleme",
  "https://www-formal.stanford.edu/jmc/recursive.html",
];

const tile = (
  x: number,
  y: number,
  t: string | number,
  c = teal,
  w = 62,
  h = 46,
  font = 21,
) =>
  box(x - w / 2, y - h / 2, w, h, c, 7) +
  label(
    x,
    y + font * 0.34,
    t,
    c === gold || c === pale || c === cream ? ink : "#fff",
    font,
  );
const arrow = (x: number, y: number, to: number, c = ink) =>
  line(x, y, to, y, c) + path(`M${to - 9} ${y - 7}l9 7-9 7`, c);
const bitRow = (s: string, y: number, highlight = -1) =>
  dots(s.length, (i) =>
    tile(
      240 + (i - (s.length - 1) / 2) * 54,
      y,
      s[i],
      i === highlight ? red : s[i] === "1" ? teal : pale,
      46,
      42,
    ),
  );
const lamp = (x: number, y: number, on: boolean) =>
  circle(x, y, 23, on ? gold : pale, ink, 3) +
  (on
    ? dots(8, (i) => {
        const a = (Math.PI * i) / 4;
        return line(
          x + 30 * Math.cos(a),
          y + 30 * Math.sin(a),
          x + 37 * Math.cos(a),
          y + 37 * Math.sin(a),
          red,
          3,
        );
      })
    : line(x - 12, y + 12, x + 12, y - 12, muted));
const showMove = (a: string, b: string, c: string) =>
  tile(86, 99, a, blue, 124) +
  arrow(156, 99, 184) +
  tile(240, 99, b, gold, 96) +
  arrow(296, 99, 324) +
  tile(394, 99, c, teal, 124);
const whyBit = (n: number) => (n ? "doğru" : "yanlış");

export const engineering: Topic[] = [
  {
    id: "cs-onerme",
    title: "Mantık ve doğru söz",
    level: 1,
    when: "MÖ 4. yüzyıl",
    year: -350,
    link: 403,
    history:
      "Aristoteles, bir sözün başka sözlerden hangi durumda zorunlu olarak çıktığını inceledi. Örneğin bir grubun tümüne ait bir özelliği, o gruptaki tek bir nesne için de söyleyebiliriz.",
    ask: "Sepette yalnız mavi ve kırmızı toplar olabilir. Biri “Hepsi mavi” diyor. Bunu çürütmek için en az kaç kırmızı top görmen yeter?",
    idea: "Doğru ya da yanlış olabilen bir cümleye önerme denir. “Hepsi” diyorsak tek bir istisna bile sözümüzü bozar. Böyle bir istisnaya karşı örnek denir.",
    worked: [
      "Sepette dört top olsun. İlk üçü mavi.",
      "Üçünü görmek, dördüncünün rengini söylemez.",
      "Son top kırmızı çıktı. “Hepsi mavi” yanlış, “En az biri mavi” doğru.",
    ],
    lab: {
      knob: "Kırmızı top sayısı",
      min: 0,
      max: 5,
      start: 1,
      try: "Bütün topları mavi yap. Sonra bir topu kırmızı yap. Hangi cümle değişti?",
      run: (n) => ({
        result:
          n === 0 ? "Hepsi mavi" : n === 5 ? "Hiç mavi yok" : "Bazıları mavi",
        why:
          n === 0
            ? "Beşini de kontrol ettik. Karşı örnek yok."
            : n === 5
              ? "Tek bir mavi top bile kalmadı."
              : "Bir kırmızı yeter. Diğer topların mavi olması bunu değiştirmez.",
        art:
          dots(
            5,
            (i) =>
              circle(80 + i * 80, 48, 28, i < n ? red : blue) +
              label(80 + i * 80, 55, i < n ? "K" : "M", "#fff"),
          ) +
          label(240, 126, "Her top mavi → " + whyBit(+(n === 0))) +
          label(240, 166, "En az biri mavi → " + whyBit(+(n < 5))),
      }),
    },
    explore: [
      [
        0,
        "Her topun içinde M var. Beşi de mavi olduğu için alttaki iki cümle de doğru.",
      ],
      [
        1,
        "Soldaki tek K harfi kırmızı topu gösteriyor. Artık “Her top mavi” diyemeyiz. Yanında hâlâ dört mavi top var.",
      ],
      [
        5,
        "Son M de kayboldu. Artık bir tane bile mavi top gösteremiyoruz. İkinci cümle de yanlış oldu.",
      ],
    ],
    terms: [
      [
        "Önerme",
        "Doğru ya da yanlış diyebildiğimiz söz. “Top mavi” bir önermedir.",
        "proposition",
      ],
      [
        "Her",
        "Hepsine tek tek bakarız. Sözümüzün doğru olması için hepsinin uyması gerekir.",
        "every",
      ],
      [
        "En az biri",
        "Uyan tek bir top bulsan yeter. Daha çok top da uyabilir.",
        "at least one",
      ],
      [
        "Karşı örnek",
        "Bir sözün her zaman doğru olmadığını gösteren örnek. Burada tek kırmızı top bile “Her top mavi” sözünü çürütür.",
        "counterexample",
      ],
    ],
    uses: "Bir oyunda kapının açılması için üç anahtar da çantanda olmalı. Oyun bir anahtarın eksik olduğunu görür görmez ötekileri saymadan kapıyı kapalı tutabilir.",
    sources: [
      [
        "Stanford · Aristoteles’in mantığı",
        "https://plato.stanford.edu/entries/aristotle-logic/",
      ],
      logic,
    ],
  },
  {
    id: "cs-kume",
    title: "Kümeler, birleşim ve kesişim",
    level: 1,
    year: 1874,
    when: "1874",
    link: 148,
    history:
      "Georg Cantor, sonsuz toplulukların büyüklüklerini karşılaştırdığı makalesini yayımladı. Sonlu nesneleri aynı kuralla gruplamak bu fikre giriş sağlar.",
    ask: "Kırmızı oyuncaklarla yuvarlak oyuncakları aynı kutuya koyacaksın. Kırmızı bir topu iki kere mi sayarsın?",
    idea: "Bir kurala göre topladığın farklı nesneler bir küme oluşturur. Kümedeki her nesneye eleman denir. Birleşim iki gruptan en az birinde olanları, kesişim her ikisinde birden olanları tutar.",
    worked: [
      "Kırmızı üç oyuncak var. İki tanesi de yuvarlak.",
      "Ayrıca bir mavi top var. Toplam üç yuvarlak oyuncak oldu.",
      "İki listeyi toplarsak 3 + 3 = 6 buluruz. Ortak iki oyuncağı iki kez saydık.",
      "6 − 2 = 4 farklı oyuncak var.",
    ],
    lab: {
      knob: "Ortak oyuncak sayısı",
      min: 0,
      max: 3,
      start: 2,
      try: "Her iki kümede üç oyuncak kalsın. Ortak sayısı artınca toplam nasıl değişiyor?",
      run: (n) => ({
        result: "3 + 3 − " + n + " = " + (6 - n) + " farklı oyuncak",
        why:
          n === 0
            ? "İki toplulukta ortak oyuncak yok. Sayıları doğrudan toplayabilirsin."
            : "Ortadaki kırmızı topları iki kez saydık. Her biri için toplamdan bir çıkardık.",
        art:
          circle(184, 106, 82, "none", red, 3) +
          circle(296, 106, 82, "none", blue, 3) +
          label(115, 24, "Kırmızı", red, 17) +
          label(363, 24, "Yuvarlak", blue, 17) +
          dots(
            3 - n,
            (i) =>
              box(153, 63 + 32 * i, 22, 22, red, 2) +
              circle(316, 74 + 32 * i, 12, blue),
          ) +
          dots(n, (i) => circle(240, 74 + 32 * i, 12, red)),
      }),
    },
    explore: [
      [
        0,
        "Solda üç kırmızı kare, sağda üç mavi top var. Ortada hiç oyuncak yok. Altı farklı oyuncak sayıyoruz.",
      ],
      [
        1,
        "Ortadaki kırmızı top iki çemberin de içinde. Onu bir kere sayınca iki kare, bir kırmızı top, iki mavi top var.",
      ],
      [
        3,
        "Üç topun üçü de hem kırmızı hem yuvarlak. İki çemberde de aynı oyuncaklar var. Toplam üç oyuncak görüyoruz.",
      ],
    ],
    terms: [
      [
        "Küme",
        "Bir kurala uyan nesnelerin grubu. Soldaki çemberde kırmızı olanların hepsi var.",
        "set",
      ],
      [
        "Eleman",
        "Gruba giren her bir nesne. Bir kırmızı kare soldaki kümenin elemanıdır.",
        "element",
      ],
      [
        "Kesişim",
        "İki grupta da yer alan nesneler. Burada çemberlerin ortak kısmındaki toplar.",
        "intersection",
      ],
      [
        "Birleşim",
        "Gruplardan en az birinde bulunan tüm nesneler. Aynı oyuncağı bir kez alırız.",
        "union",
      ],
    ],
    uses: "Bir veri tabanında iki listeden tek bir müşteri listesi çıkarırken aynı kişinin kimliği bir kez tutulur. Aynı adı taşıyan farklı kişiler de olabilir.",
    sources: [biography("Cantor"), logic],
  },
  {
    id: "cs-boole",
    title: "Boole cebiri ve doğruluk tablosu",
    level: 2,
    year: 1854,
    when: "1854",
    link: 16,
    history:
      "George Boole düşünme kurallarını cebirle yazdığı çalışmasını yayımladı. Bugünkü iki değerli gösterim, mantıksal ifadeleri tek tek sınamayı sağlar.",
    ask: "Bir çocuk kaydırağa binmek istiyor. Hem sıra ona gelmeli hem kaydırak boş olmalı. Birinin gerçekleşmesi yeter mi?",
    idea: "Doğruyu 1, yanlışı 0 ile gösterelim. VE iki koşulu da arar. VEYA en az birini arar. DEĞİL bir koşulun değerini tersine çevirir. Tüm olasılıkları alt alta yazınca doğruluk tablosu oluşur.",
    worked: [
      "A, sıra bana geldi demek olsun. B, kaydırak boş demek olsun.",
      "A = 1 ve B = 0 iken kaydırak dolu. A VE B sonucu 0 olur.",
      "A VEYA B ise 1 olur. DEĞİL B de 1 olur.",
    ],
    lab: {
      knob: "Tablo satırı",
      min: 1,
      max: 4,
      start: 3,
      try: "Dört satırı gez. VE ile VEYA hangi satırlarda farklı?",
      run: (n) => {
        const a = (n - 1) >> 1,
          b = (n - 1) & 1;
        return {
          result:
            "VE = " +
            (a & b) +
            "   VEYA = " +
            (a | b) +
            "   DEĞİL B = " +
            (1 - b),
          why:
            a !== b
              ? "Bir koşul doğru, öteki yanlış. VEYA için bu kadarı yeter."
              : "İki koşul aynı. VE ve VEYA aynı sonucu verdi.",
          art:
            ["A", "B", "VE", "VEYA", "DEĞİL B"]
              .map((s, i) => label(54 + i * 90, 27, s, ink, 17))
              .join("") +
            dots(4, (i) => {
              const p = i >> 1,
                q = i & 1;
              return (
                (i === n - 1 ? box(12, 38 + i * 39, 456, 35, gold) : "") +
                [p, q, p & q, p | q, 1 - q]
                  .map((x, j) => label(54 + j * 90, 63 + i * 39, x))
                  .join("")
              );
            }),
        };
      },
    },
    explore: [
      [
        1,
        "Sarı satırda A ve B sıfır. Sıra gelmedi, kaydırak da dolu. İki koşul da sağlanmayınca VE ve VEYA sıfır veriyor.",
      ],
      [
        3,
        "A şimdi 1. Sıra geldi ama kaydırak hâlâ dolu. Tek koşul gerçekleştiği için VEYA 1 oldu, VE ise 0 kaldı.",
      ],
      [
        4,
        "Kaydırak da boşaldı. İki koşul birlikte sağlandığı için VE artık 1. B doğru olduğundan DEĞİL B yanlış.",
      ],
    ],
    terms: [
      [
        "Koşul",
        "Bir iş için aradığımız durum. A sıranın sana gelmesini, B kaydırağın boş olmasını anlatır.",
        "condition",
      ],
      [
        "VE",
        "İki koşul da doğruysa sonuç 1 olur. Kaydırağa binmek için bu kuralı kullanıyoruz.",
        "AND",
      ],
      [
        "VEYA",
        "Koşullardan biri bile doğruysa sonuç 1 olur. İkisi birlikte doğru olunca da sonuç 1 kalır.",
        "OR",
      ],
      [
        "DEĞİL",
        "Doğruyu yanlışa, yanlışı doğruya çevirir. DEĞİL B, kaydırağın dolu olması demek.",
        "NOT",
      ],
    ],
    uses: "Bir programda “ne yağmur ne kar var” koşulunu, “yağmur VEYA kar var” ifadesinin tersini alarak yazabilirsin. İki yazımı dört satırda karşılaştırarak eşdeğerliği kanıtlarsın.",
    sources: [biography("Boole"), nand(1)],
  },
  {
    id: "cs-bit",
    title: "Bit ve olası desenler",
    level: 1,
    year: 1948,
    when: "1948",
    link: 0,
    history:
      "Claude Shannon, iletişim konulu makalesinde John Tukey’nin önerdiği bit sözcüğünü kullandı. İki kararlı konumu olan bir aygıtın bir bit saklayabileceğini anlattı.",
    ask: "Bir ışıkla arkadaşına “gel” veya “bekle” diyebilirsin. Üç farklı haber için ne yaparsın?",
    idea: "Sönük ışığa 0, yanana 1 diyelim. Bu iki değerden birini taşıyan yere bit diyoruz. Birkaç ışığın aynı andaki hâlini soldan sağa okuruz. Her ışık bağımsızsa yeni bir ışık her eski deseni ikiye çıkarır.",
    worked: [
      "Bir ışıkla iki haberden birini seçip iletebilirsin.",
      "İki ışık için olası diziler 00, 01, 10 ve 11 olur.",
      "Gel, bekle ve dön haberlerine ilk üç diziyi verebiliriz. Sonuncusu boş kalır.",
    ],
    lab: {
      knob: "Işık sayısı",
      min: 1,
      max: 4,
      start: 2,
      try: "Bir ışık ekle. Eski dizilerin başına önce 0, sonra 1 koyunca kaç dizi çıktı?",
      run: (n) => ({
        result: 2 ** n + " ayrı desen",
        why:
          "İki seçeneği " +
          n +
          " ışık için birer kez çarpıyoruz. " +
          Array(n).fill("2").join(" × ") +
          " = " +
          2 ** n +
          ".",
        art: dots(2 ** n, (i) => {
          const cols = Math.min(4, 2 ** n),
            x = 240 + ((i % cols) - (cols - 1) / 2) * 116,
            y =
              100 +
              (Math.floor(i / cols) - (Math.ceil(2 ** n / cols) - 1) / 2) * 45;
          return (
            box(x - 53, y - 19, 106, 38, pale) +
            dots(n, (j) => {
              const active = bin(i, n)[j] === "1",
                cx = x + (j - (n - 1) / 2) * 25;
              return (
                circle(cx, y, 11, active ? gold : cream, ink, 1.5) +
                label(cx, y + 5, active ? 1 : 0, ink, 15)
              );
            })
          );
        }),
      }),
    },
    explore: [
      [
        1,
        "Tek ışık sönükse 0, yanıyorsa 1 diyoruz. Soldaki 0 ile “bekle”, sağdaki sarı 1 ile “gel” haberini verebilirsin.",
      ],
      [
        2,
        "Şimdi her kutuda iki ışık var. Yalnız sağdakinin yandığı 01 ile yalnız soldakinin yandığı 10 farklı haberler taşıyabilir.",
      ],
      [
        3,
        "Üst sıradaki dört desende ilk ışık sönük. Altta aynı desenlerin başında sarı bir ışık var. Böylece sekiz desen oldu.",
      ],
    ],
    terms: [
      [
        "Bit",
        "Yalnızca iki değerden birini tutan yer. Bir ışığı sönükse 0, yanıyorsa 1 diye okuyoruz.",
        "bit",
      ],
      [
        "Desen",
        "Işıkların sırasıyla nasıl göründüğü. Her kutu farklı bir deseni gösterir.",
        "bit pattern",
      ],
      [
        "Bağımsız",
        "Işıklar bağımsızsa birini yakıp söndürürken diğerlerine dokunman gerekmez.",
        "independent",
      ],
    ],
    uses: "Günümüzde sekiz bitlik gruba bayt denir. Bir bayt 256 farklı işaret taşıyabilir. Bir işaretin harf mi sayı mı olduğunu, okuyan programın kullandığı kural belirler.",
    sources: [
      [
        "Shannon · İletişimin matematiksel kuramı (PDF)",
        "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf",
      ],
      museum(1948),
    ],
  },
  {
    id: "cs-ikilik",
    title: "İki işaretle sayı yazmak",
    level: 1,
    year: 1679,
    when: "1679 · Leibniz’in çalışması",
    link: 5,
    history:
      "Leibniz 1679’a gelindiğinde iki işaretle hesap yöntemini geliştirmişti. 1701’de yöntemini Paris’teki akademiyle paylaştı. Bu, iki durumlu düşünmenin dünyadaki ilk örneği sayılmaz.",
    ask: "Bir, iki, dört ve sekiz elma alan kutuların var. Her kutu ya tam dolu ya boş. On elmayı nasıl gösterirsin?",
    idea: "En sağdaki kutu bir elma alır. Bir sola geçince kapasite iki katına çıkar. Dolu kutunun altına 1, boş kutunun altına 0 yazarız. Bu sisteme ikilik sayı sistemi denir.",
    worked: [
      "On elmanın sekizini en büyük kutuya koy. İki kaldı.",
      "Dörtlük kutuyu boş bırak. İki elmayı ikilik kutuya koy.",
      "Birlik kutu da boş. Soldan sağa 1010, yani 8 + 2 = 10.",
    ],
    lab: {
      knob: "Elma sayısı",
      min: 0,
      max: 15,
      start: 10,
      try: "Yediden sekize geç. Üç küçük kutu neden birden boşaldı?",
      run: (n) => {
        const pattern = bin(n, 4),
          weights = [8, 4, 2, 1];
        return {
          result:
            pattern +
            " → " +
            (weights.filter((w) => n & w).join(" + ") || "0") +
            " = " +
            n,
          why:
            n === 8
              ? "Dört, iki ve bir toplam yedi eder. Bir tane daha ekleyince sekizlik kutu dolar."
              : "Sadece altında 1 olan kutuların kapasitelerini topladık.",
          art: dots(4, (i) => {
            const x = 69 + i * 114;
            return (
              label(x, 29, weights[i], ink, 22) +
              box(x - 50, 42, 100, 84, pale, 10, muted) +
              dots(weights[i], (j) =>
                circle(
                  x - 33 + (j % 4) * 22,
                  68 + 32 * Math.floor(j / 4),
                  9,
                  n & weights[i] ? red : cream,
                  muted,
                  1,
                ),
              ) +
              tile(x, 162, pattern[i], n & weights[i] ? teal : pale)
            );
          }),
        };
      },
    },
    explore: [
      [
        1,
        "Yalnız sağdaki kutu dolu. Altındaki 1, elmanın orada olduğunu gösteriyor. Öteki kutular boş olduğu için altlarında 0 var.",
      ],
      [
        7,
        "Dolu kutulardaki kırmızı elmaları sağdan başlayarak say. Bir elmaya iki ve dört ekleyince yedi ediyor. Alttaki sıra 0111.",
      ],
      [
        8,
        "Bir elma daha geldi. Sekiz elmanın hepsi soldaki büyük kutuya sığdığı için altta yalnız en solda 1 var.",
      ],
    ],
    terms: [
      [
        "Kapasite",
        "Kutunun tam dolduğunda alacağı elma sayısı. Üstteki sayı bunu gösterir.",
        "capacity",
      ],
      [
        "Basamak",
        "Yazdığın sayıda her işaretin bulunduğu yer. Burada her kutunun altında bir basamak var.",
        "digit position",
      ],
      [
        "İkilik sayı",
        "Yalnız 0 ve 1 ile yazılan sayı. Her sola gidişte dolu kutunun değeri ikiye katlanır.",
        "binary number",
      ],
    ],
    uses: "Bir aygıt sekiz biti işaretsiz sayı olarak okuyorsa en küçük değer 0, en büyük değer 255 olur. Sıfır da bir desen kullanır.",
    sources: [biography("Leibniz"), nand(2)],
  },
  {
    id: "cs-transistor",
    title: "Transistörle ışığı yönetmek",
    level: 2,
    year: 1947,
    when: "1947 ve 1960",
    link: 14,
    history:
      "1947’de Bell Labs’te John Bardeen ile Walter Brattain nokta temaslı transistörü gösterdi. 1960’ta Mohamed Atalla ve Dawon Kahng farklı bir yapı olan MOS transistörü tanıttı. MOS, metal, oksit ve yarı iletken katmanların adlarından gelir.",
    ask: "Su borusundaki vanayı çevirince suyun akışını değiştirirsin. Elektrikte küçük bir işaret, lambaya giden akışı yönetebilir mi?",
    idea: "Pilin, lambanın ve bağlantıların oluşturduğu düzene devre denir. Elektrik yüklerinin akışına akım denir. Yükleri harekete geçiren elektriksel farka gerilim der, onu volt birimiyle ölçeriz. Transistör akımı denetler. Bu basit MOS modelinde kapı adlı uca uyguladığımız gerilim yeterliyse lamba yolundan akım geçer.",
    worked: [
      "Modelde eşiği 3 volt seçelim. Bunun altını 0, bu değeri ve üstünü 1 sayalım.",
      "Kapı 2 voltta. Yol kesik, lamba sönük.",
      "Kapıyı 4 volta getir. Yol tamam, lamba yanıyor.",
    ],
    lab: {
      knob: "Kapı gerilimi (volt)",
      min: 0,
      max: 5,
      start: 2,
      try: "İki volttan üçe geç. Işığın değiştiği sınıra bak.",
      run: (n) => {
        const on = n >= 3;
        return {
          result: n + " volt → " + (on ? "1 · yanıyor" : "0 · sönük"),
          why: on
            ? "Kapı gerilimi seçtiğimiz eşiğe ulaştı veya onu aştı. Model akıma izin veriyor."
            : "Bu modelde gerilim eşiğe ulaşmadı. Pil bağlı ama lambaya giden yol kesik.",
          art:
            label(92, 35, "Kapı") +
            label(92, 118, n + " V", blue, 28) +
            box(32, 58, 120, 16, pale) +
            box(32, 58, n * 24, 16, blue) +
            line(104, 50, 104, 82, red, 3) +
            label(92, 172, "Eşik 3 V", red, 17) +
            path(
              "M210 71V30H275 M295 30H372V77 M372 123V167H210V124",
              muted,
              4,
            ) +
            line(275, 12, 275, 48, ink, 4) +
            line(295, 20, 295, 40, ink, 4) +
            label(285, 72, "Pil", ink, 17) +
            line(210, 124, on ? 210 : 244, on ? 71 : 82, on ? teal : red, 6) +
            circle(210, 71, 6, ink) +
            circle(210, 124, 6, ink) +
            lamp(372, 100, on) +
            arrow(149, 97, 190, blue),
        };
      },
    },
    explore: [
      [
        2,
        "Mavi çubuk kırmızı çizgiye ulaşmadı. Kırmızı anahtarın ucu üstteki noktaya değmiyor. Akım geçemediği için lamba sönük.",
      ],
      [
        3,
        "Mavi çubuk 3 volt çizgisine değdi. Anahtar iki noktayı bağladı. Akımın izleyeceği yol tamamlanınca lamba yandı.",
      ],
      [
        5,
        "Mavi çubuk eşiği aştı. Model yalnız iki durum gösterdiği için 5 voltta da aynı yanan lambayı ve 1 değerini görüyorsun.",
      ],
    ],
    terms: [
      [
        "Akım",
        "Elektrik yüklerinin hareketi. Bu devrede lambadan akım geçebilmesi için yolun tamamlanması gerekiyor.",
        "electric current",
      ],
      [
        "Gerilim (V)",
        "İki nokta arasındaki elektriksel fark. Volt bunun ölçü birimi, V de kısaltması.",
        "voltage",
      ],
      [
        "Kapı",
        "Transistörün akım geçişini yönettiğimiz ucu. Mavi çubuk bu uçtaki gerilimi gösterir.",
        "gate",
      ],
      [
        "Eşik",
        "Modelde lambanın yanmaya başladığı sınır. Her transistör için 3 volt olması gerekmez.",
        "threshold voltage",
      ],
    ],
    uses: "Gerçek transistör bir anda kusursuz anahtara dönüşmez. Devre tasarımcıları gerilim aralıklarını seçerken gürültüye ve ısınmaya pay bırakır.",
    sources: [
      [
        "Computer History Museum · İlk transistör",
        "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/",
      ],
      [
        "Computer History Museum · MOS",
        "https://www.computerhistory.org/siliconengine/metal-oxide-semiconductor-mos-transistor-demonstrated/",
      ],
    ],
  },
  {
    id: "cs-toplayici",
    title: "Mantık kapılarından tam toplayıcıya",
    level: 2,
    year: 1937,
    when: "1937–1938",
    link: 21,
    history:
      "Claude Shannon, elektrikle yönetilen anahtarların bağlanışını Boole cebiriyle inceleyerek bir toplama devresi de tasarladı. İki girişe önceki sütunun eldesini katmak, daha uzun sayılara geçişi sağlar.",
    ask: "İki lamba da 1 gösteriyor. Toplam neden tek lambaya sığmıyor?",
    idea: "Bir mantık kapısı, giriş bitlerinden bir sonuç üretir. VE kapısı iki bit de 1 ise 1 verir. Özel VEYA, yani XOR, iki bit farklıysa 1 verir. Tam toplayıcı iki sayının bitlerini ve önceki eldeyi toplar. Her iki birlikten bir elde çıkar.",
    worked: [
      "A = 1, B = 1 ve gelen elde 0 olsun.",
      "1 + 1 = 2. İkilik düzende 10 yazılır. Birler sütununda 0 kalır, sola 1 gider.",
      "Gelen elde de 1 olsaydı toplam 3 olurdu. İkilik karşılığı 11 olurdu.",
    ],
    lab: {
      knob: "Giriş düzeni",
      min: 0,
      max: 7,
      start: 6,
      try: "Altıdan yediye geçince yalnız gelen eldeyi değiştirirsin. İki çıkışı karşılaştır.",
      run: (n) => {
        const bits = [n >> 2, (n >> 1) & 1, n & 1],
          s = bits.reduce((a, b) => a + b, 0);
        return {
          result: bits.join(" + ") + " = " + s + " → " + bin(s, 2),
          why:
            "Her iki birlikten bir çift yaptık. " +
            (s >> 1) +
            " çift, " +
            (s % 2) +
            " tek kaldı. Şekilde elde üstte, kalan altta. İkilik sayıyı yazarken eldeyi sola koyarız.",
          art:
            ["A", "B", "Gelen elde"]
              .map(
                (v, i) =>
                  label(76, 36 + i * 67, v, ink, 18) +
                  tile(
                    159,
                    29 + i * 67,
                    bits[i],
                    bits[i] ? teal : pale,
                    48,
                    38,
                  ) +
                  line(185, 29 + i * 67, 203, 96),
              )
              .join("") +
            tile(240, 96, "+", gold, 74, 80, 36) +
            line(277, 96, 316, 64) +
            line(277, 96, 316, 130) +
            tile(345, 64, s >> 1, blue, 50) +
            tile(345, 130, s % 2, teal, 50) +
            label(420, 71, "Elde") +
            label(420, 137, "Kalan"),
        };
      },
    },
    explore: [
      [
        4,
        "Yalnız A girişinde 1 var. Tek bir taşla çift kuramayız. Üstteki mavi kutuda elde 0, altında tek kalan taş için 1 var.",
      ],
      [
        6,
        "B de bir taş getirdi. İki taşla bir çift kurduk. Mavi kutuda 1 çift, altta 0 tek var. İkilik düzende bunu 10 diye yazarız.",
      ],
      [
        7,
        "Gelen elde de 1 oldu. Üç taşın ikisi çift oluşturdu, biri arttı. Üstte ve altta 1 görüyoruz.",
      ],
    ],
    terms: [
      [
        "Giriş",
        "Devreye verdiğimiz değer. A ve B, topladığımız iki sayının aynı konumdaki bitleridir.",
        "input",
      ],
      [
        "Gelen elde",
        "Sağ komşu basamaktaki bir çiftin burada sayılan değeri. Çift varsa 1, yoksa 0 gelir.",
        "carry-in",
      ],
      [
        "Elde",
        "Bu basamakta bir çift kurunca soldaki basamağa aktarılan 1.",
        "carry-out",
      ],
      [
        "Kalan",
        "Çift oluşturduktan sonra bu basamakta kalan teklerin sayısı. Ya 0 ya 1 olur.",
        "sum bit",
      ],
    ],
    uses: "A XOR B sonucuna D diyelim. Gelen elde C ise kalan D XOR C, yeni elde (A VE B) VEYA (D VE C) olur. Sekiz olasılığı da deneyerek iki formülü sınayabilirsin.",
    sources: [
      [
        "MIT · Shannon’ın anahtarlama devreleri",
        "https://dspace.mit.edu/handle/1721.1/11173",
      ],
      nand(2),
    ],
  },
  {
    id: "cs-bellek",
    title: "Bellekte yer ve içerik",
    level: 1,
    year: 1948,
    when: "21 Haziran 1948",
    link: 44,
    history:
      "Manchester’daki Baby adlı deney makinesi, elektronik belleğinde tutulan programı çalıştırdı. Asıl amaç, cam bir tüpün ekranında saklanan işaretlerin defalarca güvenilir biçimde okunabildiğini sınamaktı.",
    ask: "Dört çekmecenin her birinde farklı sayıda taş var. Üçüncü çekmeceyi söylemekle içindeki taş sayısını söylemek aynı bilgi mi?",
    idea: "Bir değeri sonradan bulmak üzere saklayan yere bellek denir. Her çekmeceye bir adres, yani yer numarası veririz. Bilgisayarlarda çoğu kez saymaya 0’dan başlarız. Bir yeri okumak içeriğini öğrenmek, yazmak ise sakladığı değeri değiştirmektir.",
    worked: [
      "İlk çekmece 0, ikincisi 1, üçüncüsü 2 adresinde.",
      "2 adresinde beş taş varsa okuma sonucu 5 olur.",
      "Buraya 3 yazarsan içeriği 3 olur. Adres yine 2 kalır.",
    ],
    lab: {
      knob: "Okunacak adres",
      min: 0,
      max: 3,
      start: 2,
      try: "Adresleri gez. Üçüncü çekmeceyi seçmek için hangi adresi verdin?",
      run: (n) => {
        const values = [3, 0, 5, 2];
        return {
          result: "Adres " + n + " → değer " + values[n],
          why:
            "Soldan " +
            (n + 1) +
            ". çekmeceyi okuduk. " +
            (values[n]
              ? "Diğer çekmecelerin değerleri değişmedi."
              : "Çekmece boş olduğu için 0 okundu."),
          art: dots(4, (i) => {
            const x = 69 + i * 114;
            return (
              label(x, 32, "Adres " + i, ink, 18) +
              box(x - 49, 47, 98, 82, pale, 8, n === i ? red : muted) +
              dots(values[i], (j) =>
                circle(
                  x - 26 + (j % 3) * 26,
                  71 + Math.floor(j / 3) * 30,
                  10,
                  teal,
                ),
              ) +
              (i === n ? tile(x, 163, values[i], blue, 72, 42) : "")
            );
          }),
        };
      },
    },
    explore: [
      [
        0,
        "İlk çekmecenin üstünde 0 yazıyor. İçinde üç taş var. Mavi kutuda gördüğümüz 3, taşların sayısı.",
      ],
      [
        1,
        "Çerçeve ikinci çekmeceye kaydı. Adresi 1, içi boş. Bu yüzden alttaki kutuda 0 yazıyor.",
      ],
      [
        2,
        "Üçüncü çekmeceye 2 adresiyle ulaştık. İçindeki beş taşı okurken ilk çekmecedeki üç taş yerinde kaldı.",
      ],
    ],
    terms: [
      [
        "Bellek",
        "Bir bilgiyi daha sonra bulabilmek için sakladığımız yer. Her çekmece bellekteki bir gözü gösterir.",
        "memory",
      ],
      [
        "Adres",
        "Hangi çekmeceyi açacağını gösteren numara. Burada soldaki ilk çekmece 0 numaralı.",
        "address",
      ],
      [
        "Değer",
        "Seçilen yerde saklanan bilgi. Bu örnekte çekmecenin içindeki taş sayısı.",
        "value",
      ],
      [
        "Okuma",
        "Bir yerdeki değeri değiştirmeden öğrenme. Mavi kutu okuduğumuz değeri gösterir.",
        "read operation",
      ],
    ],
    uses: "Dört adresi 00, 01, 10, 11 olarak iki bitle seçebilirsin. Her çekmecenin kaç bit sakladığı ayrı bir karardır.",
    sources: [
      [
        "Manchester Üniversitesi · Baby",
        "https://curation.cs.manchester.ac.uk/computer50/www.computer50.org/mark1/new.baby.html",
      ],
      nand(3),
    ],
  },
  {
    id: "cs-islemci",
    title: "İşlemci komutları nasıl yürütür?",
    level: 1,
    year: 1945,
    when: "1945 · EDVAC raporu",
    link: 36,
    history:
      "John von Neumann’ın dolaşıma giren EDVAC raporu, komutları ve sayıları aynı bellekte tutan bir bilgisayarın tasarımını anlattı. Tasarımın arkasında bir mühendis ekibinin çalışması vardı.",
    ask: "Aynı makine, parçalarını değiştirmeden bir gün toplama, ertesi gün çıkarma yapabilir mi?",
    idea: "Makinenin fiziksel parçalarına donanım denir. Ne yapacaklarını anlatan programlar yazılımdır. Programın tek bir iş isteğine komut deriz. İşlemci, İngilizce kısaltmasıyla CPU, komutu bellekten alır, anlamını çözer ve uygular. İşlemcinin kendi küçük saklama gözüne yazmaç denir.",
    worked: [
      "Bir yazmaca 3 koy. Sonra içindeki sayıyı bir artır.",
      "Sonuç 4. Yazdır komutuyla dışarı 4 gönder.",
      "Dur komutuyla çalışmayı bitir. Her komut öncekinin bıraktığı durumdan başladı.",
    ],
    lab: {
      knob: "Uygulanan komut",
      min: 0,
      max: 4,
      start: 1,
      try: "Sıfırdan başlayıp birer komut uygula. Sonuç hesaplanır hesaplanmaz ekranda görünüyor mu?",
      run: (n) => {
        const cpu = new CPU(assemble("MOV R0, 3\nINC R0\nOUT R0\nHALT"));
        cpu.run(n);
        const out = cpu.out.trim() || "—";
        return {
          result: "Yazmaç " + cpu.r[0] + " · Ekran " + out,
          why: [
            "Henüz komut alınmadı. Yazmaç başlangıçta sıfır.",
            "İlk komut yazmaca 3 yerleştirdi.",
            "Artırma bitti. Sonuç içeride, henüz dışarı gönderilmedi.",
            "Yazdırma komutu yazmaçtaki değeri ekrana gönderdi.",
            "İşlemci durdu. Önceki değerler korunuyor.",
          ][n],
          art:
            ["3 koy", "1 ekle", "Yazdır", "Dur"]
              .map((t, i) =>
                tile(
                  69 + i * 114,
                  47,
                  t,
                  i + 1 === n ? gold : i < n ? teal : pale,
                  103,
                ),
              )
              .join("") +
            label(125, 116, "Yazmaç") +
            label(355, 116, "Ekran") +
            showRegister(cpu.r[0], out, n >= 3),
        };
      },
    },
    explore: [
      [
        1,
        "Sarı kart “3 koy” diyor. İşlemcinin içindeki saklama gözüne 3 yazıldı. Ekrana henüz bir şey gönderilmedi.",
      ],
      [
        2,
        "İkinci komut 1 ekledi. Yazmaçta 4 var. Yazdırma komutu henüz çalışmadığı için Ekran kutusunda yalnız bir çizgi var.",
      ],
      [
        3,
        "Sarı kart şimdi “Yazdır” diyor. İşlemci 4 sayısını ekrana gönderdi. Yazmaçtaki 4 de yerinde kaldı.",
      ],
    ],
    terms: [
      [
        "Komut",
        "Makineye yapmasını söylediğimiz tek iş. Her kart bir komutu gösteriyor.",
        "instruction",
      ],
      [
        "Program",
        "Makinenin hangi işleri hangi sırayla yapacağını anlatan komutlar.",
        "program",
      ],
      [
        "İşlemci (CPU)",
        "Bilgisayarın komutları alıp yerine getiren parçası.",
        "central processing unit",
      ],
      [
        "Yazmaç",
        "İşlemcinin içindeki küçük saklama yeri. Bu program 3 sayısını ve sonra yeni sonucu burada tutar.",
        "register",
      ],
    ],
    uses: "Atlas-8 öğretim işlemcisinde bu deney gerçekten dört komut yürütür. Gerçek işlemcilerde birkaç komutun hazırlıkları örtüşebilir. Bir komutun süresi her zaman tek saat darbesi değildir.",
    sources: [museum(1945), nand(5)],
  },
  {
    id: "cs-makine-dili",
    title: "Makine dili ve komut baytları",
    level: 2,
    year: 1949,
    when: "6 Mayıs 1949 · EDSAC",
    link: 49,
    history:
      "Cambridge’de EDSAC ilk programını çalıştırdı. Başlangıç komutları delikli şeritteki simgeleri makine komutlarına dönüştürüyordu. Deneydeki sayılar Atlas-8 adlı eğitim makinesine aittir.",
    ask: "“Üç taşı ilk göze koy” sözünde yapılacak iş, yer ve sayı ayrı. Bunu yalnız sayılarla nasıl tarif edersin?",
    idea: "Makine dili, işlemcinin bit dizilerine verdiği anlamdır. Assembly, aynı işleri kısa adlarla yazma yoludur. Atlas-8’de MOV yerleştir, R0 ilk yazmaç, OUT yazdır, HALT dur demektir. Çevirici bu adları baytlara dönüştürür.",
    worked: [
      "MOV R0, 5 komutu 1, 0, 5 baytlarını üretir. Sırayla iş, yer ve değerdir.",
      "OUT R0 iki bayt üretir. 16 yazdırmayı, 0 ilk yazmacı seçer.",
      "HALT için tek bir 0 yeter. Altı baytın tamamı 1 0 5 16 0 0 olur.",
      "İşlemci 5 yazıp durur. Üç farklı konumdaki 0, bulunduğu yere göre anlam kazanır.",
    ],
    lab: {
      knob: "Yerleştirilecek sayı",
      min: 0,
      max: 15,
      start: 5,
      try: "Beşi altı yap. MOV satırındaki üç bayttan hangisi değişiyor?",
      run: (n) => {
        const code = assemble(`MOV R0, ${n}\nOUT R0\nHALT`),
          cpu = new CPU(code);
        cpu.run();
        return {
          result: "MOV R0, " + n + " → çıktı " + cpu.out.trim(),
          why:
            "Üçüncü bayt " +
            bin(code.bytes[2]) +
            " oldu. Komutun ve yazmacın numarası sabit kaldı.",
          art:
            ["İş", "Yer", "Değer"]
              .map(
                (s, i) =>
                  label(83 + 157 * i, 33, s) +
                  tile(
                    83 + i * 157,
                    77,
                    bin(code.bytes[i]),
                    i === 2 ? teal : blue,
                    145,
                    43,
                    19,
                  ),
              )
              .join("") +
            label(240, 138, "Programın altı baytı", muted, 17) +
            code.bytes
              .map((v, i) =>
                tile(65 + i * 70, 170, v, i === 2 ? gold : pale, 58, 37),
              )
              .join(""),
        };
      },
    },
    explore: [
      [
        1,
        "İş kutusunda 00000001 yazıyor. Bu makine için anlamı “koy”. Ortadaki sekiz sıfır, ilk saklama gözünü seçiyor.",
      ],
      [
        5,
        "Şimdi 5 koyuyoruz. Sağdaki 00000101, alttaki sarı 5 ile aynı sayı. Bir 4 ve bir 1 birlikte 5 eder.",
      ],
      [
        6,
        "Bu kez 4 ile 2 birleşip 6 etti. Yalnız Değer kutusu 00000110 oldu. İş de sayıyı koyduğumuz yer de aynı kaldı.",
      ],
    ],
    terms: [
      [
        "Bayt",
        "Yan yana sekiz bit. Burada her biri 0 ile 255 arasında bir sayı tutuyor.",
        "byte",
      ],
      [
        "MOV",
        "Bir değeri belirtilen yere koyan komut. İlk kutudaki sayı bu işin kodu.",
        "move instruction",
      ],
      [
        "R0",
        "İşlemcinin içindeki ilk saklama gözünün adı. Adındaki 0 hangi gözü kullanacağımızı söyler.",
        "register zero",
      ],
      [
        "Çıktı",
        "Programın bize gösterdiği bilgi. Burada OUT komutu R0 içindeki sayıyı ekrana gönderir.",
        "output",
      ],
    ],
    uses: "İki işlemci aynı komutun adını tanısa bile kodlamaları farklı olabilir. Derlenmiş bir programı taşırken hedef işlemcinin komut kümesine bakarız.",
    sources: [
      [
        "Cambridge · EDSAC tarihçesi",
        "https://www.cl.cam.ac.uk/events/EDSAC99/history.html",
      ],
      nand(6),
    ],
  },
  {
    id: "cs-degisken",
    title: "Değişken ve atama",
    year: 1957,
    when: "1957 · FORTRAN",
    level: 1,
    link: 470,
    history:
      "IBM’de John Backus ve ekibi FORTRAN’ı kullanıma sundu. Bilim insanları birçok işlemi tek tek makine komutlarıyla yazmak yerine tanıdık formüllerle ifade edebildi.",
    ask: "Kavanozun üstünde “boncuk” yazıyor. İçine üç boncuk daha atınca kavanozun adı da değişir mi?",
    idea: "Değişken, sakladığımız değere verdiğimiz addır. Bir ada değer koymaya atama denir. Atlas dilinde let yeni ad açar. Atama satırında = işaretinin sağını hesaplar, sonucu soldaki ada koyarız.",
    worked: [
      "let tas = 4 yaz. Böylece tas adlı yerde 4 saklanır.",
      "tas = tas + 3 satırında önce sağdaki tas okunur. 4 + 3 işlemi 7 verir.",
      "Yeni değer 7 eskisinin yerine geçer. print(tas) satırı onu yazdırır. Burada 4 ile 7 eşittir demedik.",
    ],
    lab: {
      knob: "Eklenen taş",
      min: 0,
      max: 9,
      start: 3,
      try: "Eklenen taşı sıfıra indir. Sağ tarafın değeri kaç oldu?",
      run: (n) => {
        const out = execute(
          "let tas = 4\ntas = tas + " + n + "\nprint(tas)",
        ).cpu.out.trim();
        return {
          result: "tas = tas + " + n + "  →  " + out,
          why:
            "Başlangıç hep 4. Program önce 4 + " +
            n +
            " işlemini yapıp " +
            out +
            " değerini aynı yere yazdı.",
          art:
            label(86, 49, "Önce") +
            label(240, 49, "Ekle") +
            label(394, 49, "Sonra") +
            showMove("4", "+" + n, out) +
            label(240, 164, "print(tas) → " + out, teal),
        };
      },
    },
    explore: [
      [
        0,
        "Soldaki 4, tas adını verdiğimiz yerde duruyor. Hiç taş eklemediğimiz için sağdaki kutuda da 4 var.",
      ],
      [
        1,
        "Ortadaki +1 bir taş daha geldiğini anlatıyor. Değişkenin adı hâlâ tas, bu adla sakladığımız sayı 5 oldu.",
      ],
      [
        3,
        "Bu deneme de 4 ile başladı. Önce 4 ile 3 toplandı. Sonra tas adıyla 7 saklandı. Altta print bu yeni sayıyı gösteriyor.",
      ],
    ],
    terms: [
      [
        "Değişken",
        "Bir değeri saklamak ve sonra bulmak için kullandığımız ad. Bu örnekte adı tas.",
        "variable",
      ],
      [
        "let",
        "Atlas dilinde yeni bir değişkene ad verip ilk değerini koymak için kullandığımız sözcük.",
        "variable declaration",
      ],
      [
        "= işareti",
        "Bu kodda “sağdakini hesapla, sonucu soldaki adla sakla” demek.",
        "assignment operator",
      ],
      [
        "print(tas)",
        "Parantez içinde hangi bilgiyi görmek istediğimizi söylüyoruz. Bu satır tas değişkeninin değerini ekrana yazdırır.",
        "print the stone count",
      ],
    ],
    uses: "Aynı değişken bellekte veya işlemcinin bir yazmacında tutulabilir. Bir ad, değer değiştikçe sabit bir adresi garanti etmez.",
    sources: [
      ["IBM · Fortran", "https://www.ibm.com/history/fortran"],
      language("statements-and-state", "Değişkenler"),
    ],
  },
  {
    id: "cs-kosul",
    title: "Koşul ve dallanma",
    year: 1960,
    when: "1960 · ALGOL 60",
    level: 1,
    link: 57,
    history:
      "ALGOL 60 dilinin raporu bir koşula göre hangi komutun seçileceğini tarif etti. Bu dil, algoritmaları başka insanların da okuyabileceği biçimde yazmak için kullanıldı.",
    ask: "Elinde bilet varsa kapıdan geç. Ardından herkes bahçede buluşsun. Bileti olmayan hangi adımı atlar?",
    idea: "Koşul, cevabına göre yol seçtiğimiz bir sorudur. Yol seçmeye dallanma deriz. Atlas dilinde if ile end arasını, if’ten sonraki sayı sıfırsa atlarız. Diğer sayılarda bu kısmı bir kez çalıştırırız.",
    worked: [
      "let b = 1 bir bilet bulunduğunu anlatsın. if b ile soruyu sor.",
      "Sonraki satıra print(1), bir altına end yaz. 1 kapıdan geçtiğimizi bildirsin.",
      "En sona print(2) yaz. 2 buluşmayı anlatsın. Bilet varsa 1 ve 2, yoksa yalnızca 2 görünür.",
    ],
    lab: {
      knob: "Bilet sayısı",
      min: 0,
      max: 3,
      start: 0,
      try: "Sıfırdan bire, sonra üçe geç. Üç bilet, kapı komutunu üç defa çalıştırır mı?",
      run: (n) => {
        const out = execute(
          "let b = " + n + "\nif b\nprint(1)\nend\nprint(2)",
        ).cpu.out.trim();
        return {
          result: "Yazılanlar  " + out,
          why: n
            ? "Sıfırdan farklı bir sayı kapı yolunu açar. Koşul bir kez sınandığı için tek bir 1 yazıldı."
            : "Bilet yok. Program 1’i atlar. 2 iki yolun da sonunda yazılır.",
          art:
            path("M80 100 L160 48 H300 L400 100", n ? teal : pale, 5) +
            path("M80 100 L160 152 H300 L400 100", n ? pale : teal, 5) +
            tile(76, 100, "b = " + n, blue, 99) +
            tile(231, 48, "1 · Geç", n ? teal : pale, 125) +
            tile(231, 152, "Atla", n ? pale : teal, 125) +
            tile(402, 100, "2 · Buluş", teal, 135),
        };
      },
    },
    explore: [
      [
        0,
        "Mavi kutudaki 0, bilet olmadığını söylüyor. Renkli yol alttan geçiyor. Kapıyı atlayıp yalnız buluşma için 2 yazdık.",
      ],
      [
        1,
        "Bir bilet kapıyı açtı. Renkli yol yukarıdan geçiyor. Önce geçiş için 1, ardından buluşma için 2 yazdık.",
      ],
      [
        3,
        "Üç biletle de aynı yolu izledik. Program bileti bir kez kontrol ettiği için çıktıda yine tek bir 1 var.",
      ],
    ],
    terms: [
      [
        "b",
        "Bilet sayısına verdiğimiz kısa ad. Mavi kutu bu sayıyı gösterir.",
        "ticket count",
      ],
      [
        "if",
        "Sıradaki işi yapıp yapmayacağımızı belirler. Bu örnekte en az bir bilet varsa kapıdan geçeriz.",
        "if statement",
      ],
      [
        "end",
        "Burada koşula bağlı işlerin bittiği yer. Ardındaki buluşma adımı herkese açık.",
        "end of the block",
      ],
      [
        "Dallanma",
        "Bir koşulun sonucuna göre yollardan birini seçme. Şekilde seçilen yol renkli.",
        "branching",
      ],
    ],
    uses: "Bir işlemci koşula göre sıradaki komutun adresini değiştirebilir. Bir kapının açılma kuralını sınarken hem geçişi hem reddi ayrı ayrı denemek gerekir.",
    sources: [algol, language("control-flow", "Koşullar")],
  },
  {
    id: "cs-dongu",
    title: "Döngü ve bitiş koşulu",
    year: 1843,
    when: "1843 · Ada Lovelace’ın notları",
    level: 1,
    link: 58,
    history:
      "Ada Lovelace, Charles Babbage’ın tasarladığı Analitik Makine için notlar yayımladı. Tekrar kullanılacak işlem dizilerini çevrimler olarak açıkladı. Buradaki geri sayım güncel bir örnek.",
    ask: "Merdivende her adımda bir basamak in. Yere gelince dur. Boyu farklı merdivenler için aynı tarifi kullanabilir misin?",
    idea: "Aynı işi yeniden yapan komut grubuna döngü deriz. Atlas dilinde while, her turdan önce bir sayı okur. Sıfırsa end ile biten grubu atlayıp çıkar. Değilse grubu çalıştırır ve başa döner.",
    worked: [
      "let n = 3 ile başla. while n yaz. 3 sıfır olmadığı için içeri gir.",
      "print(n) sayıyı yazsın. n = n - 1 sayıyı bir azaltsın. end ile başa dön.",
      "Önce 3, sonra 2, sonra 1 yazılır. Artık n sıfırdır. Yeni tur başlamaz, 0 yazılmaz.",
    ],
    lab: {
      knob: "Başlangıç basamağı",
      min: 0,
      max: 7,
      start: 4,
      try: "Birden başla. Sonra sıfırdan başla. İlk sınama ne zaman yapılır?",
      run: (n) => {
        const out = execute(
          "let n = " + n + "\nwhile n\nprint(n)\nn = n - 1\nend",
        ).cpu.out.trim();
        return {
          result: out ? "Yazılanlar  " + out : "Sayı yazılmadı",
          why: n
            ? "Her turda n bir azaldı. " +
              n +
              " turdan sonra yapılan son sınama sıfır buldu."
            : "İlk sınama daha yazdırma başlamadan sıfır buldu.",
          art:
            dots(n + 1, (i) => {
              const h = 22 + 15 * (n - i),
                x = 240 + (i - n / 2) * 56;
              return (
                box(x - 24, 165 - h, 48, h, i === n ? gold : teal, 4) +
                label(x, 155 - h, n - i, i === n ? red : ink)
              );
            }) + label(240, 191, "0 geldiğinde dur", muted, 17),
        };
      },
    },
    explore: [
      [
        0,
        "Yalnızca sarı basamak var. Daha ilk adımı atmadan 0 gördüğümüz için sayı yazdırmadan durduk.",
      ],
      [
        1,
        "Bir basamak yukarıdan başladık. Önce 1 yazdık, bir basamak indik. Sarı 0’a gelince durduk.",
      ],
      [
        4,
        "Dört yeşil basamağı soldan sağa izle. Her inişten önce bulunduğumuz sayıyı yazdık. Sıra 4, 3, 2, 1 oldu.",
      ],
    ],
    terms: [
      [
        "n",
        "Üzerinde durduğumuz basamağın sayısı. Her inişte bir azalıyor.",
        "current step number",
      ],
      [
        "Döngü",
        "Bir işi aynı kuralla tekrarlama. Burada sayı yazıp bir basamak iniyoruz.",
        "loop",
      ],
      [
        "Tur",
        "Tekrar edilen işin bir kez yapılması. Dört basamak dört tur sürüyor.",
        "iteration",
      ],
      [
        "while n",
        "Her turun başında n değerine bak. Bu dilde n sıfıra gelince döngüden çık.",
        "while n is nonzero",
      ],
    ],
    uses: "Bitişi kanıtlamak için her turda azalan, sıfırın altına inmeyen bir tam sayı bulabiliriz. Burada kalan basamak sayısı bu işi görür.",
    sources: [
      ["Ada Lovelace · Notlar", "https://www.fourmilab.ch/babbage/sketch.html"],
      language("control-flow", "Döngüler"),
    ],
  },
  {
    id: "cs-fonksiyon",
    title: "Fonksiyon ve geri dönüş",
    year: 1949,
    when: "1949 · EDSAC",
    level: 2,
    link: 61,
    history:
      "Cambridge’de EDSAC ekibi sık gereken işlemleri tekrar kullanmak için alt programlar hazırladı. David Wheeler, işi bitince çağrıldığı yere dönen alt programlar üzerinde çalıştı.",
    ask: "İki eldiven bir çift ediyor. Çift sayısını verdiğinde eldiven sayısını söyleyen bir kutu yapabilir misin?",
    idea: "Fonksiyon, bir ad verip çağırabildiğimiz küçük bir program parçasıdır. Girdi ona verdiğimiz şey, dönüş değeri bize verdiği yanıttır. Parametre, içeride girdinin yerini tutan addır.",
    worked: [
      "Atlas dilinde fn iki(x) = x + x satırı bir fonksiyon tanımlar. x parametredir.",
      "iki(3) yazmak onu 3 girdisiyle çağırır. Gövde, yani x + x kısmı, 3 + 3 hesaplar.",
      "6 çağrının yerine döner. print(iki(3)) ekrana 6 yazar.",
    ],
    lab: {
      knob: "Çift sayısı",
      min: 0,
      max: 9,
      start: 4,
      try: "Beş çift seç. Tek tek saymadan önce fonksiyonun yanıtını tahmin et.",
      run: (n) => {
        const out = execute(
          "fn iki(x) = x + x\nprint(iki(" + n + "))",
        ).cpu.out.trim();
        return {
          result: "iki(" + n + ") → " + out,
          why:
            "x yerine " +
            n +
            " konur. " +
            n +
            " + " +
            n +
            " = " +
            out +
            ". Aynı tanım farklı girdileri işleyebilir.",
          art:
            label(240, 28, "x + x") +
            dots(n, (i) => {
              const x = 240 + (i - (n - 1) / 2) * 49;
              return (
                box(x - 19, 42, 38, 76, pale, 15) +
                circle(x, 63, 13, teal) +
                circle(x, 97, 13, blue)
              );
            }) +
            label(240, 166, n + " çift → " + out + " eldiven", teal),
        };
      },
    },
    explore: [
      [
        1,
        "Bir çift eldiveni iki noktayla gösterdik. Üstteki sol el, alttaki sağ el için. Birer taneden toplam iki eldiven var.",
      ],
      [
        3,
        "Üç çift yan yana. Üst sırada üç, altta üç eldiven var. İki sırayı topladığımız için iki(3) bize 6 veriyor.",
      ],
      [
        0,
        "Hiç çift gelmeyince iki sıra da boş kaldı. Aynı toplama kuralı yine işliyor. Sıfırla sıfırı toplarsak sonuç 0.",
      ],
    ],
    terms: [
      [
        "Fonksiyon",
        "Bir adla tekrar kullanabileceğimiz işlem. Burada iki adlı işlem çiftlerden eldiven sayısını buluyor.",
        "function",
      ],
      [
        "x",
        "Çift sayısının yerini tutan harf. x + x yazınca aynı sayı iki kez toplanır.",
        "parameter",
      ],
      [
        "iki(3)",
        "Adı iki olan işlemi 3 sayısıyla çalıştır demek. İşlemi böyle başlatmaya çağrı diyoruz.",
        "call the function with 3",
      ],
      [
        "Dönüş değeri",
        "İşlemin çağrıldığı yere verdiği yanıt. Örneğin üç çift için 6.",
        "return value",
      ],
    ],
    uses: "Atlas-8’de CALL geri dönüş adresini saklar. RET bu adresi kullanır. Böylece aynı fonksiyon farklı yerlerden çağrılınca her defasında doğru satıra dönülür.",
    sources: [
      [
        "Cambridge · EDSAC tarihçesi",
        "https://www.cl.cam.ac.uk/events/EDSAC99/history.html",
      ],
      language("functions", "Fonksiyonlar"),
    ],
  },
  {
    id: "cs-derleyici",
    title: "Derleyici ve komutlara çeviri",
    year: 1952,
    when: "1952 · A-0",
    level: 2,
    link: 88,
    history:
      "Grace Hopper, UNIVAC için A-0 sistemini geliştirdi. Önceden yazılmış işlem parçalarını bir araya getirerek program hazırlamayı kolaylaştırdı. Sonraki derleyiciler daha karmaşık ifadeleri de çözümledi.",
    ask: "Sen print(7) yazıyorsun. İşlemci ise sayı dizilerini tanıyor. Arada ne olur?",
    idea: "Bir dilde yazılmış programı başka bir dile çeviren programa derleyici denir. Atlas derleyicisi yazıyı parçalara ayırır, hangi parçanın hangisine bağlı olduğunu bulur ve komutlar üretir. Sonra assembler adlı çevirici komutları baytlar hâline getirir.",
    worked: [
      "print(7) dört parçadır. print, açılan parantez, 7 ve kapanan parantez.",
      "print bir yazdırma isteği, 7 onun girdisidir. Çeviri önce MOV R0, 7 ile sayıyı yazmaca koyar.",
      "OUT R0 ve HALT eklenir. Altı bayt oluşur. Ancak işlemci bunları çalıştırınca 7 görünür.",
    ],
    lab: {
      knob: "Yazdırılacak sayı",
      min: 0,
      max: 99,
      start: 9,
      try: "9’dan 10’a geç. İki rakam yazınca programın bayt sayısı artıyor mu?",
      run: (n) => {
        const { program, cpu, asm, tokens } = execute("print(" + n + ")");
        return {
          result:
            tokens.length +
            " parça → " +
            cpu.ticks +
            " komut → " +
            program.bytes.length +
            " bayt",
          why:
            "Çıktı " +
            cpu.out.trim() +
            ". " +
            n +
            " tek sayı olarak okunur. 0 ile 255 arasında olduğu için değer tek bayta sığar.",
          art:
            label(240, 32, "print(" + n + ")", ink, 24) +
            asm
              .split("\n")
              .map((t, i) => tile(90 + i * 150, 86, t, blue, 144, 46, 18))
              .join("") +
            program.bytes
              .map((v, i) =>
                tile(65 + i * 70, 157, v, i === 2 ? gold : pale, 59),
              )
              .join(""),
        };
      },
    },
    explore: [
      [
        9,
        "Üstteki print(9) dört parçadan oluşuyor. Bunlar print, açılan parantez, 9 ve kapanan parantez. Mavi kutularda üç komut var.",
      ],
      [
        10,
        "10 iki rakamla yazılıyor ama tek bir sayı. Bu yüzden üstte yine dört parça, altta altı kutu var.",
      ],
      [
        99,
        "Sarı kutuda şimdi 99 var. Sayı tek bayta sığdığı için komutların yerleri değişmedi. Program yine altı bayt tutuyor.",
      ],
    ],
    terms: [
      [
        "Derleyici",
        "Yazdığımız programı başka bir dile çeviren program. Burada mavi kutulardaki komutları üretir.",
        "compiler",
      ],
      [
        "Parça",
        "Yazıyı okurken bir bütün saydığımız sayı, sözcük ya da işaret. 99 tek parçadır.",
        "token",
      ],
      [
        "Bayt",
        "Sekiz tane 0 veya 1’den oluşan grup. Her alt kutu bir grubun sayı değerini gösterir.",
        "byte",
      ],
      [
        "MOV, OUT, HALT",
        "Sırasıyla sayıyı sakla, ekrana yaz ve dur. Makine bu üç işi yapıyor.",
        "move, output, halt",
      ],
    ],
    uses: "İyi bir derleyici aynı sonucu daha az işlemle üretebilir. Örneğin 2 + 3 ifadesini çeviri sırasında 5 yaparsa işlemci her çalıştırmada toplamak zorunda kalmaz.",
    sources: [museum(1952), nand(6)],
  },
  {
    id: "cs-dogruluk",
    title: "Programı sınamak ve doğruluğu kanıtlamak",
    year: 1969,
    when: "1969 · EWD249",
    level: 3,
    link: 11,
    history:
      "Edsger Dijkstra, yapısal programlama notlarında denemelerin bir hatayı ortaya çıkarabildiğini, yalnızca bazı girdileri denemenin ise genel doğruluğu göstermeye yetmediğini anlattı.",
    ask: "Sayaç, gelen her kişide bir artacak. İlk yüz kişiyi doğru saydıysa en kalabalık günde ona güvenebilir misin?",
    idea: "Önce programdan ne beklediğimizi yazarız. Bir test, belirli bir girdide gerçek sonucu beklenenle karşılaştırır. Kanıt ise belirtilen bütün girdileri kapsayan bir gerekçe sunar. Küçük ve sonlu bir kümede bütün girdileri denemek de mümkün olabilir.",
    worked: [
      "Atlas-8’de bir bayt 0 ile 255 arasını saklar. Beklentimiz n’den sonra n + 1 görmek.",
      "0 ile 254 arasında sonuç en çok 255’tir. Dolayısıyla her sonuç sığar.",
      "n = 255 için sonuç 256 olmalıydı. Makine düşük sekiz biti tutar ve 0 gösterir. Buna taşma deriz.",
      "İstenen aralık 255’i içeriyorsa daha büyük bir saklama alanı kullan veya sınırda açıkça hata ver.",
    ],
    lab: {
      knob: "Sayaç değeri",
      min: 250,
      max: 255,
      start: 254,
      try: "En büyük girdiyi dene. Ekranın beklentiden ayrıldığı ilk değeri bul.",
      run: (n) => {
        const v = Number(execute("print(" + n + " + 1)").cpu.out),
          ok = v === n + 1;
        return {
          result: ok ? "Test geçti" : "Karşı örnek bulundu",
          why: ok
            ? "Matematiksel sonuç tek baytın sınırını aşmadı. Diğer girdiler için henüz bir şey söylemedik."
            : "256 ikilikte dokuz basamak ister. Son sekiz basamağı sıfırdır. Program beklenen sonucu vermedi.",
          art:
            label(124, 45, "Beklenen") +
            label(356, 45, "Atlas-8") +
            tile(124, 104, n + 1, blue, 148, 63, 30) +
            tile(356, 104, v, ok ? teal : red, 148, 63, 30) +
            label(240, 114, ok ? "=" : "≠", ink, 30) +
            label(240, 178, n + " + 1", muted),
        };
      },
    },
    explore: [
      [
        250,
        "Sayaç 250 kişide. Bir kişi daha geldi. Beklediğimiz 251 ile makinenin verdiği 251 yan yana. Bu deneme doğru çıktı.",
      ],
      [
        254,
        "İki kutuda da 255 var. Bir baytla saklayabildiğimiz en büyük sayıya geldik. Henüz onu aşmadık.",
      ],
      [
        255,
        "Bir kişi daha geldiğinde 256 bekledik. Sekiz yere sığmayan soldaki 1 kayboldu. Kırmızı kutuda kalan sekiz sıfırın değeri 0.",
      ],
    ],
    terms: [
      [
        "Test",
        "Seçtiğimiz bir durumda programı çalıştırıp verdiği yanıtı beklediğimiz yanıtla karşılaştırma.",
        "test",
      ],
      [
        "≠",
        "İki yanındaki değerler birbirinden farklı. Örneğin 256 ≠ 0.",
        "not equal to",
      ],
      [
        "Taşma",
        "Sonuç ayrılan yere sığmadığında olur. Bu makinede en sağdaki sekiz bit kalır.",
        "overflow",
      ],
      [
        "Karşı örnek",
        "Bir kuralın her zaman doğru olamayacağını gösteren tek bir durum. Burada sayaç 255 iken bir kişi daha geliyor.",
        "counterexample",
      ],
    ],
    uses: "Bir döngü için her tur başında doğru kalan bir özellik buluruz. Buna değişmez denir. Örneğin bir sepete tek tek taş aktarırken iki sepetin toplamı değişmez. Ayrıca işlemin bittiğini ayrı göstermeliyiz.",
    sources: [
      [
        "Dijkstra · Yapısal programlama notları",
        "https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD249/EWD249.html",
      ],
      logic,
    ],
  },
  {
    id: "cs-yigin",
    title: "Veri yapıları, kuyruk ve yığın",
    year: 1960,
    when: "1960 · Lisp makalesi",
    level: 2,
    link: 77,
    history:
      "John McCarthy’nin Lisp makalesi, simgeleri listeler hâlinde işleyerek hesap yapmayı gösterdi. Listeye hangi uçtan erişeceğimiz, onunla hangi işi kolayca yapabileceğimizi belirler.",
    ask: "A, B, C sırayla geldi. Bir bilet sırasında önce kimi çağırırsın? Aynı harfli tabakları üst üste koyarsan hangisini önce kaldırırsın?",
    idea: "Veri, sakladığımız bilgidir. Veri yapısı, bu bilgiyi düzenleme ve ona erişme yöntemidir. Kuyrukta ilk giren ilk çıkar. Buna FIFO denir. Yığında son giren ilk çıkar. Buna LIFO denir.",
    worked: [
      "A, B, C sırasıyla hem sıraya girsin hem de yığına eklensin.",
      "Kuyruğun başından A’yı al. B ile C bekler. Sıradaki B’dir.",
      "Yığının tepesinden C’yi al. A ile B kalır. Tepede B vardır.",
    ],
    lab: {
      knob: "Çıkarılan öğe sayısı",
      min: 0,
      max: 5,
      start: 1,
      try: "İki öğe çıkar. Soldaki sıranın ve sağdaki tabakların hangileri kaldı?",
      run: (n) => {
        const q = "ABCDE".slice(n),
          s = "ABCDE".slice(0, 5 - n);
        return {
          result:
            "Sıradaki " +
            (q[0] || "yok") +
            " · Tepedeki " +
            (s.at(-1) || "yok"),
          why:
            "Kuyruk soldan, yığın üstten eksilir. " +
            (n === 5
              ? "İkisi de boş. Yeniden çıkarmadan önce bir öğe ekle."
              : "Her birinde " + (5 - n) + " öğe kaldı."),
          art:
            label(139, 49, "Kuyruk") +
            dots(5, (i) =>
              tile(39 + i * 50, 99, "ABCDE"[i], i < n ? pale : blue, 43),
            ) +
            label(139, 160, "İlk gelen solda", muted, 17) +
            label(381, 25, "Yığın") +
            dots(5, (i) =>
              tile(
                381,
                176 - i * 32,
                "ABCDE"[i],
                i < 5 - n ? teal : pale,
                105,
                28,
                18,
              ),
            ),
        };
      },
    },
    explore: [
      [
        0,
        "A ilk geldiği için solda sıranın başında. Tabakları da A’dan başlayarak dizdik. Bu yüzden A en altta, son gelen E en üstte.",
      ],
      [
        1,
        "Soluk kutular çıkanları gösteriyor. Kuyruktan ilk gelen A ayrıldı. Yığından ise üstteki E tabağını aldık.",
      ],
      [
        4,
        "Dörder öğe çıktı. Kuyrukta sona gelen E bekliyor. Yığında öteki tabakların altında kalmış olan A duruyor.",
      ],
    ],
    terms: [
      [
        "Öğe",
        "Sakladığımız şeylerden biri. Burada her öğeyi bir harf gösteriyor.",
        "item",
      ],
      [
        "Kuyruk (FIFO)",
        "Yeni gelenin en arkaya geçtiği, öndekinin ilk çıktığı sıra.",
        "queue (first in, first out)",
      ],
      [
        "Yığın (LIFO)",
        "Üste ekleyip üstten aldığımız dizi. En son koyduğumuz tabak ilk çıkar.",
        "stack (last in, first out)",
      ],
    ],
    uses: "Bir yazı düzenleyicinin geri alma geçmişi yığın gibi çalışabilir. Yazıcıya gönderilen belgeler ise geliş sırasına göre işleniyorsa bir kuyruk oluşturur.",
    sources: [lisp, princeton("13stacks", "Kuyruk ve yığın")],
  },
  {
    id: "cs-arama",
    title: "İkili arama ve yarıya indirme",
    year: 1946,
    when: "1946 · Yayımlanan tarif",
    level: 2,
    link: 106,
    history:
      "İkili arama için 1946’da bir tarif yayımlandı. 2006’da Joshua Bloch, yaygın bir Java uygulamasında iki büyük konum numarasını toplamanın yanlış bir orta nokta verebildiğini gösterdi.",
    ask: "Sıraya dizili yedi kapının numaraları küçükten büyüğe gidiyor. Aradığın kapıyı en çok üç bakışta bulabilir misin?",
    idea: "Bir problemi çözmek için izlediğimiz açık ve sonlu adımlar dizisine algoritma denir. İkili arama, sıralı dizinin ortasına bakar. Aranan daha büyükse ortayı ve sol yarıyı, daha küçükse ortayı ve sağ yarıyı eler.",
    worked: [
      "Dizi 2, 4, 6, 8, 10, 12, 14 olsun. 10 arıyoruz.",
      "Ortadaki 8 küçük. Sadece 10, 12, 14 kalır.",
      "Yeni orta 12 büyük. Sadece 10 kalır. Üçüncü bakışta bulduk.",
    ],
    lab: {
      knob: "Aranan kapı",
      min: 1,
      max: 15,
      start: 10,
      try: "Önce 8, sonra 9 ara. Bulunmayan bir sayıda ne zaman durabilirsin?",
      run: (n) => {
        const a = [2, 4, 6, 8, 10, 12, 14],
          seen: number[] = [];
        let l = 0,
          r = a.length - 1;
        while (l <= r) {
          const i = l + Math.floor((r - l) / 2);
          seen.push(a[i]);
          if (n === a[i]) break;
          if (n > a[i]) l = i + 1;
          else r = i - 1;
        }
        const found = seen.at(-1) === n;
        return {
          result: (found ? "Bulundu" : "Yok") + " · " + seen.length + " bakış",
          why: found
            ? "Son karşılaştırılan sayı " +
              n +
              " ile aynı. Önceki adımlarda yalnızca cevabı içeremeyecek konumları eledik."
            : "Sol sınır sağ sınırı geçti. Aranacak konum kalmadığından " +
              n +
              " bu dizide yok.",
          art:
            label(240, 31, "Aranan " + n) +
            dots(7, (i) =>
              tile(
                48 + 64 * i,
                79,
                a[i],
                a[i] === n ? teal : seen.includes(a[i]) ? gold : pale,
                54,
              ),
            ) +
            label(240, 137, "Bakış sırası", muted, 17) +
            label(240, 173, seen.join(" → "), blue, 24),
        };
      },
    },
    explore: [
      [
        8,
        "Önce ortadaki kapıya baktık. Numarası tam aradığımız 8. Alttaki sırada yalnızca 8 var, başka kapıya bakmadık.",
      ],
      [
        12,
        "8 küçük kaldı. Soldaki kapıların hepsi daha da küçük. Sağda kalan üç kapının ortasına bakınca 12’yi bulduk.",
      ],
      [
        9,
        "8’in sağına, sonra 12’nin soluna baktık. Geriye bir tek 10 kaldı. O da büyük geldi. 9 yazan kapı yok.",
      ],
    ],
    terms: [
      [
        "Algoritma",
        "Bir işi nasıl tamamlayacağımızı adım adım söyleyen tarif.",
        "algorithm",
      ],
      [
        "Sıralı dizi",
        "Belli bir kurala göre yan yana koyduğumuz öğeler. Burada kapı numaraları sağa doğru büyüyor.",
        "sorted array",
      ],
      [
        "Eleme",
        "Cevabın olamayacağı yerleri aramadan çıkarma. Numaralar sıralı olunca bir kerede birçok kapıyı eleyebiliriz.",
        "elimination",
      ],
      [
        "İkili arama",
        "Ortadaki sayıyı kontrol etme ve gerekirse kalan iki taraftan yalnız birinde aramayı sürdürme.",
        "binary search",
      ],
    ],
    uses: "Negatif olmayan sol ve sağ konumların ortasını bulurken önce sağdan solu çıkar. Farkın yarısını aşağı yuvarla ve sola ekle. Böylece iki büyük konumu toplarken oluşabilecek taşmayı önlersin.",
    sources: [
      [
        "Google Research · İkili arama",
        "https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/",
      ],
      mit,
    ],
  },
  {
    id: "cs-karmasiklik",
    title: "İşlem sayısı ve büyük O gösterimi",
    year: 1965,
    when: "1965 · Hartmanis ve Stearns",
    level: 3,
    link: 79,
    history:
      "Juris Hartmanis ve Richard Stearns, bir hesabın harcadığı zamanla hangi problemlerin çözülebildiğini inceleyen bir makale yayımladı. Bu tür kaynak sınırları hesaplama karmaşıklığının konusudur.",
    ask: "Bir salonda herkes diğer herkesle bir kez tokalaşacak. Kişi sayısı ikiye katlanınca tokalaşma sayısı da ikiye mi katlanır?",
    idea: "Girdi boyutuna n, saydığımız işlemlerin toplamına T(n) diyelim. T(n) = O(n²) ifadesi, yeterince büyük her n için T(n) değerinin sabit bir sayı çarpı n² kadar veya daha az olduğunu söyler. Burada n², n × n demektir.",
    worked: [
      "Dört kişiden her biri diğer üç kişiyle tokalaşır. 4 × 3 = 12 el saydık.",
      "Her tokalaşmayı iki uçtan saydık. 12 ÷ 2 = 6 tokalaşma var.",
      "n kişide n × (n − 1) ÷ 2 tokalaşma olur. Bu sayı n²’yi geçmez.",
      "n en az 2 iken sayı en az n² ÷ 4 olur. Üst ve alt sınır aynı hızla büyür. Buna Θ(n²) deriz.",
    ],
    lab: {
      knob: "Kişi sayısı",
      min: 2,
      max: 9,
      start: 4,
      try: "Dört kişiden sekiz kişiye geç. Yeni gelene düşen tokalaşmaların sayısını kırmızı çizgilerden say.",
      run: (n) => {
        const p = Array.from({ length: n }, (_, i) => [
          132 + 79 * Math.sin((i * 2 * Math.PI) / n),
          100 - 79 * Math.cos((i * 2 * Math.PI) / n),
        ]);
        const total = (n * (n - 1)) / 2;
        return {
          result: n + " × " + (n - 1) + " ÷ 2 = " + total,
          why:
            "Son kişi önceki " +
            (n - 1) +
            " kişinin her birine bir kez el uzatır. Eski " +
            (total - n + 1) +
            " tokalaşmaya " +
            (n - 1) +
            " yenisi eklenir.",
          art:
            p
              .map(([x, y], i) =>
                p
                  .slice(i + 1)
                  .map(([u, v]) => line(x, y, u, v, i === 0 ? red : muted, 2))
                  .join(""),
              )
              .join("") +
            p
              .map(([x, y], i) =>
                circle(x, y, 10, i === 0 ? red : teal, cream, 2),
              )
              .join("") +
            label(354, 58, "Öncekiler", muted, 18) +
            label(354, 90, total - n + 1, ink, 26) +
            label(354, 129, "Son gelen", red, 18) +
            label(354, 162, "+ " + (n - 1), red, 26),
        };
      },
    },
    explore: [
      [
        2,
        "İki noktayı birleştiren tek kırmızı çizgi var. İki kişi de el uzatıyor ama birlikte yalnız bir kez tokalaşıyorlar.",
      ],
      [
        4,
        "Üç eski tokalaşmayı kahverengi çizgilerle gösterdik. Son gelen herkesle tokalaştığı için üç kırmızı çizgi daha var. Toplam 6.",
      ],
      [
        8,
        "Son gelen kişi 7 kişiyle tokalaştı. 21 eski çizgiye 7 çizgi eklendi. Kişi sayısı ikiye katlanınca tokalaşma 6’dan 28’e çıktı.",
      ],
    ],
    terms: [
      [
        "n",
        "Bu hesapta odadaki kişi sayısının yerini tutan harf.",
        "input size",
      ],
      [
        "T(n)",
        "n kişi olduğunda gereken işlem sayısı. Bu örnekte bir tokalaşma bir işlem.",
        "operation count",
      ],
      [
        "O(n²)",
        "Büyük gruplarda işlem sayısı, n × n sayısının sabit bir katını aşmaz. Burada o katı 1 seçebiliriz.",
        "quadratic upper bound",
      ],
      [
        "Θ(n²)",
        "İşlem sayısı büyük n değerlerinde n × n sayısının iki sabit pozitif katı arasında kalır. Burada dörtte biri ile tamamı arasında.",
        "tight quadratic bound",
      ],
    ],
    uses: "Büyük O tek başına saniye vermez. Bir programın neyi saydığını da belirtmek gerekir. Tüm kayıt çiftlerini karşılaştırmakla her kayda bir kez bakmak, kayıtlar arttıkça farklı maliyetler doğurur.",
    sources: [
      [
        "Stanford · Hesaplama karmaşıklığı",
        "https://plato.stanford.edu/entries/computational-complexity/",
      ],
      princeton("14analysis", "Algoritma analizi"),
    ],
  },
  {
    id: "cs-ozyineleme",
    title: "Özyineleme ve faktöriyel",
    year: 1960,
    when: "1960 · Lisp",
    level: 2,
    link: 130,
    history:
      "John McCarthy, Lisp üzerine makalesinde bir hesabı yine kendisiyle tarif eden fonksiyonları ele aldı. Bu yöntem, farklı büyüklükteki aynı tür problemleri birbirine bağlar.",
    ask: "Üç farklı kitabı rafa kaç biçimde dizebilirsin? İlk kitabı seçince geriye daha küçük hangi iş kalır?",
    idea: "Bir fonksiyonun daha küçük bir problem için kendini çağırmasına özyineleme deriz. Çağrıyı bitiren basit bir durum gerekir. n farklı kitabın sıralanış sayısına n faktöriyel der ve n! yazarız.",
    worked: [
      "Raf boşken tek düzen vardır, o da boş düzendir. Bu yüzden 0! = 1.",
      "İlk kitabı seçmenin 3 yolu var. Her seçim için kalan iki kitabı dizmenin 2! yolu var.",
      "2! = 2 × 1! ve 1! = 1 × 0! olur. En dipte 0! yerine 1 koy.",
      "Geri dönerek 1, ardından 2 ve sonunda 3 × 2 = 6 bulursun.",
    ],
    lab: {
      knob: "Kitap sayısı",
      min: 0,
      max: 5,
      start: 3,
      try: "Önce boş rafı seç. Kitapları birer birer ekle. Yanıtları alttan üste izle.",
      run: (n) => {
        const answers: number[] = [];
        function count(k: number): number {
          const value = k ? k * count(k - 1) : 1;
          answers.push(value);
          return value;
        }
        const v = count(n);
        return {
          result: n + "! = " + v,
          why: n
            ? "Her adımda kalan kitap sayısı bir azalır. Sıfıra varınca cevap döner. Son dönüşte " +
              n +
              " × " +
              answers[n - 1] +
              " = " +
              v +
              "."
            : "Sıfırda yeni bir çağrı yok. Boş dizilişi bir saymazsak bütün çarpımlar yanlışlıkla sıfır olur.",
          art:
            label(240, 25, "Çağrı ↓      Dönüş ↑", muted, 17) +
            dots(
              n + 1,
              (i) =>
                tile(140 + 23 * i, 46 + i * 27, n - i + "!", blue, 67, 24, 17) +
                arrow(183 + 23 * i, 46 + i * 27, 255 + 23 * i, muted) +
                tile(
                  300 + 23 * i,
                  46 + i * 27,
                  answers[n - i],
                  i === n ? gold : teal,
                  72,
                  24,
                  17,
                ),
            ),
        };
      },
    },
    explore: [
      [
        0,
        "Sarı kutuda 1 yazıyor. Hiç kitap yokken rafı boş bırakabiliriz. Bunu yapmanın tam bir yolu var. Daha küçük bir iş kalmadı.",
      ],
      [
        2,
        "İlk yere iki kitaptan birini seçebiliriz. Kalan tek kitabı dizmenin bir yolu var. Üst sırada 2 × 1 işleminin sonucu 2.",
      ],
      [
        3,
        "Üç kitaptan birini başa koyduk. Her seçimde iki kitap kalıyor. İkinci satırdaki 2 ile 3’ü çarpınca 6 farklı diziliş bulduk.",
      ],
    ],
    terms: [
      [
        "n!",
        "n faktöriyel diye okunur. n farklı kitabı kaç değişik sırada dizebileceğimizi gösterir.",
        "n factorial",
      ],
      [
        "Özyineleme",
        "Aynı tarifi daha küçük bir iş için tekrar kullanma. Burada her seferinde bir kitap azalıyor.",
        "recursion",
      ],
      [
        "Çağrı ↓",
        "Mavi kutuları yukarıdan aşağı izle. Her adımda kalan kitaplar için aynı hesabı başlatıyoruz.",
        "recursive call",
      ],
      [
        "Dönüş ↑",
        "Önce sarı kutudaki yanıtı alırız. Sonra yukarı doğru her satırda bu yanıtı kitap sayısıyla çarparız.",
        "return",
      ],
    ],
    uses: "Her çağrı, dönüşte yapacağı işi genellikle bir yığında bekletir. Çok derin çağrılar yeri tüketebilir. Aynı faktöriyel hesabı, çarpanı birer artıran bir döngüyle de yapılabilir.",
    sources: [lisp, algol],
  },
  {
    id: "cs-siralama",
    title: "Hızlı sıralama ve bölme",
    year: 1960,
    when: "1960 · Quicksort",
    level: 3,
    link: 78,
    history:
      "Tony Hoare, sözcükleri sözlükte aramadan önce sıraya koyma problemi üzerinde çalışırken hızlı sıralamayı geliştirdi. İngilizce adı Quicksort’tur.",
    ask: "Bir avuç kart var. Hepsini hemen sıraya koyamıyorsan, içlerinden birini doğru yerine yerleştirebilir misin?",
    idea: "Sıralama, öğeleri belirli bir kurala göre dizmektir. Bir kartı karşılaştırma için seçip ona pivot deriz. Küçükleri sola, eşitleri ortaya, büyükleri sağa ayırırız. Sonra aynı işlemi sol ve sağ için ayrı yaparız.",
    worked: [
      "5, 1, 4, 2, 3 içinden 3’ü seç. Solda 1 ve 2, sağda 5 ve 4 kalır.",
      "3 artık yerindedir. Soldaki hiçbir kart sağdakinden büyük olamaz.",
      "Sağda 5’i seçince 4 onun soluna gider. Solda 1’i seçince 2 sağına gider.",
      "Tek ve boş gruplar zaten sıralıdır. Birleştirince 1, 2, 3, 4, 5 elde edilir.",
    ],
    lab: {
      knob: "Pivotun değeri",
      min: 1,
      max: 7,
      start: 4,
      try: "Önce 1, sonra 4 seç. Hangi seçimde büyük grubun işi daha az?",
      run: (n) => {
        const a = [6, 2, 5, 1, 4, 7, 3],
          left = a.filter((v) => v < n),
          right = a.filter((v) => v > n),
          group = [...left, n, ...right];
        return {
          result: left.length + " küçük · 1 eşit · " + right.length + " büyük",
          why:
            "Pivot " +
            n +
            ". İlk ayırmadan sonra en kalabalık alt grupta " +
            Math.max(left.length, right.length) +
            " kart var. Grupların kendi içi hâlâ sırasız olabilir.",
          art:
            label(240, 27, "Başlangıç", muted, 18) +
            dots(7, (i) =>
              tile(54 + i * 62, 62, a[i], a[i] === n ? gold : pale, 52, 42),
            ) +
            label(240, 117, "Bir kez ayırdıktan sonra", muted, 17) +
            dots(7, (i) =>
              tile(
                54 + i * 62,
                154,
                group[i],
                group[i] === n ? gold : group[i] < n ? blue : teal,
                52,
                42,
              ),
            ),
        };
      },
    },
    explore: [
      [
        1,
        "Sarı 1 en küçük kart. Sola gidebilecek kart yok. Sağda hâlâ altı kartı kendi aralarında sıralamamız gerekiyor.",
      ],
      [
        3,
        "Sarı 3’ün solunda küçük olan 2 ve 1 var. Kendi aralarında ters duruyorlar. Sağdaki dört kartın da işi bitmedi.",
      ],
      [
        4,
        "Sarı 4’ü seçince üç küçük kart solda, üç büyük kart sağda kaldı. Aynı ayırma işini şimdi iki küçük grupta yapabiliriz.",
      ],
    ],
    terms: [
      [
        "Pivot",
        "Diğer kartları karşılaştırmak için seçtiğimiz kart. İki sırada da sarıyla gösterilir.",
        "pivot",
      ],
      [
        "Alt grup",
        "Ayırdıktan sonra yeniden sıralayacağımız kartlardan oluşan grup. Mavi kartlar bir grup, yeşil kartlar diğer grup.",
        "partition",
      ],
      [
        "Hızlı sıralama",
        "Bir kart seçip diğerlerini ona göre ayırma. Her grupta en çok bir kart kalıncaya kadar işlemi tekrarlıyoruz.",
        "quicksort",
      ],
      [
        "n log n",
        "n kartı her turda yaklaşık eşit gruplara ayırırsak, tur sayısı kabaca log₂ n olur. Her turda en çok n karta bakarız.",
        "n times log n",
      ],
    ],
    uses: "Hep bir öğe elersek 6 + 5 + … + 1 gibi giderek azalan işler yaparız. Bu durumda maliyet Θ(n²) olur. Farklı değerlerde her adımda rastgele ve eş olasılıkla pivot seçilirse beklenen maliyet Θ(n log n) olur.",
    sources: [museum(1960), princeton("23quicksort", "Hızlı sıralama")],
  },
  {
    id: "cs-cizge",
    title: "Çizgeler ve genişlik öncelikli arama",
    year: 1961,
    when: "1961 · C. Y. Lee",
    level: 2,
    link: 420,
    history:
      "C. Y. Lee, bağlantı yollarını bulmaya yönelik bir algoritma yayımladı. Elektronik parçaları birleştiren bir devre kartında engelleri aşan bir yol ararken komşu yerlere dalga dalga yayılabiliriz.",
    ask: "Arkadaşlarına bir haber veriyorsun. Her dakika haberi duyanlar kendi arkadaşlarına iletiyor. En uzaktaki arkadaşına kaç dakikada ulaşır?",
    idea: "Noktalara düğüm, onları bağlayan çizgilere kenar, bu yapıya çizge denir. Tek kenarla ulaşabildiğin düğümler komşularındır. Önce komşuları, sonra onların henüz ulaşılmamış komşularını ziyaret etmek genişlik öncelikli aramadır.",
    worked: [
      "A’dan başla. A’nın uzaklığı 0. Bekleme kuyruğuna A’yı koy.",
      "A’yı çıkar. Komşuları B ve C’yi 1 diye işaretleyip sıraya koy.",
      "B’nin yeni komşusu D, C’nin ise D ve E. D işaretliyse onu ikinci kez sıraya koyma. D ve E’ye 2 yaz.",
      "Sonraki turda D veya E üzerinden F’ye varıp 3 yazarsın. İki dakikada ulaşılacakların tümüne zaten bakmıştık.",
    ],
    lab: {
      knob: "Geçen dakika",
      min: 0,
      max: 3,
      start: 1,
      try: "İkinci dakikada D’ye iki haberci geliyor. D kaç defa sayılıyor?",
      run: (n) => {
        const points = [
          [48, 81],
          [176, 38],
          [176, 123],
          [304, 38],
          [304, 123],
          [432, 81],
        ];
        const links = [
          [0, 1],
          [0, 2],
          [1, 3],
          [2, 3],
          [2, 4],
          [3, 5],
          [4, 5],
        ];
        const d = Array<number>(points.length).fill(Infinity),
          queue = [0];
        d[0] = 0;
        for (const i of queue)
          for (const [a, b] of links) {
            const j = a === i ? b : b === i ? a : -1;
            if (j >= 0 && d[j] === Infinity) {
              d[j] = d[i] + 1;
              queue.push(j);
            }
          }
        const fresh = d.flatMap((v, i) => (v === n ? ["ABCDEF"[i]] : []));
        return {
          result: "Haberi bilen " + d.filter((v) => v <= n).length + " kişi",
          why: [
            "Yalnız A biliyor. Her çizgi bir dakikalık aktarım demek.",
            "B ile C, A’ya bir kenar uzaklıkta. İkisi de aynı dakikada duydu.",
            "D’ye iki farklı yoldan ulaştık. D’yi bir kez saydık. E de haberi aldı.",
            "F haberi alınca altı kişiye de ulaşmış olduk. Daha kısa bir yol olsa F daha erken işaretlenirdi.",
          ][n],
          art:
            links
              .map(([a, b]) =>
                line(
                  points[a][0],
                  points[a][1],
                  points[b][0],
                  points[b][1],
                  d[b] <= n ? teal : pale,
                  4,
                ),
              )
              .join("") +
            points
              .map(([x, y], i) =>
                tile(
                  x,
                  y,
                  "ABCDEF"[i],
                  d[i] === n ? gold : d[i] < n ? teal : pale,
                  48,
                ),
              )
              .join("") +
            label(240, 184, "Bu turda duyanlar  " + fresh.join(", "), ink, 18),
        };
      },
    },
    explore: [
      [
        1,
        "Haber A’dan çıktı. A’nın doğrudan bağlantısı olan B ve C ilk dakikada sarıya döndü. A ile birlikte üç kişi haberi biliyor.",
      ],
      [
        2,
        "Hem B hem C haberi D’ye iletti. İki çizgi tek kişiye varıyor. Sarı kutularda D ve E var. Yalnız iki yeni kişi ekledik.",
      ],
      [
        3,
        "Uçtaki F de haberi duydu. A’dan F’ye giden en kısa yolda üç çizgi var. Her çizgi bir dakika tuttuğu için süre üç dakika.",
      ],
    ],
    terms: [
      [
        "Düğüm",
        "Bağlantı kurabilen bir yer ya da kişi. Bu resimde her harf ayrı bir kişiyi gösteriyor.",
        "vertex",
      ],
      [
        "Kenar",
        "İki düğümü doğrudan bağlayan çizgi. Burada haber bir çizgiyi bir dakikada aşıyor.",
        "edge",
      ],
      [
        "Çizge",
        "Düğümlerle onları bağlayan kenarların bütünü. Harfler ve çizgiler birlikte kimin kime ulaşabildiğini gösterir.",
        "graph",
      ],
      [
        "Genişlik öncelikli arama",
        "Önce bir adımda, sonra iki adımda ulaşılabilenleri bulup böyle devam etme. Yeni ulaşılanlar sarı.",
        "breadth-first search",
      ],
    ],
    uses: "Her düğümü kuyruğa ilk girişte işaretleyince bir daha sıraya koymayız. Bu yöntem, bütün kenarların maliyeti aynıysa en kısa yolu bulur. Farklı sürelerde en az adım, en az süre anlamına gelmeyebilir.",
    sources: [
      [
        "C. Y. Lee · Yol bulma (1961)",
        "https://doi.org/10.1109/TEC.1961.5219222",
      ],
      princeton("41graph", "Çizgeler"),
    ],
  },
  {
    id: "cs-dijkstra",
    title: "Dijkstra ile en kısa yol",
    year: 1959,
    when: "1959 · Dijkstra’nın makalesi",
    level: 3,
    link: 449,
    history:
      "Edsger Dijkstra, bir çizgede iki nokta arasındaki en kısa yolu bulma yöntemini yayımladı. Haritadaki uzunlukların toplamını küçültmek istediğimizde aynı yöntemi kullanabiliriz.",
    ask: "Doğrudan giden otobüs dokuz dakika sürüyor. Bir durak değiştirip hiç beklemeden üç ve dört dakikalık iki yolculuk yapmak daha mı hızlı?",
    idea: "İki durağı bağlayan çizginin ağırlığı yolculuk süresidir. Dijkstra yönteminde her durağa o ana dek bulduğumuz en kısa süreyi yazarız. Henüz kesinleşmemiş en küçük süreyi seçip sabitleriz. O duraktan geçmek komşu duraklara yolculuğu kısaltıyorsa sürelerini güncelleriz. Süreler sıfır veya daha büyük olmalıdır.",
    worked: [
      "A’da başla. A için süre 0. Doğrudan B’ye 3, C’ye 9 dakika gerekir.",
      "Kesinleşmemiş en küçük değer 3. B’yi kesinleştir.",
      "B’den C’ye 4 dakika daha gitmek toplam 7 sürer. 7 daha küçük olduğu için C’nin 9 kaydını değiştir.",
      "C’nin sırası gelince 7 kesinleşir. A, B ve C üzerinden gitmek iki dakika kazandırdı.",
    ],
    lab: {
      knob: "B ile C arası dakika",
      min: 0,
      max: 10,
      start: 4,
      try: "B ile C arasını uzat. Hangi değerde iki yol eşitleniyor? O noktada seçimin süreyi değiştirir mi?",
      run: (n) => {
        const via = 3 + n,
          indirect = via <= 9,
          direct = via >= 9;
        return {
          result: "En kısa süre " + Math.min(9, via) + " dakika",
          why:
            "B üzerinden 3 + " +
            n +
            " = " +
            via +
            " dakika. " +
            (via === 9
              ? "İki seçenek de aynı süreyi verir."
              : direct
                ? "9 dakikalık doğrudan yol daha kısa sürer."
                : "B üzerinden gitmek " + (9 - via) + " dakika kazandırır."),
          art:
            path("M68 139L240 34L412 139", indirect ? teal : pale, 6) +
            line(68, 139, 412, 139, direct ? teal : pale, 6) +
            tile(68, 139, "A", blue, 56) +
            tile(240, 34, "B", blue, 56) +
            tile(412, 139, "C", blue, 56) +
            tile(154, 86, 3, indirect ? gold : pale, 46, 35) +
            tile(326, 86, n, indirect ? gold : pale, 46, 35) +
            tile(240, 139, 9, direct ? gold : pale, 46, 35) +
            label(240, 189, "Süreler dakika cinsinden", muted, 17),
        };
      },
    },
    explore: [
      [
        4,
        "A’dan B’ye 3, oradan C’ye 4 dakika. Sarı kutuları toplayınca 7 ediyor. İki araçla gidince 9 dakikalık yoldan 2 dakika kazanıyoruz.",
      ],
      [
        6,
        "Şimdi B’den C’ye 6 dakika gerekiyor. 3 ile 6 toplamı 9. İki yolun süresi eşitlendiği için ikisi de renkli.",
      ],
      [
        8,
        "Üst yol 3 ile 8’in toplamı kadar, yani 11 dakika sürüyor. Alt yoldaki 9 daha küçük kaldı. Bu kez doğrudan gidiyoruz.",
      ],
    ],
    terms: [
      [
        "Düğüm",
        "Bir yolun başladığı veya bittiği nokta. Burada A, B ve C birer durak.",
        "vertex",
      ],
      [
        "Ağırlık",
        "İki durağı bağlayan çizginin üzerindeki sayı. Burada yolun kaç dakika sürdüğünü anlatıyor.",
        "edge weight",
      ],
      [
        "Maliyet",
        "Bir yol boyunca karşılaştığımız ağırlıkların toplamı. Burada yolculuğun tamamının kaç dakika sürdüğü.",
        "path cost",
      ],
      [
        "Kesinleştirme",
        "Bir durağa daha kısa sürede ulaşılamayacağını belirleme. Bunu yapınca o durağın süresini artık değiştirmeyiz.",
        "finalizing a distance",
      ],
    ],
    uses: "Daha kısa bir yol olduğunu düşün. O yolun henüz kesinleşmeyen ilk durağına, seçtiğimiz süreden önce varmamız gerekirdi. Oysa bu durağa giden ilk kısmı zaten inceledik ve en küçük süreyi seçtik. Yolun kalanında süre azalmaz.",
    sources: [biography("Dijkstra"), princeton("44sp", "En kısa yollar")],
  },
  {
    id: "cs-dinamik",
    title: "Dinamik programlama ve ara sonuçlar",
    year: 1952,
    when: "1952 · Richard Bellman",
    level: 3,
    link: 442,
    history:
      "Richard Bellman dinamik programlama üzerine ilk makalesini yayımladı. Birçok aşamalı kararı daha küçük problemlerin sonuçlarına bağladı. Aynı düşünce, bir hedefe giden yolları saymaya da yarar.",
    ask: "Her adımda bir ya da iki basamak çıkabilirsin. Dört basamağı kaç farklı sırayla çıkarsın?",
    idea: "Büyük bir hesabın içinde aynı küçük soru tekrar ediyorsa yanıtını bir kez bulup saklayabiliriz. Buna dinamik programlama deriz. Burada f(n), n basamağı çıkma yollarının sayısı olsun.",
    worked: [
      "Başlangıca ulaşmanın tek yolu hiç adım atmamak. f(0) = 1. İlk basamağa ise bir tek adımla çıkılır. f(1) = 1.",
      "Son adım ya bir önceki ya da iki önceki basamaktan gelir. İki grup ayrıdır. Böylece f(n) = f(n − 1) + f(n − 2).",
      "f(2) = 1 + 1 = 2. Sakladığımız sayılardan f(3) = 2 + 1 = 3 çıkar.",
      "f(4) = 3 + 2 = 5 olur. Yollar 1111, 112, 121, 211 ve 22. Her rakam tek adımın boyudur.",
    ],
    lab: {
      knob: "Hedef basamak",
      min: 2,
      max: 8,
      start: 4,
      try: "Hedefi bir artır. Bir önceki sonucun yeni hesapta nasıl kullanıldığını bul.",
      run: (n) => {
        const f = [1, 1];
        for (let i = 2; i <= n; i++) f.push(f[i - 1] + f[i - 2]);
        return {
          result: f[n - 1] + " + " + f[n - 2] + " = " + f[n] + " yol",
          why:
            "Son adımı kısa olan " +
            f[n - 1] +
            ", uzun olan " +
            f[n - 2] +
            " yol var. Her yol yalnız bir gruba girer.",
          art:
            label(240, 25, "Üstte yol sayısı, altta basamak", muted, 17) +
            dots(n + 1, (i) => {
              const x = 240 + (i - n / 2) * 50,
                h = 28 + 10 * i;
              return (
                box(
                  x - 22,
                  158 - h,
                  44,
                  h,
                  i === n ? teal : i >= n - 2 ? gold : pale,
                  5,
                ) +
                label(x, 180, i, ink, 17) +
                label(x, 149 - h, f[i], i === n ? teal : ink, 19)
              );
            }),
        };
      },
    },
    explore: [
      [
        2,
        "İkinci basamağa iki kısa adımla ya da tek uzun adımla çıkıyoruz. İki sarı sütunun üstündeki 1’leri topladık. İki yol var.",
      ],
      [
        3,
        "Son adım kısa olursa ikinci basamaktan geliriz. Oraya çıkan iki yol vardı. İlk basamaktan uzun adımla gelen bir yol daha var.",
      ],
      [
        4,
        "Sarı sütunlar artık ikinci ve üçüncü basamakları gösteriyor. Önceki cevaplar 2 ve 3 hazır. Toplayınca 5 yol bulduk.",
      ],
    ],
    terms: [
      [
        "f(n)",
        "n numaralı basamağa çıkan farklı yolların sayısı. Sütunun altına n, üstüne f(n) yazılır.",
        "number of ways to reach step n",
      ],
      [
        "Kısa adım",
        "Bir basamak çıkma. Dördüncü basamağa kısa adımla gelmek için önce üçüncüye ulaşmalıyız.",
        "single step",
      ],
      [
        "Uzun adım",
        "Bir seferde iki basamak çıkma. Dördüncü basamağa uzun adımla gelirsek ikinci basamaktan atlamışızdır.",
        "double step",
      ],
      [
        "Ara sonuç",
        "Daha büyük hesabın içinde yeniden kullandığımız yanıt. İki sarı sütunun üstünde bu sayılar var.",
        "intermediate result",
      ],
    ],
    uses: "Her basamağı yalnız bir defa hesaplayınca n hedefi için n − 1 toplama yeter. Sadece son iki sonucu saklayabiliriz. Ancak sonuçlar büyüdükçe her sayıyı saklamak için gereken bit sayısı artar.",
    sources: [biography("Bellman"), mit],
  },
  {
    id: "cs-hesaplama",
    title: "Hesaplanabilirlik ve Turing makinesi",
    year: 1936,
    when: "1936 · Turing’in makalesi",
    level: 4,
    link: 2,
    history:
      "Alan Turing, bir insanın kâğıt üzerinde izleyebileceği mekanik hesap adımlarını kesin kurallarla tarif etti. Hesap yapmanın sınırlarını incelemek için gereken şeylerden biri, hesabın kendisinin açık bir tanımıydı.",
    ask: "Elinde yalnız bir kareyi gösteren bir pencere var. Öbür basamakları görmeden 111 sayısına ikilik düzende bir ekleyebilir misin?",
    idea: "Turing makinesi, üzerinde simgeler yazan ve gerektiği kadar uzayan bir şerit kullanır. Okuma başlığı tek kareye bakar. Bir kural, makinenin o anki durumuna ve okuduğu simgeye göre ne yazacağını, nereye gideceğini ve yeni durumunu söyler.",
    worked: [
      "En sağda “bir ekle” durumuyla başla. 1 görürsen 0 yaz ve eldeyi sola taşı. Durum değişmesin.",
      "0 veya boş kare görürsen 1 yaz ve dur. Bu kez elde kalmaz.",
      "111 için önce 110, sonra 100, ardından 000 görürsün. Her değişimde elde hâlâ vardır.",
      "Soldaki boş kareye 1 yazarsın. Sonuç 1000, yani sekiz. Başlangıçtaki yediye bir eklendi.",
      "Neden her zaman durur? Sonlu girdinin sağında sonlu sayıda 1 vardır. Her taşıma birini tüketir. Sonunda mutlaka 0 veya boş kare okunur.",
    ],
    lab: {
      knob: "Uygulanan kural sayısı",
      min: 0,
      max: 5,
      start: 1,
      try: "Dört tane 1 ile başla. Şeritte yalnız sıfır kaldığında başlığın nereye gittiğini ve eldeyi düşün.",
      run: (n) => {
        const tape = ["", "1", "1", "1", "1"];
        let head = 4,
          done = false;
        for (let i = 0; i < n && !done; i++) {
          if (tape[head] === "1") {
            tape[head] = "0";
            head--;
          } else {
            tape[head] = "1";
            done = true;
          }
        }
        const x = 100 + head * 70;
        return {
          result: done
            ? "Durdu · 1111 + 1 = 10000"
            : "Şerit " + tape.join("") + " · elde 1",
          why: done
            ? "Boş kareye 1 yazıldı. Şeritteki sayının değeri 16 oldu."
            : n === 4
              ? "Dört 1 de sıfır oldu. Elde henüz kaybolmadı. Sıradaki kare boş."
              : n
                ? "Bir 1 sıfıra dönüştü. Bir sonraki toplama soldaki karede yapılacak."
                : "Başlık en sağdaki karenin üstünde. Henüz hiçbir kural uygulanmadı.",
          art:
            label(x, 29, done ? "Dur" : "Başlık", done ? teal : blue, 18) +
            path("M" + x + " 39v19m-7 -7l7 7 7 -7", blue) +
            tape
              .map((v, i) =>
                tile(
                  100 + i * 70,
                  96,
                  v || "·",
                  i === head ? gold : v ? blue : pale,
                  59,
                  55,
                  25,
                ),
              )
              .join("") +
            label(
              240,
              166,
              done ? "Elde kalmadı" : "Elde → bir sonraki basamak",
              ink,
              18,
            ),
        };
      },
    },
    explore: [
      [
        1,
        "En sağdaki 1’e bir ekledik. İkilikte iki, 10 diye yazılır. Sağa 0 yazdık. Şimdi sarı karedeki sayıya eldeki 1’i ekleyeceğiz.",
      ],
      [
        4,
        "Dört tane 1’in her biri 0’a döndü. Elde hâlâ 1 olduğu için başlık en soldaki boş kareye geldi. Nokta, karenin boş olduğunu söylüyor.",
      ],
      [
        5,
        "Boş kareye eldeki 1’i yazdık. Artık taşıyacak bir şey yok. İkilik yazıda 10000, dört kez ikiye katlanan 1 eder. Sonuç 16.",
      ],
    ],
    terms: [
      [
        "Şerit",
        "Yan yana kareler dizisi. Makine her kareye bir işaret yazabilir.",
        "tape",
      ],
      [
        "Başlık",
        "Bir seferde yalnız bir kareyi okuyan ve oraya yazabilen parça. Baktığı kare sarı.",
        "read/write head",
      ],
      [
        "Elde",
        "Sağdaki yere sığmayınca sol tarafa taşıdığımız miktar. Burada soldaki kareye bir eklememiz gerekiyor.",
        "carry",
      ],
      [
        "Kural",
        "Okuduğuna göre ne yapacağını söyleyen tarif. Burada elde varken 1 görürsen 0 yazıp sola ilerlersin.",
        "transition rule",
      ],
    ],
    uses: "Bir fonksiyon, her geçerli girdide durup doğru çıktıyı veren böyle bir makine varsa hesaplanabilirdir. Şeritteki sayı ile eldenin o basamaktaki değeri her adımda hedefe tamamlanır. Örneğin 1110 ikilikte 14 eder. Eldenin değeri 2 olduğu için toplam 16’dır. Bu değişmez, toplama kuralımızın doğru sonucu verdiğini kanıtlar.",
    sources: [
      [
        "Turing · Hesaplanabilir sayılar (PDF)",
        "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf",
      ],
      biography("Turing"),
    ],
  },
  {
    id: "cs-hamming",
    title: "Kodlama kuramı ve Hamming kodu",
    year: 1950,
    when: "1950 · Hamming",
    level: 3,
    link: 445,
    history:
      "Richard Hamming, bir iletide bozulan bitlerin nasıl saptanıp düzeltilebildiğini anlatan makalesini yayımladı. Fazladan konulan küçük işaretlerle yanlışlığın yerini bulmak mümkündü.",
    ask: "Yedi ışığın birinin yolda tersine döndüğünü düşün. Eski hâlini görmeden hangisini düzelteceğini bulabilir misin?",
    idea: "Hamming(7,4) kodu dört bilgi bitine üç denetim biti ekler. Yerleri soldan 1 ile 7 arasında numaralarız. Her denetim kendi grubundaki 1 sayısını çift yapar. Bu kurala çift eşlik denir.",
    worked: [
      "1011 bilgisini 3, 5, 6 ve 7. yerlere koy. 1, 2 ve 4. yerler denetime ayrılır.",
      "1. grup 1, 3, 5, 7’yi, 2. grup 2, 3, 6, 7’yi, 4. grup 4, 5, 6, 7’yi okur.",
      "Grupları çift yapmak için denetim bitlerini sırayla 0, 1, 0 seç. Gönderilen dizi 0110011 olur.",
      "Altıncı bit tersine dönsün. 2 ve 4 grupları tek sayıda 1 görür. 2 + 4 = 6 yeri gösterir. O biti yeniden çevir.",
    ],
    lab: {
      knob: "Bozulan yer, 0 ise yok",
      min: 0,
      max: 7,
      start: 6,
      try: "Önce 0 seç. Sonra 3 ve 7’yi boz. Tek sayıda 1 gören grupların numaralarını topla.",
      run: (n) => {
        const bits = [0, 1, 1, 0, 0, 1, 1];
        if (n) bits[n - 1] ^= 1;
        const fails = [1, 2, 4].filter(
            (p) =>
              bits.reduce((k, b, i) => k + ((i + 1) & p ? b : 0), 0) % 2 === 1,
          ),
          pos = fails.reduce((a, b) => a + b, 0);
        return {
          result: pos
            ? "Ters çevirilecek yer " + pos
            : "Denetimlerin hepsi geçti",
          why: pos
            ? "Bozuk grupların toplamı " +
              fails.join(" + ") +
              " = " +
              pos +
              ". Bu biti değiştirince 0110011 geri gelir."
            : "Üç grupta da 1 sayısı çift. En fazla bir bit bozulduğunu biliyorsak düzeltme gerekmez.",
          art:
            dots(7, (i) => label(78 + i * 54, 27, i + 1, muted, 17)) +
            bitRow(bits.join(""), 61, pos - 1) +
            label(240, 118, "Denetim grupları", muted, 17) +
            [1, 2, 4]
              .map((p, i) =>
                tile(
                  95 + i * 145,
                  159,
                  p + (fails.includes(p) ? " · Tek" : " · Çift"),
                  fails.includes(p) ? red : teal,
                  123,
                  43,
                  19,
                ),
              )
              .join(""),
        };
      },
    },
    explore: [
      [
        0,
        "1. grup soldan 1, 3, 5 ve 7. yerlere bakıyor. Oralarda 0, 1, 0, 1 var. İki tane 1 gördüğümüz için solda Çift yazıyor.",
      ],
      [
        3,
        "Üçüncü yerde 1 yerine 0 var. O yeri okuyan 1 ve 2 grupları birer 1 kaybetti. İki kırmızı kutunun sayıları toplamı 3.",
      ],
      [
        7,
        "Yedinci yer üç grupta da var. Buradaki 1 kaybolunca üçü de kırmızı oldu. 1 + 2 + 4 toplamı, düzelteceğimiz 7. yeri veriyor.",
      ],
    ],
    terms: [
      [
        "Bilgi biti",
        "Asıl mesajı taşıyan 0 ya da 1. Burada 3, 5, 6 ve 7. yerlerdeki dört işaret.",
        "data bit",
      ],
      [
        "Denetim biti",
        "Yolda değişen bir işareti bulmak için eklenen 0 veya 1. Burada 1, 2 ve 4. yerlere koyuyoruz.",
        "parity bit",
      ],
      [
        "Çift eşlik",
        "Her grubun içindeki 1’lerin sayısını çift tutma kuralı. İkişer eşleyince tek başına kalan 1 olmamalı.",
        "even parity",
      ],
      [
        "Ters çevirme",
        "Bir yerdeki 0’ı 1 veya 1’i 0 yapma. Yalnız bir bit bozulmuşsa doğru yerdeki bu işlem asıl mesajı geri getirir.",
        "bit flip",
      ],
    ],
    uses: "Her konumun grup üyeliği kendi ikilik numarasıdır. Dolayısıyla tek hata benzersiz bir iz bırakır. İki hata başka bir konumun izini taklit edebilir. Ek bir genel eşlik bitiyle çift hatalar da ayırt edilebilir.",
    sources: [biography("Hamming"), logic],
  },
];

function showRegister(value: number, out: string, send: boolean) {
  return (
    tile(125, 153, value, blue, 104) +
    arrow(192, 153, 288, send ? teal : pale) +
    tile(355, 153, out, send ? teal : pale, 104)
  );
}
