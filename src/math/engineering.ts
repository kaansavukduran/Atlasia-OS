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
    quiz: [
      "On kuştan en az biri uçamıyor. Hangi söz kesin yanlış?",
      "Hepsi uçabilir.",
      "Biri uçabilir.",
      "İkisi uçamayabilir.",
      "Uçamayan bir kuş, bütün kuşların uçtuğu iddiasını çürütür. Kalanların ne yapabildiğini henüz bilmiyoruz.",
    ],
    uses: "Bir oyunda kapının açılması için her anahtarın bulunması gerekebilir. Eksik bir anahtar bulunca aramayı durdurabilirsin.",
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
            : "İki çemberin ortasındaki her kırmızı top iki özelliği de taşıyor. Her birinden bir fazla sayımı çıkardık.",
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
    quiz: [
      "Üç kişi satranç, dört kişi basketbol oynuyor. İki kişi her iki oyunu da oynuyor. Kaç kişi var?",
      "5",
      "7",
      "9",
      "3 + 4 = 7 kayıtta aynı iki kişi ikinci kez geçer. 7 − 2 = 5 kişi kalır.",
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
    quiz: [
      "Düğme basılı değil. DEĞİL (düğme basılı) ne olur?",
      "1",
      "0",
      "2",
      "Düğme basılı önermesi yanlış, yani 0. DEĞİL bunu 1 yapar.",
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
    quiz: [
      "Beş bağımsız ışıkla kaç farklı desen kurabilirsin?",
      "32",
      "10",
      "25",
      "Dört ışıkta 16 desen vardır. Beşinci ışık bunların her birine iki seçenek getirir.",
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
    quiz: [
      "Kutuların altında 0101 yazıyor. Kaç elma var?",
      "5",
      "10",
      "4",
      "Dörtlük ve birlik kutu dolu. 4 + 1 = 5.",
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
    quiz: [
      "Eşik 4 volt olsaydı, 3 voltta lamba ne yapardı?",
      "Sönük kalırdı.",
      "Yanardı.",
      "Yanıp sönerdi.",
      "Yeni eşik 4 volt. 3 volt bu sınırın altındadır.",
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
            " tek kaldı. Elde solda, sonuç biti sağda.",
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
    quiz: [
      "A = 0, B = 1 ve gelen elde = 1. Elde ve kalan sırasıyla nedir?",
      "1 ve 0",
      "0 ve 1",
      "1 ve 1",
      "İki tane 1 bir çift oluşturur. Çift sola geçer, geride tek kalmaz.",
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
    quiz: [
      "4 adresinden 9 okudun. Oraya 7 yazdın. Sonra 4 adresinden kaç okursun?",
      "7",
      "4",
      "9",
      "Yeni içerik öncekinin yerini alır. Adres içeriğin yerini gösterir.",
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
    quiz: [
      "Yazmaca 6 koy, bir artır, bir artır, yazdır. Ne görünür?",
      "8",
      "7",
      "6",
      "6 önce 7, ardından 8 olur. Yazdırma son değeri dışarı yollar.",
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
    quiz: [
      "MOV R0, 12 komutu Atlas-8’de hangi üç bayttır?",
      "1 0 12",
      "12 0 1",
      "1 12 0",
      "İlk bayt 1 ile işi, ikinci 0 ile ilk yazmacı, son bayt 12 ile değeri belirtir.",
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
    quiz: [
      "puan 6 iken puan = puan + puan çalıştı. Değer ne oldu?",
      "12",
      "6",
      "18",
      "Sağdaki iki okuma da eski değer olan 6’yı verir. 6 + 6 hesaplanır ve tek seferde yazılır.",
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
    quiz: [
      "if b içindeki tek satır 5, dışındaki satır 9 yazdırıyor. b sıfırken ne görünür?",
      "9",
      "5 9",
      "Hiçbir şey",
      "Sıfır içteki satırı atlatır. Dıştaki satır her iki durumda da çalışır.",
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
    quiz: [
      "6’dan başlayıp her turda 2 çıkarırsan sıfıra kadar kaç tur çalışır?",
      "3",
      "4",
      "6",
      "6’dan 4’e, 4’ten 2’ye ve 2’den 0’a inersin. Sıfırda tur başlamaz.",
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
    quiz: [
      "fn ekle(x) = x + 3 tanımlı. ekle(ekle(1)) ne döndürür?",
      "7",
      "4",
      "6",
      "İç çağrı 1 + 3 = 4 verir. Dış çağrı bu sonucu alıp 4 + 3 = 7 hesaplar.",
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
    quiz: [
      "print(25) içindeki iki rakam kaç sayı parçası oluşturur?",
      "1",
      "2",
      "4",
      "2 ile 5 bitişik yazılınca derleyici bunları tek bir 25 sayısı olarak okur.",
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
    quiz: [
      "Bir baytta n + 2 saklamak için en büyük güvenli n kaçtır?",
      "253",
      "254",
      "255",
      "253 + 2 tam 255 eder. Daha büyük bir girdide saklanacak değer en az 256 olur.",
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
    quiz: [
      "Yığına K ve L ekle. Birini al, M ekle ve yine birini al. Hangi harf kaldı?",
      "K",
      "L",
      "M",
      "İlk alışta L gider. M onun yerine gelir ve ikinci alışta M gider. K en altta kaldı.",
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
    quiz: [
      "2, 8, 4 dizisinde 4 ararken ortadaki 8’e bakıp sağ tarafı eleyebilir misin?",
      "Hayır, dizi sıralı değil.",
      "Evet, çünkü 4 küçük.",
      "Evet, çünkü üç sayı var.",
      "4 sağda duruyor. Dizi sıralı olmadığında sağdakilerin 8’den büyük olduğunu söyleyemezsin.",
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
    quiz: [
      "Altı kişi tokalaşmışken yedinci kişi geldi. Kaç yeni tokalaşma olur?",
      "6",
      "7",
      "21",
      "Yedinci kişinin karşısında altı kişi var. 21, eskileri de içerir.",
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
            ? "Her çağrıda kitap sayısı bir azalır. Sıfıra varınca cevap döner. Son dönüşte " +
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
    quiz: [
      "4 farklı kitabın ilkini seçtik. Kalanları dizmenin kaç yolu var?",
      "6",
      "24",
      "3",
      "Kalan 3 kitabın 3! = 3 × 2 × 1 = 6 sıralanışı var. İlk seçim de değişseydi 24 olurdu.",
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
    quiz: [
      "Yedi farklı kartta pivot hep en büyükse ilk ayırmadan sonra kaç kart birlikte kalır?",
      "6",
      "3",
      "7",
      "Diğer altı kartın tamamı pivottan küçüktür. Bir tarafta altı, diğer tarafta sıfır kart kalır.",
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
    quiz: [
      "Haber A’dan B’ye, B’den C’ye, A’dan da C’ye doğrudan gidebiliyor. C ilk kez kaçıncı dakikada duyar?",
      "1",
      "2",
      "3",
      "Doğrudan bir kenar yeter. B üzerinden ikinci kez ulaşılması ilk varış zamanını değiştirmez.",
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
    idea: "Kenara yazılan süre onun ağırlığıdır. Bir yolun maliyeti ağırlıkların toplamıdır. Dijkstra yönteminde her düğüme şimdiye kadar bulunan en ucuz ulaşımın değerini yazarız. Sürelerin hiçbiri negatif olmamalıdır.",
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
    quiz: [
      "A’dan B’ye 4, A’dan C’ye 6, B’den C’ye 1 dakika. C’nin ilk kaydı nasıl değişir?",
      "6’dan 5’e iner.",
      "6 olarak kalır.",
      "4’e iner.",
      "B üzerinden 4 + 1 = 5 dakika sürer. Bu yüzden 6 kaydı iyileşir.",
    ],
    uses: "Neden en küçüğü kesinleştirebiliriz? Daha ucuz bir yol olsaydı o yolun ilk kesinleşmemiş durağına zaten en fazla o ücretle varabilirdik. Kalan masraflar negatif değilse bu, en küçüğü seçmemizle çelişir.",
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
    quiz: [
      "Beşinci basamağa 8, altıncıya 13 farklı yol var. Yedinciye kaç yol vardır?",
      "21",
      "13",
      "104",
      "Son adım 1 ise altıncıdan, 2 ise beşinciden gelir. İki ayrı grubu toplarız.",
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
    quiz: [
      "İkilik 101 sayısına bir ekle. Makine kaç kural uygular?",
      "2",
      "1",
      "3",
      "İlk kural sağdaki 1’i 0 yapar. İkinci kural ortadaki 0’ı 1 yapar ve durur. Sonuç 110.",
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
    quiz: [
      "En fazla bir hata var. 1 ve 4 numaralı gruplar tek, 2 çift. Hangi bit düzeltilir?",
      "5",
      "2",
      "4",
      "1 + 4 = 5. Beşinci bit, 1 ve 4 gruplarında var, 2 grubunda yok.",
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
