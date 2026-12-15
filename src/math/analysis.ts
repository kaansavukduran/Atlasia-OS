import type { Topic, Source } from "./model";
import {
  line,
  path,
  box,
  circle,
  label,
  dots,
  fmt,
  ink,
  teal,
  red,
  blue,
  gold,
  pale,
  muted,
} from "./draw";

const bio = (key: string, name = key): Source => [
  "MacTutor · " + name,
  `https://mathshistory.st-andrews.ac.uk/Biographies/${key}/`,
];
const hist = (key: string, name: string): Source => [
  "MacTutor · " + name,
  `https://mathshistory.st-andrews.ac.uk/HistTopics/${key}/`,
];
const elements = (book: string, entry: string, title: string): Source[] => [
  [
    "Clark Üniversitesi · Öklid " + title,
    `https://mathcs.clarku.edu/~djoyce/java/elements/book${book}/${entry}.html`,
  ],
  bio("Euclid", "Öklid"),
];
const mit = (code: string, name: string): Source => [
  "MIT · " + name,
  `https://ocw.mit.edu/courses/${code}/`,
];
const calc = mit(
    "18-01sc-single-variable-calculus-fall-2010",
    "Tek değişkenli analiz",
  ),
  multi = mit(
    "18-02sc-multivariable-calculus-fall-2010",
    "Çok değişkenli analiz",
  ),
  real = mit("18-100a-real-analysis-fall-2020", "Gerçel analiz"),
  ode = mit(
    "18-03sc-differential-equations-fall-2011",
    "Diferansiyel denklemler",
  ),
  origin = hist("The_rise_of_calculus", "Analizin gelişimi");
const square = (x: number) => x * x;
const pi = Math.PI;
const curve = (
  x: (t: number) => number,
  y: (t: number) => number,
  c = teal,
  w = 3,
  N = 96,
) =>
  path(
    dots(N + 1, (i) => (i ? "L" : "M") + x(i / N) + " " + y(i / N)),
    c,
    w,
  );
const bracket = (x: number, y: number, w: number) =>
  line(x, y, x + w, y, ink, 2) +
  line(x, y - 5, x, y + 5, ink, 2) +
  line(x + w, y - 5, x + w, y + 5, ink, 2);
const axes = (x: number, y: number) =>
  line(20, y, 460, y, muted, 2) + line(x, 14, x, 186, muted, 2);
const tip = (x: number, y: number, X: number, Y: number, c = red) => {
  const a = Math.atan2(Y - y, X - x);
  return (
    line(x, y, X, Y, c, 4) +
    [-0.55, 0.55]
      .map((t) =>
        line(X, Y, X - 10 * Math.cos(a + t), Y - 10 * Math.sin(a + t), c, 3),
      )
      .join("")
  );
};

export const analysis: Topic[] = [
  {
    id: "geo-aci",
    title: "Açı ve dönüş",
    year: -300,
    when: "Yaklaşık MÖ 300",
    level: 1,
    history:
      "Öklid, Elemanlar adlı eserinde aynı düzlemde buluşan çizgilerin birbirine eğimini tarif etti. Bugün dönüş miktarını dereceyle ölçebiliriz.",
    ask: "Makasın sapını uzatırsan ağzı daha çok açılmış olur mu?",
    idea: "Tek bir noktadan çıkan iki kolun açıklığına açı deriz. Kolların birleştiği yer köşedir. Kolların boyu değişse bile yönleri aynı kalırsa açı değişmez. Tam turu 360 eş parçaya ayıralım. Her parça bir derece, kısaca 1° eder.",
    worked: [
      "Bir kolu sağa uzat. Ötekini üstüne yatır.",
      "Hareketli kolu yukarı bakana kadar çevir. Bir turun dörtte biri kadar döndün.",
      "360 ÷ 4 = 90. Bu bir dik açı. Bir kitabın köşesindeki iki kenar da dik açıyla buluşur.",
    ],
    lab: {
      knob: "Dönüş açısı (°)",
      min: 0,
      max: 180,
      start: 65,
      try: "Açıyı önce 90°, sonra 180° yap. Dönüşü renkli yayda izle.",
      run: (n) => {
        const t = (n * pi) / 180;
        return {
          result: n + "°",
          why:
            n === 0
              ? "İki kol üst üste."
              : n === 90
                ? "Dik açı oluştu."
                : n === 180
                  ? "İki kol aynı doğru üzerinde zıt yönlere bakıyor."
                  : n < 90
                    ? "Bu açıklık dik açıdan küçük. Buna dar açı denir."
                    : "Dik açıdan büyük ve yarım turdan küçük. Bu bir geniş açı.",
          art:
            line(238, 171, 424, 171, ink, 6) +
            curve(
              (q) => 238 + 58 * Math.cos(q * t),
              (q) => 171 - 58 * Math.sin(q * t),
              gold,
              8,
            ) +
            tip(238, 171, 238 + 142 * Math.cos(t), 171 - 142 * Math.sin(t)) +
            circle(238, 171, 8, teal) +
            label(420, 41, n + "°", blue, 25),
        };
      },
    },
    explore: [
      [
        0,
        "Kırmızı ok kısa, siyah kol uzun. Yine de ikisi de sağa baktığından aralarındaki açı 0°.",
      ],
      [
        90,
        "Ok yukarı döndü. Sarı yay bir çemberin dörtte biri kadar. Bu yüzden açı 360° ÷ 4 = 90°.",
      ],
      [
        180,
        "Ok sola bakıyor. İki çeyrek tur birleşti ve sarı yay yarım çember oldu. Açı 180°.",
      ],
    ],
    terms: [
      ["Köşe", "İki kolun buluştuğu yeşil nokta.", "vertex"],
      [
        "Derece (°)",
        "Bir tam turu 360 eşit adıma bölersen her adım bir derece olur.",
        "degree (°)",
      ],
      [
        "Dik açı",
        "Bir kitabın köşesindeki açıklık kadar dönüş. Ölçüsü 90°.",
        "right angle",
      ],
      ["Yay", "Dönüşü gösteren çember parçası.", "arc"],
    ],
    uses: "Bir robot beklerken yerinde dönebilir. Dönme açısı ve yürüdüğü mesafe ayrı komutlardır.",
    sources: elements("I", "defI8", "I. tanım 8"),
    link: 395,
  },
  {
    id: "geo-ucgen",
    title: "Üçgenin iç açıları",
    year: -300,
    when: "Yaklaşık MÖ 300",
    level: 1,
    history:
      "Öklid, Elemanlar’ın I. kitabındaki 32. önermede düz bir yüzeyde üçgenin iç açılarının iki dik açı ettiğini gösterdi.",
    ask: "Bir lastiği üç mandalın çevresine ger. Tepedeki mandalı yana kaydırınca üç köşedeki açıklıkların toplamı değişir mi?",
    idea: "Üç doğru parçasının kapattığı şekil üçgendir. Her köşenin şeklin içinde kalan açıklığı bir iç açıdır. Düz kâğıt üzerinde aynı yönde giden ve kesişmeyen iki farklı çizgiye paralel deriz.",
    worked: [
      "Alt kenara paralel bir çizgiyi tepedeki köşeden geçir.",
      "Yan kenarlar paralel çizgileri keser. Alttaki açılar, tepede paralel çizginin altında kalan dıştaki iki açıklığa eşittir.",
      "Ortadaki tepe açısını da kat. Yan yana gelen üç açı bir yarım tur, yani 180° eder.",
    ],
    lab: {
      knob: "Tepe konumu",
      min: 0,
      max: 10,
      start: 5,
      try: "Tepeyi sağa taşı. Hangi açı büyüyor?",
      run: (n) => {
        const x = 100 + 28 * n,
          a = (Math.atan2(120, x - 64) * 180) / pi,
          b = (Math.atan2(120, 416 - x) * 180) / pi;
        return {
          result: "Toplam 180°",
          why:
            "Solda yaklaşık " +
            fmt(a, 1) +
            "°, sağda " +
            fmt(b, 1) +
            "°, tepede " +
            fmt(180 - a - b, 1) +
            "° var. Yuvarlama son basamağı etkileyebilir.",
          art:
            line(22, 37, 458, 37, muted, 2) +
            path(`M64 157 L${x} 37 L416 157 Z`, teal, 4, pale) +
            circle(x, 37, 6, red) +
            label(70, 188, fmt(a, 1) + "°") +
            label(410, 188, fmt(b, 1) + "°") +
            label(x, 25, fmt(180 - a - b, 1) + "°", red),
        };
      },
    },
    explore: [
      [
        5,
        "Kırmızı nokta alt kenarın tam ortasının üstünde. İki yan kenar aynı boyda olduğu için alttaki iki açı eşit.",
      ],
      [
        10,
        "Tepe sağa kayınca sağ kenar dikleşti. Sağ alttaki açı büyüdü, sol alttaki açı küçüldü.",
      ],
      [
        0,
        "Tepe şimdi solda. Alt açıların yerleri değişti. Üç açıyı üst çizginin altında yan yana getirince yine 180° eder.",
      ],
    ],
    terms: [
      [
        "Üçgen",
        "Uçlarından birleşmiş üç düz kenarın çevrelediği şekil.",
        "triangle",
      ],
      [
        "İç açı",
        "Bir köşede iki kenar arasında, üçgenin içinde kalan açıklık.",
        "interior angle",
      ],
      [
        "Paralel",
        "Üst çizgi ve taban gibi aynı düzlemde ne kadar uzatsan da birbirini kesmeyen doğrular.",
        "parallel",
      ],
    ],
    uses: "Oyunlarda üçgenlerden yüzeyler kurulur. Küreye çizilen büyük çember yaylarında bu düzlem kuralı değişebilir.",
    sources: elements("I", "propI32", "I.32"),
  },
  {
    id: "geo-pisagor",
    title: "Köşegen ve Pisagor bağıntısı",
    year: -1900,
    when: "MÖ 1900–1600",
    level: 2,
    history:
      "Eski Babil tabletlerinde dik üçgen hesabı örnekleri var. YBC 7289 bir kare köşegenini yaklaşık verir. Çok daha sonra Öklid bu bağıntıyı genel biçimde kanıtladı.",
    ask: "Dikdörtgen bahçenin 3 metre enini ve 4 metre boyunu biliyoruz. Karşı köşeye gergin bir ip kaç metre olmalı?",
    idea: "Dik açının karşısındaki uzun kenara hipotenüs diyelim. Uzunluğu c, öbür iki kenar a ile b olsun. Bir sayının kendisiyle çarpımını üstüne 2 yazarak gösteririz. Kenarlara kurulan karelerin alanları a² + b² = c² eşitliğini sağlar.",
    worked: [
      "Kısa kenarın karesi 3 × 3 = 9.",
      "Diğer kenarın karesi 4 × 4 = 16. Birleştirince 25 birim kare eder.",
      "Hangi pozitif uzunluğun karesi 25? 5 × 5 = 25. İp 5 metredir.",
    ],
    lab: {
      knob: "Yatay kenar",
      min: 1,
      max: 9,
      start: 4,
      try: "Yüksekliği 3 bırak. Yatay kenarı büyütüp çapraz ipin boyunu izle.",
      run: (n) => ({
        result: "3² + " + n + "² = " + (9 + n * n),
        why:
          "Hipotenüs yaklaşık " +
          fmt(Math.hypot(3, n)) +
          " birim. Renkli karelerin alanı toplamı bu uzunluğun karesidir.",
        art:
          path(`M26 90V156H${26 + 22 * n}Z`, teal, 4, pale) +
          line(26, 90, 26 + n * 22, 156, red, 5) +
          path("M26 144h12v12", ink, 2) +
          label(26 + n * 11, 185, n) +
          label(13, 129, "3") +
          dots(9, (i) =>
            box(
              272 + (i % 3) * 13,
              84 + Math.floor(i / 3) * 13,
              11,
              11,
              blue,
              1,
            ),
          ) +
          label(326, 109, "+") +
          dots(n * n, (i) =>
            box(
              348 + (i % n) * 13,
              103 - n * 6.5 + Math.floor(i / n) * 13,
              11,
              11,
              teal,
              1,
            ),
          ),
      }),
    },
    explore: [
      [
        3,
        "Dik kenarların boyu 3. Sağda her iki karede de üçer kutudan üç sıra var. Karşı kenarın karesi 9 + 9 = 18.",
      ],
      [
        4,
        "Yeşil karede artık 4 × 4 = 16 kutu var. Mavilerle birlikte 25 eder. 5 × 5 = 25 olduğu için kırmızı ip 5 birim.",
      ],
      [
        5,
        "Yatay kenara bir birim ekleyince yeşil kutuların sayısı 16’dan 25’e çıktı. İpin boyu karesi 34 olan pozitif sayı.",
      ],
    ],
    terms: [
      [
        "Dik üçgen",
        "Bir köşesinde 90° açı bulunan üçgen. Küçük siyah köşe işareti bu açıyı gösterir.",
        "right triangle",
      ],
      [
        "Hipotenüs",
        "Dik açının karşısındaki kenar. Şekilde kırmızı ip bu kenarı izliyor.",
        "hypotenuse",
      ],
      [
        "a²",
        "a uzunluğundaki iki kenarı çarpınca elde ettiğin sayı. a kenarlı karenin alanını verir.",
        "a squared",
      ],
      [
        "Karekök",
        "Bir uzunluğun karesini biliyorsan uzunluğu geri bulmak için kullandığın işlem.",
        "square root",
      ],
    ],
    uses: "İki pikselin ekrandaki düz çizgi uzaklığını yatay ve düşey farklardan bulabilirsin.",
    sources: [
      hist("Babylonian_Pythagoras", "Babil’in dik üçgen hesapları"),
      ...elements("I", "propI47", "I.47"),
    ],
    link: 401,
  },
  {
    id: "geo-benzerlik",
    title: "Benzerlik ve ölçek",
    year: -300,
    when: "Yaklaşık MÖ 300",
    level: 2,
    history:
      "Öklid, VI. kitabında aynı açıları taşıyan üçgenlerin karşılıklı kenarlarının aynı oranda olduğunu kanıtladı.",
    ask: "Sopanın boyu 1 metre, gölgesi 2 metre. Aynı anda gölgesi 8 metre olan bir ağaç ne kadar yüksek?",
    idea: "Bir üçgeni her yönde aynı oranda büyütürsek açılar kalır. Böyle şekillere benzer deriz. Büyütme katsayısı yeni uzunluğu eskisine bölerek bulunur.",
    worked: [
      "Düz zeminde sopayı ve ağacı dik düşün. Güneş ışınlarını paralel alırsak iki gölge üçgeninin açıları aynıdır.",
      "Ağacın gölgesi sopanınkinin 8 ÷ 2 = 4 katı.",
      "O hâlde boyu da 4 katıdır. 4 × 1 = 4 metre.",
    ],
    lab: {
      knob: "Büyütme katsayısı",
      min: 1,
      max: 5,
      start: 3,
      try: "Katsayıyı 2’den 4’e çıkar. Taban ve yükseklik birlikte mi büyüdü?",
      run: (n) => {
        const fig = (x: number, m: number) =>
          path(`M${x} 153v-${25 * m}l${50 * m} ${25 * m}Z`, teal, 3, pale) +
          label(x + 25 * m, 183, 2 * m) +
          label(x - 16, 158 - 12.5 * m, m, blue);
        return {
          result: "Yükseklik ÷ taban = 1/2",
          why:
            fmt(n) +
            " ÷ " +
            2 * n +
            " = 0,5. Boy değişse bile bu oran aynı kalıyor.",
          art: fig(48, 1) + fig(183, n),
        };
      },
    },
    explore: [
      [
        1,
        "İki üçgenin de yüksekliği 1, tabanı 2. Soldakini sağa taşısan kenarlar tam üst üste gelir.",
      ],
      [
        2,
        "Sağda yükseklik 2, taban 4 oldu. İki uzunluk da iki katına çıktığı için eğik kenarın yerle yaptığı açı değişmedi.",
      ],
      [
        4,
        "Sağdaki gölge 8 birim. Yükseklik yine gölgenin yarısı, yani 4 birim. Küçük üçgendeki 1/2 oranı korundu.",
      ],
    ],
    terms: [
      ["Taban", "Bu çizimde üçgenin yere oturan alt kenarı.", "base"],
      [
        "Oran",
        "İki miktarı bölerek karşılaştırdığında bulduğun değer. Burada yüksekliği tabana bölüyoruz.",
        "ratio",
      ],
      [
        "Ölçek",
        "Yeni uzunluğun ilk uzunluğa oranı. Örneğin 2 kat büyütmede bütün kenarları 2 ile çarparız.",
        "scale factor",
      ],
    ],
    uses: "Bir resmi bozmadan büyütmek için genişliğe ve yüksekliğe aynı katsayı uygulanır.",
    sources: elements("VI", "propVI4", "VI.4"),
    link: 408,
  },
  {
    id: "geo-pi",
    title: "Çember, çap ve pi sayısı",
    year: -250,
    when: "Yaklaşık MÖ 250",
    level: 2,
    history:
      "Arşimet, çemberin içine ve dışına düzgün çokgenler yerleştirerek çevrenin çapa oranını iki sayı arasında sıkıştırdı. Pi simgesi çok sonra yaygınlaştı.",
    ask: "Bir tekerleğin çapı 10 cm ise kaymadan bir tur döndüğünde ne kadar gider?",
    idea: "Merkezden aynı uzaklıktaki noktalar çemberi oluşturur. Bu uzaklık yarıçaptır. Merkezden geçerek iki ucu birleştiren çap iki yarıçap eder. Çevreyi çapa böldüğümüzde daima aynı sayıyı buluruz. Adı pi, işareti π ve yaklaşık değeri 3,14159.",
    worked: [
      "Bir turda tekerleğin bütün çevresi zemine değer.",
      "Çevre = çap × π. Çap 10 cm ise bir turda tam 10π cm gider.",
      "10 × 3,14159 = 31,4159 cm. Bu son değer yaklaşıktır.",
    ],
    lab: {
      knob: "Kenar sayısı",
      min: 4,
      max: 30,
      start: 6,
      try: "İç ve dış çizgileri karşılaştır. Kenar sayısını artırınca ne oluyor?",
      run: (n) => {
        const a = pi / n;
        const poly = (r: number, c: string) =>
          path(
            dots(
              n,
              (i) =>
                (i ? "L" : "M") +
                (116 + r * Math.cos(2 * a * i + a)) +
                " " +
                (100 + r * Math.sin(2 * a * i + a)),
            ) + "Z",
            c,
            2.6,
          );
        return {
          result: fmt(n * Math.sin(a), 4) + " < π < " + fmt(n * Math.tan(a), 4),
          why: "Çevreleri çapa böldük. İçteki mavi çokgenin oranı düşük, dıştaki kırmızınınki yüksek. Sınırlar yuvarlanmıştır.",
          art:
            poly(65 / Math.cos(a), red) +
            circle(116, 100, 65, "none", ink, 3) +
            poly(65, blue) +
            label(346, 60, "İç " + fmt(n * Math.sin(a), 4), blue) +
            label(346, 108, "π ≈ 3,14159") +
            label(346, 156, "Dış " + fmt(n * Math.tan(a), 4), red),
        };
      },
    },
    explore: [
      [
        4,
        "Mavi karenin köşeleri çembere değiyor. Kırmızı kare çemberi sarıyor. Çemberin çevresi bu iki karenin çevreleri arasında.",
      ],
      [
        6,
        "Mavi altıgenin her kenarı bir yarıçap kadar. Altı yarıçap üç çap ettiğinden içteki oran tam 3.",
      ],
      [
        30,
        "Kenarlar kısaldıkça düz çizgiler çemberi daha yakından izledi. İki sınır da 3,14 değerine çok yakın.",
      ],
    ],
    terms: [
      [
        "Çap",
        "Çemberin bir ucundan diğerine merkezden geçerek çizilen doğru parçasının uzunluğu.",
        "diameter",
      ],
      [
        "Çevre",
        "Şeklin sınırını bir tur izlediğinde katettiğin yol.",
        "circumference",
      ],
      [
        "π",
        "Çemberin çevresini çapına böldüğünde çıkan sayı. “Pi” diye okunur.",
        "pi",
      ],
      [
        "≈",
        "İki değerin birbirine yakın olduğunu gösterir. π ≈ 3,14 ifadesinde son rakamları yazmadık.",
        "approximately equal to",
      ],
    ],
    uses: "Ekranda bir çemberi kısa çizgilerle göstermek mümkündür. Kenar arttıkça şekil düzelir ama çizim işi de artar.",
    sources: [
      hist("Pi_chronology", "Pi yaklaşımları"),
      bio("Archimedes", "Arşimet"),
    ],
    link: 405,
  },
  {
    id: "geo-trigonometri",
    title: "Sinüs, kosinüs ve tanjant",
    year: 500,
    when: "Yaklaşık 500",
    level: 2,
    history:
      "Hindistan’da Aryabhata gök hesapları için çember kirişlerinin yarılarını tabloya döktü. Bunlar yarıçapa göre ölçeklenmiş sinüs değerlerine karşılık gelir.",
    ask: "Üst ucu duvara dayalı 5 metrelik bir merdivenin ayağı duvardan 4 metre uzakta. Merdivenin ne kadarı yükselmeye karşılık geliyor?",
    idea: "Dik üçgendeki dar bir açıya bak. Karşı kenarın hipotenüse oranı sinüs, bitişik dik kenarın hipotenüse oranı kosinüstür. Karşıyı bitişiğe bölersen tanjantı bulursun. Aynı açılı üçgenlerde bu oranlar korunur.",
    worked: [
      "Yerden yüksekliğin karesi 5² − 4² = 9. Öyleyse yükseklik 3 metre.",
      "Merdivenin yerle yaptığı açı için sinüs 3/5, kosinüs 4/5.",
      "Tanjant 3/4. Yatayda dört birim giderken üç birim yükseliyorsun.",
    ],
    lab: {
      knob: "Yükselme açısı (°)",
      min: 10,
      max: 80,
      start: 30,
      try: "Açıyı 45° yap. İki dik kenar nasıl?",
      run: (n) => {
        const a = (pi * n) / 180,
          x = Math.cos(a),
          y = Math.sin(a);
        return {
          result: "Tanjant ≈ " + fmt(y / x),
          why: "Uzun kenarı 1 aldık. Mavi taban kosinüsü, kırmızı yükseklik sinüsü gösteriyor.",
          art:
            line(45, 173, 45 + 150 * x, 173, blue, 6) +
            line(45 + 150 * x, 173, 45 + 150 * x, 173 - 150 * y, red, 6) +
            line(45, 173, 45 + 150 * x, 173 - 150 * y) +
            label(340, 65, "Sinüs ≈ " + fmt(y), red) +
            label(340, 110, "Kosinüs ≈ " + fmt(x), blue) +
            label(340, 155, "Açı " + n + "°"),
        };
      },
    },
    explore: [
      [
        30,
        "Siyah kenar 1 birim. 30° açıda kırmızı kenar onun yarısı kadar, dolayısıyla sinüs 0,5.",
      ],
      [
        45,
        "Merdiven 45° açıyla duruyor. Mavi ve kırmızı kenarların uzunlukları eşit. Birini diğerine bölünce tanjant 1 çıkar.",
      ],
      [
        60,
        "30° ile 60° birlikte bir dik açı eder. 30°’nin karşısındaki 0,5 birimlik kenar şimdi 60°’nin yanında. Mavi taban kosinüsü veriyor.",
      ],
    ],
    terms: [
      [
        "Hipotenüs",
        "Dik açının karşısındaki uzun kenar. Burada siyah merdiven.",
        "hypotenuse",
      ],
      [
        "Sinüs",
        "Merdivenin ulaştığı yüksekliği merdivenin boyuna bölünce çıkan oran.",
        "sine",
      ],
      [
        "Kosinüs",
        "Merdivenin ayağıyla duvar arasındaki uzaklığın merdiven boyuna oranı.",
        "cosine",
      ],
      [
        "Tanjant",
        "Yüksekliğin yatay uzaklığa oranı. Yatayda bir birim giderken ne kadar yükseldiğini gösterir.",
        "tangent",
      ],
    ],
    uses: "Bir hareketin sağa ve yukarı giden kısımlarını hesaplarken oyun motorları bu oranlardan yararlanır.",
    sources: [hist("Trigonometric_functions", "Trigonometri")],
    link: 408,
  },
  {
    id: "geo-koordinat",
    title: "Koordinat düzlemi ve eğim",
    year: 1637,
    when: "1637",
    level: 2,
    history:
      "Descartes, Geometri adlı çalışmasında eğrilerle cebirsel denklemler arasında bağ kurdu. Fermat da benzer bir yaklaşım geliştirdi. Bugünkü iki eksenli gösterim zamanla yerleşti.",
    ask: "Eğimi değişmeyen bir yol yatay 4 metrede 2 metre yükseliyor. Yatay 6 metrede ne kadar yükselir?",
    idea: "Bir konumu (x, y) diye yaz. x sağa, y yukarı saydığın uzaklıktır. Başlangıçtan sola ya da aşağı gidersen eksi kullan. Bir doğrunun eğimi, düşey değişimi sıfırdan farklı yatay değişime bölerek bulunur.",
    worked: [
      "İlk nokta (0, 0), ikinci nokta (4, 2).",
      "Eğim 2 ÷ 4 = 0,5. Başlangıçtan her bir metre sağa gidince yarım metre yükselirsin. Bunu y = 0,5 × x ile yazıyoruz.",
      "x yerine 6 koy. Yükseklik 0,5 × 6 = 3 metre.",
    ],
    lab: {
      knob: "Yükselme",
      min: -3,
      max: 3,
      start: 2,
      try: "Yatay adım 4 kalsın. Yükselmeyi eksilere çek.",
      run: (n) => ({
        result: "Eğim = " + fmt(n / 4),
        why:
          n > 0
            ? "Sağa giderken yukarı çıkıyorsun."
            : n < 0
              ? "Sağa giderken aşağı iniyorsun."
              : "Yükseklik hiç değişmedi. Yol yatay.",
        art:
          dots(5, (i) => line(185 + i * 25, 15, 185 + i * 25, 185, pale, 2)) +
          dots(7, (i) => line(175, 25 + 25 * i, 295, 25 + 25 * i, pale, 2)) +
          line(185, 100, 285, 100, blue, 3) +
          line(285, 100, 285, 100 - 25 * n, red, 4) +
          line(185, 100, 285, 100 - 25 * n, ink, 4) +
          circle(185, 100, 6) +
          circle(285, 100 - 25 * n, 6) +
          label(120, 106, "(0, 0)") +
          label(353, 107 - 25 * n, "(4, " + n + ")"),
      }),
    },
    explore: [
      [
        2,
        "Soldaki noktadan sağa dört kare ilerle, iki kare yukarı çık. Sağ nokta (4, 2). Her yatay birime yarım birim yükseliş düşüyor.",
      ],
      [
        0,
        "İki yeşil nokta aynı hizada. Sağa dört kare gidiyorsun ama hiç yükselmiyorsun. Eğim 0 ÷ 4 = 0.",
      ],
      [
        -2,
        "Sağ nokta başlangıçtan iki kare aşağıda. İnişi eksiyle gösterdiğimiz için eğim −2 ÷ 4 = −0,5.",
      ],
    ],
    terms: [
      [
        "(x, y)",
        "Bir noktanın adresi. İlk sayı yatay, ikinci sayı düşey konumu gösterir.",
        "ordered pair",
      ],
      [
        "Başlangıç noktası",
        "Her iki konumu da sıfır aldığın yer. Şekilde soldaki yeşil nokta.",
        "origin",
      ],
      [
        "Eğim",
        "Bir doğru boyunca bir birim sağa ilerleyince yüksekliğin ne kadar değiştiği.",
        "slope",
      ],
    ],
    uses: "Bir çizgi çizdirirken ekranda kaç piksel sağa, kaç piksel yukarı gidileceğini eğim belirler. Bazı ekranlarda y ekseni aşağıya doğru artar.",
    sources: [bio("Descartes"), calc],
    link: 415,
  },
  {
    id: "geo-kure",
    title: "Kürede üçgen ve eğrilik",
    year: 1854,
    when: "1854",
    level: 3,
    history:
      "Riemann, Göttingen’deki dersinde geometrinin temel varsayımlarını ve eğriliği ele aldı. Küresel üçgenler yüzyıllardır biliniyordu. Burada o genel fikri küre üzerinden deniyoruz.",
    ask: "Bir üçgenin üç köşesi de dik açı olabilir mi?",
    idea: "Kürede yerel olarak en kısa giden yola jeodezik denir. Küre merkezinden geçen bir düzlemin yüzeyde oluşturduğu büyük çemberin kısa yayı buna örnektir. Ekvator ve kutuplardan geçen boylam çemberleri bu türdendir.",
    worked: [
      "Kuzey Kutbu’ndan ekvatora in. Ekvator boyunca çeyrek tur git. Yeni boylamdan kutba dön.",
      "Her iki boylam da ekvatorla dik kesişir. Kutupta boylamlar arasındaki açı çeyrek turdur.",
      "İç açı toplamı 90 + 90 + 90 = 270°. Düzlemdeki paralel doğru adımı burada işlemez.",
    ],
    lab: {
      knob: "Boylam aralığı (°)",
      min: 15,
      max: 150,
      start: 90,
      try: "Kutup açısını küçült. Toplam hangi sayıya yaklaşıyor?",
      run: (n) => {
        const a = (n * pi) / 360;
        // Orthographic view, tilted toward the north pole. The equator projects to a 80 × 30 ellipse.
        const meridian = (t: number, sign: number) =>
          136 +
          sign * 80 * Math.sin(a) * Math.sin(t) +
          " " +
          (100 +
            30 * Math.cos(a) * Math.sin(t) -
            Math.sqrt(5500) * Math.cos(t));
        const patch =
          dots(41, (i) => (i ? "L" : "M") + meridian((i * pi) / 80, -1)) +
          dots(41, (i) => {
            const t = a * (i / 20 - 1);
            return (
              "L" + (136 + 80 * Math.sin(t)) + " " + (100 + 30 * Math.cos(t))
            );
          }) +
          dots(41, (i) => "L" + meridian(((40 - i) * pi) / 80, 1)) +
          "Z";
        return {
          result: "90° + 90° + " + n + "° = " + (180 + n) + "°",
          why:
            "İki ekvator açısı dik kaldı. Düzlem toplamını " +
            n +
            " derece aştın.",
          art:
            circle(136, 100, 80, pale, ink) +
            curve(
              (t) => 136 + 80 * Math.sin(t * 2 * pi),
              (t) => 100 + 30 * Math.cos(t * 2 * pi),
              muted,
              2,
            ) +
            path(patch, teal, 3, gold) +
            label(352, 86, "Kutup açısı") +
            label(352, 127, n + "°", red, 26),
        };
      },
    },
    explore: [
      [
        15,
        "Sarı dilim ince. Alt iki köşede de 90° var. Tepedeki 15° ile birlikte toplam 195° ediyor.",
      ],
      [
        90,
        "Sarı üçgenin üç köşesi de artık birer dik açı. Her biri 90° olduğu için toplam 270°.",
      ],
      [
        150,
        "Boylamlar daha çok ayrıldı. Ekvatorla buluştukları açılar yine dik. Yalnız tepe açısı büyüdüğü için toplam 330° oldu.",
      ],
    ],
    terms: [
      [
        "Ekvator",
        "Dünya’yı kuzey ve güney yarılarına bölen çember. Şekilde eğik bakış yüzünden oval görünüyor.",
        "equator",
      ],
      [
        "Boylam çemberi",
        "Kutuplardan ve yüzeyde seçtiğin bir noktadan geçen büyük çember.",
        "meridian circle",
      ],
      [
        "Jeodezik",
        "Yüzeyde çizilen ve her yeterince kısa parçası uçları arasındaki en kısa yolu veren çizgi.",
        "geodesic",
      ],
    ],
    uses: "Küre yaklaşımıyla iki kent arası uçuş yolunu hesaplarken haritadaki düz çizgi yanıltabilir. Gerçek Dünya kutuplarda biraz basıktır.",
    sources: [bio("Riemann"), multi],
  },
  {
    id: "analiz-dizi",
    title: "Diziler ve ardışık kurallar",
    year: 1202,
    when: "1202",
    level: 2,
    history:
      "Fibonacci’nin Liber abaci kitabındaki tavşan sorusu, her dönemin önceki iki döneme bağlı olduğu bir sayma örneğidir. Kitap, onluk sayı yazımını Avrupa’da yaygınlaştırmaya da yardım etti.",
    ask: "Bir merdivende her seferinde bir ya da iki basamak çıkabiliyorsun. Dört basamağı kaç farklı sırayla çıkarsın?",
    idea: "Sıralı sayılar bir dizi oluşturur. Sıradaki her sayıya terim deriz. Burada n basamak için yol sayısına A(n) diyelim. Son hamle bir basamaksa A(n−1), iki basamaksa A(n−2) olasılık vardır. İki grubu topla.",
    worked: [
      "Bir basamak için tek yol var. İki basamakta iki yol var. Ya tek tek ya birden çıkarsın.",
      "Üç basamak için A(3) = 2 + 1 = 3.",
      "Dört için A(4) = 3 + 2 = 5. Yollar 1111, 112, 121, 211 ve 22. Her rakam bir hamleyi gösterir.",
    ],
    lab: {
      knob: "Basamak sayısı",
      min: 3,
      max: 9,
      start: 5,
      try: "Bir basamak ekle. Önceki iki çubuğun değerlerini topla.",
      run: (n) => {
        const a = [1, 2];
        while (a.length < n) a.push(a.at(-1)! + a.at(-2)!);
        return {
          result: a[n - 3] + " + " + a[n - 2] + " = " + a[n - 1] + " yol",
          why: "Her çubuk bir basamak sayısına karşılık gelir. İki mavi çubuğun toplamı kırmızı çubuğun değerini verir.",
          art: dots(n, (i) => {
            const x = 240 + (i - (n - 1) / 2) * 49,
              h = (125 * a[i]) / a[n - 1];
            return (
              box(
                x - 17,
                168 - h,
                34,
                h,
                i === n - 1 ? red : i >= n - 3 ? blue : teal,
                1,
              ) +
              label(x, 158 - h, a[i]) +
              label(x, 190, i + 1, muted, 17)
            );
          }),
        };
      },
    },
    explore: [
      [
        3,
        "Her rakam bir hamle. 111, 12 ve 21 ile üç basamağa çıkarsın. Kırmızı çubuğun üstündeki 3 bu yolları sayıyor.",
      ],
      [
        4,
        "Son hamlen tek basamaksa 3. basamaktan, çiftse 2. basamaktan gelirsin. Mavi çubuklarda 3 ve 2 yol var. Toplam 5.",
      ],
      [
        5,
        "Az önceki kırmızı 5 şimdi mavi. Son hamleye 3. veya 4. basamaktan başlarsın. Toplam 3 + 5 = 8 yol var.",
      ],
    ],
    terms: [
      ["Dizi", "Sırayla yazılan sayılar.", "sequence"],
      ["Terim", "Dizideki sayılardan biri.", "term"],
      [
        "A(n)",
        "n basamağı kaç farklı hamle sırasıyla çıkabileceğin.",
        "number of ways to climb n steps",
      ],
    ],
    uses: "Bilgisayara aynı alt soruyu tekrar tekrar çözdürmek yerine son iki sonucu saklayabilirsin.",
    sources: [bio("Fibonacci")],
    link: 411,
  },
  {
    id: "analiz-seri",
    title: "Sonsuz seri ve kalan pay",
    year: -225,
    when: "Yaklaşık MÖ 225",
    level: 2,
    history:
      "Arşimet, parabol denen eğriyle bir doğru arasında kalan alanı, her turda eklenen toplam alanın dörtte bire indiği üçgenlerle hesapladı. Aynı mantığı burada yarıya bölerek deniyoruz.",
    ask: "Bir ekmeğin önce yarısını, sonra kalanın yarısını al. Bu iş sürerse toplamın bir ekmeği geçer mi?",
    idea: "Parçaları sıraya diz. Bu sıradaki her sayıya terim, onları peş peşe toplamaya seri denir. İlk n terimin toplamı kısmi toplamdır. Her yeni parça öncekinin yarısı. Boşta kalan pay da her adımda yarıya iner.",
    worked: [
      "İlk pay 1/2. İkincisi 1/4. Toplam 3/4.",
      "Üçüncü pay 1/8. Toplam 7/8. Kalan 1/8.",
      "n adım sonra kalan 1/2ⁿ, yani 1’i n kez ikiye bölmenin sonucudur. Toplam 1 − 1/2ⁿ olur.",
      "Kalanı istediğin kadar küçültebilirsin. Bu anlamda serinin toplamı 1’dir.",
    ],
    lab: {
      knob: "Bölme sayısı",
      min: 1,
      max: 8,
      start: 3,
      try: "Parça ekle. Sağ uçtaki altın renkli bölüm neden hiç tamamen kaybolmuyor?",
      run: (n) => ({
        result: 2 ** n - 1 + "/" + 2 ** n + " alındı",
        why:
          "Geriye 1/" +
          2 ** n +
          " kaldı. Her sonlu adımda bu sayı sıfırdan büyüktür.",
        art:
          box(24, 65, 432, 64, gold, 0) +
          dots(n, (i) =>
            box(
              24 + 432 * (1 - 2 ** -i),
              65,
              432 / 2 ** (i + 1),
              64,
              i % 2 ? blue : teal,
              0,
            ),
          ) +
          bracket(24, 145, 432) +
          label(240, 180, "Bir bütün") +
          label(240, 38, "Kalan 1/" + 2 ** n),
      }),
    },
    explore: [
      [
        1,
        "Ekmeği ortadan böl. Yeşil yarıyı aldın. Aynı büyüklükteki sarı yarı, yani 1/2 kaldı.",
      ],
      [
        2,
        "Sarı yarıyı yeniden ikiye ayır. Mavi parçayı da alınca dört çeyreğin üçünü almış oldun. Sarı pay şimdi 1/4.",
      ],
      [
        4,
        "İki kez daha yarıya bölünce sarı pay önce 1/8, sonra 1/16 olur. Aldığın parçaların toplamı 15/16 ile bütüne yaklaştı.",
      ],
    ],
    terms: [
      [
        "1/4",
        "Bir bütünü dört eş parçaya ayırınca çıkan parçalardan biri.",
        "one quarter",
      ],
      ["Seri", "Bir sıradaki sayıları peş peşe toplama işlemi.", "series"],
      [
        "Kısmi toplam",
        "Şu ana kadar aldığın parçaların toplamı.",
        "partial sum",
      ],
      [
        "2ⁿ",
        "1’i n kez 2 ile çarpınca elde ettiğin sayı.",
        "two to the power of n",
      ],
    ],
    uses: "Yaklaşık bir hesapta henüz toplamadığın terimlerin etkisini sınırlayarak ne zaman duracağını seçersin.",
    sources: [origin, calc],
  },
  {
    id: "analiz-limit",
    title: "Limit ve istenen hata sınırı",
    year: 1821,
    when: "1821",
    level: 3,
    history:
      "Cauchy, Cours d’analyse kitabında limit ve yakınsamayı öğretimin merkezine aldı. Deneyde daha sonra kesinleşen hata sınırı dilini kullanıyoruz.",
    ask: "Her turda 1 metreyi daha çok parçaya ayırıyorsun. Bir parçanın boyu ne zaman 0,1 metreden kesinlikle kısa olur?",
    idea: "n eş parçanın her biri 1/n metre. n büyürken bu dizi sıfıra yaklaşır. Ne kadar küçük bir pozitif hata sınırı seçersen seç, bir sıradan sonraki bütün terimler sıfıra bu sınırdan daha yakın olur. Bu yüzden limit sıfırdır.",
    worked: [
      "1/n < 0,1 koşulunda n pozitif. İki yanı n ile çarpınca 1 < 0,1n elde edilir.",
      "Dolayısıyla n > 10. İlk uygun tam sayı 11.",
      "Genelde sınırı ε harfiyle yazalım. n > 1/ε olan her n için 1/n < ε olur. Bu, limitin 0 olduğunu kanıtlar.",
    ],
    lab: {
      knob: "Parça sayısı",
      min: 2,
      max: 20,
      start: 10,
      try: "10 ve 11’i karşılaştır. Kırmızı çizginin üstünde durmak yeterli mi?",
      run: (n) => ({
        result: "1/" + n + " ≈ " + fmt(1 / n, 4),
        why:
          n === 10
            ? "Tam 0,1. Parça henüz 0,1 metreden kısa değil."
            : n > 10
              ? "Parça 0,1 metreden kısa. Parça sayısı arttıkça boy daha da kısalır."
              : "Bir parçanın boyu 0,1 metreyi aşıyor.",
        art:
          line(30, 174, 450, 174) +
          line(30, 144, 450, 144, red) +
          label(380, 127, "Sınır 0,1", red) +
          dots(19, (i) =>
            circle(
              41 + 22 * i,
              174 - 300 / (i + 2),
              n === i + 2 ? 8 : 4,
              n === i + 2 ? gold : blue,
              ink,
              1,
            ),
          ) +
          label(250, 39, "n = " + n),
      }),
    },
    explore: [
      [
        5,
        "Bir metreyi beşe bölünce her parça 0,2 metre. Sarı nokta, 0,1 metreyi gösteren kırmızı çizginin üstünde.",
      ],
      [
        10,
        "Parça sayısı iki katına çıkınca boy yarıya indi. Sarı nokta tam çizgide. 0,1 metreye eşit olmak daha kısa olma şartını sağlamaz.",
      ],
      [
        11,
        "Sarı nokta ilk kez çizginin altına geçti. Aynı metreyi daha çok parçaya bölersen boy daha da kısalır. Bundan sonra sınır aşılmaz.",
      ],
    ],
    terms: [
      [
        "1/n",
        "Bir metrenin n eş parçasından birinin metre cinsinden boyu.",
        "one over n",
      ],
      [
        "<",
        "Soldaki sayı sağdakinden küçüktür. Eşitlik kabul edilmez.",
        "less than",
      ],
      [
        "ε",
        "Epsilon diye okunur. İzin verdiğimiz farkın üst sınırı.",
        "epsilon",
      ],
      [
        "Limit",
        "Terimlerin sonunda istediğimiz kadar yakınına gelip yakın kaldığı değer.",
        "limit",
      ],
    ],
    uses: "Bir hesapta ilk kez küçük bir hata görmek yanıltabilir. Sonraki adımlarda da hatanın küçük kalacağını ayrıca göstermek gerekebilir.",
    sources: [bio("Cauchy"), real],
    link: 425,
  },
  {
    id: "analiz-sureklilik",
    title: "Süreklilik ve ara değer teoremi",
    year: 1817,
    when: "1817",
    level: 3,
    history:
      "Bolzano, işaret değiştiren sürekli bir fonksiyonun arada sıfır olacağını 1817’de geometrik bir çizime güvenmeden kanıtlama yolunu araştırdı.",
    ask: "Karesi 2 olan sayıyı tam yazmadan yerini iki işaret arasına nasıl alırsın?",
    idea: "Bir girdiye bir çıktı veren kurala fonksiyon diyelim. Süreklilik, girdiyi bir noktaya yeterince yaklaştırınca çıktının da oradaki değere istenen kadar yaklaşmasını garanti eder. Kapalı bir aralıkta sürekli bir fonksiyon, uçlardaki değerler arasındaki her değeri alır.",
    worked: [
      "f(x) = x² − 2 sürekli. f(1) = −1, f(2) = 2. Arada bir yerde sonuç sıfırdır.",
      "Orta noktada f(1,5) = 0,25. Pozitif olduğundan 1 ile 1,5 arasını tut.",
      "Yeni ortada f(1,25) negatiftir. Artık kök 1,25 ile 1,5 arasında.",
    ],
    lab: {
      knob: "Yarıya bölme turu",
      min: 0,
      max: 8,
      start: 2,
      try: "Her turda mavi aralığın boyunu izle. Kırmızı işaret hep içeride mi?",
      run: (n) => {
        let a = 1,
          b = 2;
        for (let i = 0; i < n; i++) {
          const m = (a + b) / 2;
          if (m * m < 2) a = m;
          else b = m;
        }
        const x = (m: number) => 40 + 400 * (m - 1);
        return {
          result: fmt(a, 8) + " < √2 < " + fmt(b, 8),
          why:
            "Kökü içeren aralığın genişliği ilk genişliğin 1/" +
            2 ** n +
            " katı. √2, karesi 2 olan pozitif sayı.",
          art:
            line(40, 106, 440, 106) +
            box(x(a), 86, x(b) - x(a), 40, blue, 0) +
            line(x(Math.SQRT2), 68, x(Math.SQRT2), 140, red) +
            label(x(Math.SQRT2), 50, "√2", red) +
            label(40, 152, 1) +
            label(440, 152, 2),
        };
      },
    },
    explore: [
      [
        0,
        "1’in karesi 1, 2’nin karesi 4. Kareler arada sıçramadan büyüdüğü için karesi 2 olan kırmızı işareti mavi aralıkta arıyoruz.",
      ],
      [
        1,
        "Ortadaki 1,5’in karesi 2,25. Bu çok büyük. Kırmızı işaret solda kaldığı için mavi aralığın sağ yarısını eliyoruz.",
      ],
      [
        2,
        "Yeni orta nokta 1,25. Karesi 1,5625 ile 2’den küçük. Bu kez sağ yarıyı tutuyoruz. Arama alanı ilk genişliğinin dörtte birine indi.",
      ],
    ],
    terms: [
      ["√2", "Kendisiyle çarpınca 2 veren pozitif sayı.", "square root of two"],
      [
        "f(x)",
        "Burada x’i kendisiyle çarpıp 2 çıkarınca kalan sayı.",
        "f of x",
      ],
      ["Kök", "İşlemin sonucunu sıfır yapan girdi.", "root"],
      [
        "Süreklilik",
        "Girdiyi yeterince az değiştirince çıktının da istediğin kadar az değişmesi.",
        "continuity",
      ],
    ],
    uses: "Bir simülasyonda iki an arasında işaret değiştiren sürekli bir büyüklüğün sıfırı böyle bulunabilir. Sıçrama varsa sonuç çıkmaz.",
    sources: [bio("Bolzano"), real],
  },
  {
    id: "analiz-turev",
    title: "Anlık değişim ve türev",
    year: 1684,
    when: "1684",
    level: 3,
    history:
      "Newton ve Leibniz 17. yüzyılda farklı yollarla değişim hesabı geliştirdi. Leibniz 1684’te diferansiyel hesap yöntemlerini yayımladı.",
    ask: "Bir arabanın aldığı yol, saniye cinsinden zamanın karesi kadar metre. İkinci saniye dolduğu anda hızı nedir?",
    idea: "Bu harekette ortalama hız yol farkının süreye oranıdır. Çok kısa bir süreyi h ile göster. h sıfıra yaklaşırken bu oranın bir limiti varsa o anda türevi, yani anlık değişim hızını bulursun.",
    worked: [
      "2 anında yol 2² = 4. Biraz sonraki yol (2 + h)² = 4 + 4h + h².",
      "Farkı h’ye böl. h sıfır olmadığı için (4h + h²)/h = 4 + h.",
      "h sıfıra yaklaşırken sonuç 4’e gider. Anlık hız saniyede 4 metredir.",
      "Genel bir t anında [(t + h)² − t²]/h = 2t + h. Dolayısıyla t² fonksiyonunun türevi 2t olur.",
    ],
    lab: {
      knob: "Süreyi bölen sayı",
      min: 1,
      max: 20,
      start: 2,
      try: "h süresini küçült. İki noktadan geçen mavi doğru hangi eğime yaklaştı?",
      run: (n) => {
        const h = 1 / n,
          X = (x: number) => 40 + 122 * x,
          Y = (x: number) => 177 - 16 * x;
        return {
          result: "Ortalama hız " + fmt(4 + h) + " m/s",
          why:
            "h = 1/" +
            n +
            " saniye. Kırmızı çizgi eğriye teğet, yani o andaki yönü gösteriyor. Mavi çizgi iki ölçümden geçiyor.",
          art:
            axes(40, 177) +
            curve(
              (t) => X(3.15 * t),
              (t) => Y(square(3.15 * t)),
              teal,
            ) +
            line(X(1), Y(0), X(3.25), Y(9), red, 3) +
            line(
              X(1.2),
              Y(4 - 0.8 * (4 + h)),
              X(3.25),
              Y(4 + 1.25 * (4 + h)),
              blue,
              3,
            ) +
            circle(X(2), Y(4), 6, red) +
            circle(X(2 + h), Y(square(2 + h)), 5, blue) +
            label(123, 42, "Yol = zaman²", teal),
        };
      },
    },
    explore: [
      [
        1,
        "2. saniyeden 3. saniyeye yol 4 metreden 9 metreye çıkar. Mavi doğrunun eğimi bu bir saniyedeki 5 metrelik artışı gösterir.",
      ],
      [
        2,
        "Yarım saniyede 2,25 metre gidildi. Süreye bölünce 4,5 m/s çıkar. Mavi doğru kırmızıya yaklaştı.",
      ],
      [
        20,
        "Arada yalnızca 0,05 saniye var. İki çizgi neredeyse üst üste. 4 + 0,05 hesabında süre küçüldükçe ortalama hız 4 m/s’ye yaklaşır.",
      ],
    ],
    terms: [
      [
        "m/s",
        "Bir saniyede kaç metre gidildiğini anlatan hız birimi.",
        "meters per second",
      ],
      ["h", "İki ölçüm arasında geçen süre.", "time interval"],
      ["Teğet", "Eğrinin bir noktadaki yönünü gösteren doğru.", "tangent line"],
      [
        "Türev",
        "Bir değerin o anda ne hızla değiştiği. Burada yolun zamana göre türevi hızdır.",
        "derivative",
      ],
    ],
    uses: "Bir konum sensöründe yalnız örnekleri görürsün. Aralık küçülünce ölçme hatasının h’ye bölünmesi hız hesabını bozabilir.",
    sources: [bio("Leibniz"), origin, calc],
    link: 418,
  },
  {
    id: "analiz-zincir",
    title: "Zincir kuralı ve geri yayılım",
    year: 1696,
    when: "1696",
    level: 3,
    history:
      "L’Hôpital, Johann Bernoulli’den aldığı derslere dayanan diferansiyel hesap kitabını 1696’da yayımladı. Bugünkü zincir kuralı dilini o dönemde sistemleşen değişim hesabına uyguluyoruz.",
    ask: "Bir algılayıcının girdisi ikiyle çarpılıp bir artırılıyor. Sonra bu sonucun karesi alınıyor. İlk girdiyi biraz değiştirirsen çıktı ne kadar etkilenir?",
    idea: "Ara sonucu u = 2x + 1, son sonucu y = u² diye yazalım. Bileşik işlemde her aşamanın anlık değişim katsayısı diğerini çarpar. Bu çarpım zincir kuralıdır.",
    worked: [
      "x = 1 iken u = 3 ve y = 9.",
      "İlk aşamanın katsayısı 2. İkinci aşamanınki kare kuralıyla 2u = 6.",
      "Tüm zincirin türevi 6 × 2 = 12. Bu, çok küçük girdi değişimlerinin o noktada yaklaşık 12 kat büyüdüğünü söyler.",
    ],
    lab: {
      knob: "Girdi x",
      min: -3,
      max: 4,
      start: 1,
      try: "x değerini negatif yap. Kare her zaman pozitif ya da sıfırken türev neden negatif olabilir?",
      run: (n) => {
        const u = 2 * n + 1;
        return {
          result: "Türev = 2 × (" + 2 * u + ") = " + 4 * u,
          why:
            u < 0
              ? "Ara sonuç negatif. Girdi artarken kare küçülüyor."
              : "Ara sonuç pozitif. Girdi artarken kare de artıyor.",
          art:
            [n, u, u * u]
              .map(
                (v, i) =>
                  box(18 + i * 172, 67, 100, 60, pale) +
                  label(68 + i * 172, 105, ["x", "u", "y"][i] + " = " + v),
              )
              .join("") +
            tip(124, 97, 183, 97) +
            tip(296, 97, 355, 97) +
            label(153, 51, "× 2", red) +
            label(325, 51, "× " + 2 * u, red) +
            label(240, 171, "Okların üstü değişim katsayıları", muted),
        };
      },
    },
    explore: [
      [
        0,
        "Girdi 0 iken kutularda önce 1, sonra 1 görürsün. Kırmızı çarpanlar 2 ve 2. Çok küçük değişimler sonuçta yaklaşık 4 kat büyür.",
      ],
      [
        1,
        "Bu kez ara sonuç 3. Kare alma adımının çarpanı 2 × 3 = 6 olur. İlk çarpanla birleşince küçük değişimler yaklaşık 12 kat büyür.",
      ],
      [
        -1,
        "Ara sonuç −1 iken girdi biraz artarsa ara sonuç sıfıra yaklaşır. Karesi küçüldüğü için son kutuda 1 yazsa da türev −4 olur.",
      ],
    ],
    terms: [
      ["x", "İlk kutuya verdiğimiz sayı.", "input"],
      [
        "u",
        "x’i ikiyle çarpıp bir ekleyince çıkan ara değer.",
        "intermediate value",
      ],
      ["y", "Ara değerin kendisiyle çarpımı.", "output"],
      [
        "Zincir kuralı",
        "Art arda yapılan işlemlerin küçük bir değişime etkilerini çarparak bulma yolu.",
        "chain rule",
      ],
    ],
    uses: "Sinir ağında hata ölçüsünden geriye doğru ilerlerken her yolun yerel türevleri çarpılır. Birden çok yoldan gelen etkiler toplanır.",
    sources: [bio("De_LHopital", "L’Hôpital"), calc],
  },
  {
    id: "analiz-integral",
    title: "İntegral ve küçük alanların toplamı",
    year: 1675,
    when: "1675",
    level: 3,
    history:
      "Leibniz, 1675’te toplam fikrini uzun bir S’ye benzeyen ∫ işaretiyle yazıyordu. Yüzyıllar önce Arşimet parçaları toplayarak alanlar hesaplamıştı.",
    ask: "Bir depoya su akıyor. İlk anda akış sıfır, bir dakika sonra dakikada bir litre, iki dakika sonra dakikada iki litre. Doğrusal artarsa toplam kaç litre dolar?",
    idea: "Kısa bir zaman parçasında eklenen su yaklaşık olarak akış hızı çarpı süredir. Bu küçük katkıları topla. En geniş parçayı bile sıfıra yaklaştırırken toplamların ortak limitine belirli integral denir.",
    worked: [
      "Yatayda zamanı, düşeyde akış hızını göster. Çizginin altı bir dik üçgen.",
      "Üçgenin aynısını ters çevirip yanına koyarsan 2 × 2 boyunda bir kare çıkar.",
      "Bir üçgen bu karenin yarısıdır. 4 ÷ 2 = 2 litre.",
    ],
    lab: {
      knob: "Zaman parçaları",
      min: 1,
      max: 20,
      start: 4,
      try: "Her parçanın başındaki hızı kullan. Boşta kalan küçük üçgenlere ne oluyor?",
      run: (n) => ({
        result: "Alt toplam " + fmt(2 - 2 / n) + " litre",
        why:
          "Akış arttığından soldaki değer eksik sayar. Henüz sayılmayan bölüm " +
          fmt(2 / n) +
          " litre.",
        art:
          path("M60 168H420V24Z", ink, 2, pale) +
          dots(n, (i) =>
            box(
              60 + (360 * i) / n,
              168 - (144 * i) / n,
              360 / n,
              (144 * i) / n,
              teal,
              0,
            ),
          ) +
          line(60, 168, 420, 24, red) +
          label(135, 45, "Akış hızı") +
          label(240, 191, "Zaman"),
      }),
    },
    explore: [
      [
        1,
        "İki dakikanın tamamında ilk andaki akışı kullandık. Başta akış sıfır olduğundan hesap 0 litre çıktı. Üçgenin tamamı boş kaldı.",
      ],
      [
        2,
        "İkinci dakika başında akış dakikada 1 litre. Hızı sabit sayınca bir dakikada 1 litre buluruz. Yeşil dikdörtgen bu tahmini gösterir.",
      ],
      [
        10,
        "Şimdi her dilim 0,2 dakika. Başlangıç hızı kısa dilimi daha iyi temsil ediyor. Yeşil alan 1,8 litre, eksik pay yalnız 0,2 litre.",
      ],
    ],
    terms: [
      [
        "Akış hızı",
        "Birim zamanda geçen su miktarı. Burada dakikada kaç litre aktığı.",
        "flow rate",
      ],
      [
        "Alt toplam",
        "Her aralıkta en düşük hızı kullanarak hesapladığımız miktar.",
        "lower sum",
      ],
      [
        "∫",
        "İntegral işareti. Aralıkları incelttikçe toplamın yaklaştığı miktarı anlatır.",
        "integral sign",
      ],
    ],
    uses: "Bir aygıtın saniyelik güç ölçümlerini zamanla çarpıp toplamak harcanan enerjiyi yaklaşık verir.",
    sources: [origin, calc],
    link: 418,
  },
  {
    id: "analiz-temel",
    title: "Kalkülüsün temel teoremi",
    year: 1670,
    when: "1670",
    level: 3,
    history:
      "Barrow’un 1670’te basılan geometri dersleri teğet ve alan arasındaki bağı geliştirdi. Newton bu ilişkiyi daha açık bir hesap yöntemine dönüştürdü.",
    ask: "Akışı t anında 2t litre/dakika olan bir musluk 1. dakikanın sonundan 3. dakikanın sonuna kadar kaç litre verir?",
    idea: "Birikmiş suyun o anda ne hızla arttığına bak. Bu hız, yani birikimin zamana göre türevi, musluğun akış hızıdır. Akış sürekli olduğunda belirli integral bize iki an arasında eklenen suyu verir. Bu miktarı son birikimden ilkini çıkararak da bulabiliriz.",
    worked: [
      "Başta depo boş olsun. Yatayda geçen dakikayı, düşeyde akış hızını göster. Akış çizgisinin altında kalan üçgenin alanı biriken sudur.",
      "Taban t, yükseklik 2t. Alan t × 2t ÷ 2 = t² litre. Zamanı h kadar artırınca artış (t + h)² − t² = 2th + h² olur.",
      "Artışı h süresine böl. 2t + h bulursun. h sıfıra yaklaşınca 2t kalır. Bu, başladığımız akış hızıdır.",
      "3. dakikadaki değer 9, 1. dakikadaki değer 1. Fark 8 litre.",
      "Başlangıçta fazladan 5 litre olsaydı 14 − 6 yine 8 ederdi. İki miktara da aynı sayıyı eklemek farkı etkilemez.",
    ],
    lab: {
      knob: "Bitiş dakikası",
      min: 1,
      max: 6,
      start: 3,
      try: "Bitişi 1’den başlayarak ilerlet. Her ek dakika aynı miktarı mı getiriyor?",
      run: (n) => ({
        result: n + "² − 1² = " + (n * n - 1) + " litre",
        why:
          n === 1
            ? "Başlangıç ve bitiş aynı anda."
            : "Son dakika " + (2 * n - 1) + " litre ekledi. Akış hızı arttı.",
        art:
          axes(43, 169) +
          path(
            `M103 169 V145 L${43 + 60 * n} ${169 - 24 * n} V169Z`,
            teal,
            2,
            pale,
          ) +
          line(43, 169, 403, 25, red) +
          dots(7, (i) => label(43 + i * 60, 193, i, ink, 17)) +
          label(117, 51, "Akış 2t"),
      }),
    },
    explore: [
      [
        1,
        "1. dakikada ölçmeye başladık ve hemen durduk. Kırmızı çizgi sıfırın üstünde olsa da hiç zaman geçmedi. Biriken su 0 litre.",
      ],
      [
        2,
        "Başta boş depoda 2. dakika sonunda 4 litre var. İlk dakikanın 1 litresini çıkar. Boyalı bölüm kalan 3 litreyi gösterir.",
      ],
      [
        3,
        "Bu kez 9 − 1 = 8 litre birikti. Eklenen son dakika 8 − 3 = 5 litre getirdi. Akış hızlandıkça aynı sürede daha çok su geliyor.",
      ],
    ],
    terms: [
      ["t", "Musluk açılalı geçen dakika sayısı.", "elapsed time"],
      [
        "2t",
        "O andaki akış hızı. Geçen dakika sayısının iki katı kadar litre/dakika.",
        "twice the elapsed time",
      ],
      [
        "t²",
        "Başta boş olan depodaki su miktarı. t ile t’yi çarparak bulunur.",
        "t squared",
      ],
      ["Birikim", "Musluktan o ana kadar gelen suyun toplamı.", "accumulation"],
    ],
    uses: "Akış simülasyonunun sayısal toplamını, tam çözümü bildiğin bir örnekte bu farkla karşılaştır.",
    sources: [bio("Barrow"), origin, calc],
    link: 418,
  },
  {
    id: "analiz-taylor",
    title: "Taylor serisi ve yaklaşım hatası",
    year: 1715,
    when: "1715",
    level: 3,
    history:
      "Kerala’da Madhava ve izleyicileri bazı özel fonksiyonları açılımlarla hesapladı. Brook Taylor’ın 1715 kitabında türevlerle genel bir açılım kuran teoremin biçimleri yer aldı.",
    ask: "Bir hesap makinesi, dalgalı bir eğriyi birkaç çarpma ve toplamayla nasıl taklit edebilir?",
    idea: "Değişkenin tam sayı kuvvetlerini 0’dan başlayarak katsayılarla çarpıp sonlu sayıda toplarsan bir polinom elde edersin. Taylor polinomu bir noktada fonksiyonun değerini ve belirli sayıda türevini tutturur. Sonsuz açılıma Taylor serisi denir. İlk örneğimiz sinüs. Açıyı radyanla, yani yay uzunluğunu yarıçapa bölerek ölçüyoruz. Yarım tur π radyan.",
    worked: [
      "Sıfırda sinüs 0, türevi 1. İlk tahmin x.",
      "İkinci türev sıfırda 0, üçüncü −1. Üçüncü dereceden düzeltme için x³ değerini 3 × 2 × 1 = 6’ya bölüp çıkar.",
      "x = 1 için 1 − 1/6 yaklaşık 0,8333. Sinüsün değeri yaklaşık 0,8415.",
      "Burada sıradaki terim 1/120. İşaretler değişip terimler küçüldüğünden hata 1/120’yi geçmez.",
    ],
    lab: {
      knob: "Terim sayısı",
      min: 1,
      max: 5,
      start: 2,
      try: "Mavi tahmini kırmızı sinüsle karşılaştır. Sıfırdan uzakta aynı doğruluk var mı?",
      run: (n) => {
        function approx(x: number) {
          let s = x,
            p = x;
          for (let j = 1; j < n; j++) {
            p *= (-x * x) / (2 * j * (2 * j + 1));
            s += p;
          }
          return s;
        }
        return {
          result:
            "x = 2 için hata ≈ " + fmt(Math.abs(approx(2) - Math.sin(2)), 6),
          why: "Bu örnekte daha fazla terim, 2 radyandaki hatayı azaltıyor. Her sonsuz Taylor serisinin kendi fonksiyonunu vermesi garanti değildir.",
          art:
            axes(240, 100) +
            curve(
              (t) => 40 + 400 * t,
              (t) => 100 - 34 * Math.sin(4 * t - 2),
              red,
              6,
            ) +
            curve(
              (t) => 40 + 400 * t,
              (t) => 100 - 34 * approx(4 * t - 2),
              blue,
              2.5,
            ) +
            label(91, 32, "Tahmin", blue) +
            label(362, 177, "Sinüs", red),
        };
      },
    },
    explore: [
      [
        1,
        "Mavi doğru ortada kırmızı eğrinin yönünü tutturuyor. Sağ uçta x = 2. Tahmin 2’ye çıktı ama sinüs yaklaşık 0,91’de kaldı.",
      ],
      [
        2,
        "x³/6 çıkarınca mavi çizgi büküldü. Sağ uçta 2 − 8/6 yaklaşık 0,67 eder. Artık alttayız ama fark küçüldü.",
      ],
      [
        3,
        "Şimdi x⁵/120 ekle. Sağ uçta eklenen 32/120 tahmini yaklaşık 0,93’e taşıdı. Kırmızı ve mavi çizgiler neredeyse örtüşüyor.",
      ],
    ],
    terms: [
      [
        "Radyan",
        "Açı ölçüsü. Çemberde yarıçap uzunluğundaki bir yay, merkezde 1 radyanlık açıya karşılık gelir.",
        "radian",
      ],
      [
        "x³",
        "x sayısını üç kez çarpan olarak yazmak, yani x × x × x.",
        "x cubed",
      ],
      [
        "Taylor polinomu",
        "Bir noktada eğrinin değerini ve seçilen sayıda türevini eşleyen kısa hesap.",
        "Taylor polynomial",
      ],
      [
        "Hata",
        "Tahminle sinüs değeri arasındaki farkın büyüklüğü.",
        "absolute error",
      ],
    ],
    uses: "Sayısal yazılımlarda polinomun derecesi ve uygun girdi aralığı hata sınırıyla birlikte seçilir.",
    sources: [
      bio("Taylor"),
      hist("Indian_mathematics", "Hindistan’da matematik"),
      calc,
    ],
  },
  {
    id: "analiz-denklem",
    title: "Diferansiyel denklem ve başlangıç değeri",
    year: 1768,
    when: "1768",
    level: 3,
    history:
      "Euler, integral hesabı dizisinin ilk cildini yayımladı. 18. yüzyıl matematikçileri bir büyüklüğün değişim yasasından hareketle o büyüklüğü bulma yöntemlerini geliştiriyordu.",
    ask: "Bir deponun her an ne kadar hızlı dolduğunu biliyorsun. İçindeki suyu belirlemek için başka ne öğrenmelisin?",
    idea: "Bir fonksiyonla türevlerini ilişkilendiren eşitliğe diferansiyel denklem denir. t zamanı, y depodaki litreyi, y′ de dakika başına değişimi göstersin. Başlangıç değeri y(0), saati başlattığında içerideki sudur.",
    worked: [
      "y′ = 2t olsun. Türevi 2t olan bir fonksiyon t².",
      "Sabitin türevi sıfır. Her sabit C için y = t² + C aynı denklemi sağlar.",
      "Başta 3 litre varsa 3 = 0² + C. Böylece y = t² + 3 ve y(2) = 7 litre.",
    ],
    lab: {
      knob: "Başlangıç miktarı (L)",
      min: 0,
      max: 7,
      start: 3,
      try: "Başlangıcı değiştir. Grafiğin dikliği aynı anda değişti mi?",
      run: (n) => ({
        result: "2. dakika sonunda " + (4 + n) + " L",
        why:
          "Mavi eğri başlangıçta boş olan depoyu, kırmızı eğri " +
          n +
          " litreyle başlayan depoyu gösteriyor. Aralarındaki fark sabit.",
        art:
          axes(55, 174) +
          curve(
            (t) => 55 + 354 * t,
            (t) => 174 - 9 * square(3 * t),
            blue,
            6,
          ) +
          curve(
            (t) => 55 + 354 * t,
            (t) => 174 - 9 * (square(3 * t) + n),
            red,
          ) +
          circle(291, 174 - 9 * (n + 4), 5, red) +
          label(145, 40, "y = t² + " + n),
      }),
    },
    explore: [
      [
        0,
        "İki depo da boş başladı. Aynı hızla doldukları için mavi ve kırmızı eğriler çakışıyor. İki dakika sonunda ikisinde de 4 litre var.",
      ],
      [
        3,
        "Kırmızı eğri 3 litreden başlıyor. İki dakikada yine 4 litre eklendi. Kırmızı nokta bu kez 3 + 4 = 7 litreyi gösteriyor.",
      ],
      [
        7,
        "Başta 7 litre koyunca kırmızı eğri mavinin hep 7 litre üstünde. Aynı akış iki dakika sonra 4 ve 11 litre gibi farklı sonuçlar verir.",
      ],
    ],
    terms: [
      ["y", "Depoda o anda bulunan su miktarı.", "water volume"],
      [
        "y′",
        "“y türev” diye okunur. Su miktarının o andaki değişim hızı.",
        "first derivative of y",
      ],
      [
        "y(0)",
        "Zaman sayacı sıfırı gösterirken depodaki litre miktarı.",
        "initial value",
      ],
      [
        "C",
        "Zaman geçse de aynı kalan sayı. Bu örnekte başlangıçtaki su miktarı.",
        "constant of integration",
      ],
    ],
    uses: "Aynı hareket kurallarına sahip iki simülasyon farklı başlangıç konumları verilirse farklı yollar çizer.",
    sources: [
      [
        "Euler Arşivi · 1768",
        "https://scholarlycommons.pacific.edu/euler-works/342/",
      ],
      bio("Euler"),
      ode,
    ],
  },
  {
    id: "analiz-euler",
    title: "Sayısal çözüm ve Euler adımı",
    year: 1769,
    when: "1769",
    level: 3,
    history:
      "Euler’in integral hesabı dizisinin ikinci cildi 1769’da yayımlandı. Onun adıyla bilinen adımlı yaklaşımı bugün bilgisayarda küçük zaman aralıklarıyla uygulayabiliyoruz.",
    ask: "Hızı sürekli artan bir cismin konumunu, her ölçümde anlık hızı kısa bir süre sabit varsayarak izleyebilir misin?",
    idea: "Euler yönteminde bir adımın süresi h olsun. Yeni değer, eski değere o anki değişim hızının h katını ekleyerek kestirilir. Adım boyunca hız değişirse tam sonuçtan sapabiliriz.",
    worked: [
      "Başlangıçta y = 0, hız y′ = 2t. Bir saniyelik yolu iki yarım adımda alalım.",
      "İlk adımda hız 0. Yarım saniye sonra tahmin hâlâ 0.",
      "İkinci adımda hız 2 × 0,5 = 1. Yeni tahmin 0 + 1 × 0,5 = 0,5.",
      "Tam sonuç y = t² ile 1 eder. İki adım sonunda tahmin 0,5 eksik.",
    ],
    lab: {
      knob: "Bir saniyedeki adım sayısı",
      min: 1,
      max: 16,
      start: 2,
      try: "Adım sayısını iki katına çıkar. Son noktadaki hatayı karşılaştır.",
      run: (n) => {
        let y = 0,
          poly = "M48 173";
        for (let i = 0; i < n; i++) {
          y += (2 * i) / n / n;
          poly += "L" + (48 + (368 * (i + 1)) / n) + " " + (173 - 146 * y);
        }
        return {
          result: "Tahmin " + fmt(y, 5) + "  ·  Hata " + fmt(1 - y, 5),
          why: "Kırmızı doğru parçaları hızları her adımın başında aldı. Gerçek mavi eğri bu arada daha çok yükseldi.",
          art:
            axes(48, 173) +
            curve(
              (t) => 48 + 368 * t,
              (t) => 173 - 146 * t * t,
              blue,
              4,
            ) +
            path(poly, red, 4) +
            circle(416, 173 - 146 * y, 6, red) +
            label(121, 53, "h = 1/" + n),
        };
      },
    },
    explore: [
      [
        1,
        "İlk hız sıfır. Bütün saniyeyi bu hızla hesaplarsan kırmızı çizgi yerinden yükselmez. Mavi eğri ise 1’e ulaştı.",
      ],
      [
        2,
        "Yarım saniye sonra hızı yeniden ölçünce 1 bulduk. Kalan yarım saniyede kırmızı çizgi 1 × 0,5 = 0,5 kadar yükseliyor.",
      ],
      [
        4,
        "Şimdi hızı dört kez ölçüyoruz. Kırmızı nokta 0,75’e çıktı. Hızı daha sık yenileyince hata 0,5’ten 0,25’e düştü.",
      ],
    ],
    terms: [
      ["h", "Tek bir adımın saniye cinsinden süresi.", "time step"],
      [
        "y′ = 2t",
        "Hız, geçen saniye sayısının iki katı.",
        "y prime equals twice t",
      ],
      [
        "Euler adımı",
        "Şimdiki hızı adım süresiyle çarpıp konuma eklemek.",
        "Euler step",
      ],
      [
        "Hata",
        "Gerçek konumla yaklaşık konum arasındaki uzaklık.",
        "absolute error",
      ],
    ],
    uses: "Oyunlarda büyük zaman adımı hareketi bozabilir. Bu örnekte daha küçük adım yararlı. Her denklem için aynı kararlılık garantisi yoktur.",
    sources: [
      [
        "Euler Arşivi · 1769",
        "https://scholarlycommons.pacific.edu/euler-works/366/",
      ],
      ode,
    ],
  },
  {
    id: "analiz-kismi",
    title: "Kısmi türev ve gradyan",
    year: 1747,
    when: "1747",
    level: 3,
    history:
      "D’Alembert, titreşen tel üzerine 1747 tarihli çalışmasında konum ve zamanı birlikte ele alan dalga denklemini kullandı. Birden çok girdinin etkisini ayrı ölçmek bu tür modellerin temelidir.",
    ask: "Bir çukurda duran robot yalnız sağa kıpırdarsa yükseklik nasıl değişir? Yalnız yukarı giderse ne olur?",
    idea: "Yüksekliğe iki koordinat etki etsin. Bir girdiyi değiştirirken diğerini sabit tutarak bulduğun türev, kısmi türevdir. x ve y yönlerindeki bu iki türevin sıralı çifti gradyandır. Sıfırdan farklıysa en hızlı yerel yükseliş yönünü gösterir.",
    worked: [
      "Yükseklik x² + y² olsun. Aynı yükseklikteki noktalar bir çember çizer.",
      "y’yi sabit tutarsan x yönünde türev 2x olur. x’i sabit tutarsan y yönünde 2y.",
      "(2, 1) noktasındaki gradyan (4, 2). En hızlı yerel iniş için ters yöne, yani (−4, −2) doğrultusuna dön.",
    ],
    lab: {
      knob: "Yatay konum x",
      min: -3,
      max: 3,
      start: 2,
      try: "y sabit 1. Çemberlerin merkezine göre okun yönünü kontrol et.",
      run: (n) => ({
        result: "Gradyan (" + 2 * n + ", 2)",
        why:
          "Mavi çemberin her yeri aynı yükseklikte. Ok bu çembere dik ve dışarı doğru. Yatay bileşen " +
          (n < 0 ? "sola bakıyor." : n > 0 ? "sağa bakıyor." : "sıfır."),
        art:
          dots(5, (i) => circle(240, 107, (i + 1) * 17, "none", muted, 1.5)) +
          axes(240, 107) +
          circle(240, 107, 17 * Math.hypot(n, 1), "none", blue, 2) +
          circle(240 + 17 * n, 90, 6, blue) +
          tip(240 + 17 * n, 90, 240 + 37 * n, 70) +
          label(396, 170, "y = 1", blue),
      }),
    },
    explore: [
      [
        0,
        "Mavi nokta merkezin tam üstünde. Yatay eğim 0, yukarı doğru eğim 2. Bu yüzden kırmızı ok doğrudan yukarı bakıyor.",
      ],
      [
        2,
        "Sağa iki birim geçtik. Yatay eğim 2 × 2 = 4 oldu. Yukarı eğim hâlâ 2. Kırmızı okun sağa uzanan kısmı yukarı uzananın iki katı.",
      ],
      [
        -2,
        "Merkezin öbür yanında yatay eğim −4. Ok sola döndü. y hâlâ 1 olduğu için yukarı eğim 2 olarak kaldı.",
      ],
    ],
    terms: [
      [
        "x ve y",
        "Haritada merkezden sağa ve yukarı ne kadar gittiğin. Eksi işareti ters yönü gösterir.",
        "x and y coordinates",
      ],
      [
        "Kısmi türev",
        "Yalnız x ya da yalnız y değişirken yüksekliğin değişme hızı.",
        "partial derivative",
      ],
      [
        "Gradyan",
        "İki eğimden kurulan ok. Burada en hızlı yükseliş yönünü gösterir.",
        "gradient",
      ],
    ],
    uses: "Yapay zekâ eğitiminde kaybı azaltmak için ayarlanabilir sayıları genellikle gradyanın tersi yönünde küçük adımlarla değiştiririz.",
    sources: [bio("DAlembert", "D’Alembert"), multi],
    link: 467,
  },
  {
    id: "analiz-alan",
    title: "Vektör alanı ve Green teoremi",
    year: 1828,
    when: "1828",
    level: 3,
    history:
      "George Green, elektrik ve manyetizma üzerine 1828 denemesinde bir bölgenin içiyle sınırındaki integraller arasında bağ kurdu. Burada teoremin düzlemdeki dolaşım biçimini kullanıyoruz.",
    ask: "Dönen bir sıvı içinde kare yol boyunca ilerlersen akıntı seni toplam ne kadar destekler?",
    idea: "Her konuma yön ve büyüklük taşıyan bir ok atayan kurala vektör alanı denir. Okun yol doğrultusundaki katkılarını toplamak dolaşımı verir. Green teoremi, düzgün bir alanda basit bir kapalı yolu saat yönünün tersine izlerken dolaşımı içerideki yerel dönme yoğunluğunun integraline eşitler.",
    worked: [
      "Okun sağa bileşeni P = −y, yukarı bileşeni Q = x olsun. Birim karenin alt sol köşesi (0, 0).",
      "Altta P sıfır. Sağda Q = 1 ve yukarı bir birim gittik. Üstte P = −1 iken sola giderek bir katkı daha aldık. Solda Q sıfır.",
      "Dolaşım 0 + 1 + 1 + 0 = 2.",
      "Q’nun x’e göre türevi 1, P’nin y’ye göre türevi −1. Farkları 2. Alan 1 olduğundan içeriden de 2 elde ettik.",
    ],
    lab: {
      knob: "Karenin kenarı",
      min: 1,
      max: 5,
      start: 3,
      try: "Kenar iki katına çıkınca dolaşım kaç kat değişiyor?",
      run: (n) => {
        const s = 28 * n;
        return {
          result: "Dolaşım = 2 × " + n + "² = " + 2 * n * n,
          why:
            "Dönme yoğunluğu her yerde 2. İçerideki alan " +
            n * n +
            " birim kare.",
          art:
            box(50, 171 - s, s, s, pale, 0, ink) +
            dots(25, (i) => {
              const x = (i % 5) + 0.5,
                y = Math.floor(i / 5) + 0.5,
                X = 50 + 28 * x,
                Y = 171 - 28 * y;
              return tip(X, Y, X - 4.5 * y, Y - 4.5 * x, teal);
            }) +
            label(337, 85, "P = −y") +
            label(337, 123, "Q = x"),
        };
      },
    },
    explore: [
      [
        1,
        "Sol alttaki küçük kare tek birimlik alan kaplıyor. Yeşil oklar akışı gösteriyor. Sağ ve üst kenar birer katkı verince dolaşım 2.",
      ],
      [
        2,
        "Kenar 2 olunca boyalı bölüm 4 küçük kareyi kapsıyor. Her biri 2 birim katkı verdiği için toplam dolaşım 8.",
      ],
      [
        4,
        "Kenarı yine ikiye katladık. Şimdi içeride 4 sıra ve her sırada 4 ok var. Alan dört katına çıktığı için dolaşım da 8’den 32’ye çıktı.",
      ],
    ],
    terms: [
      [
        "P ve Q",
        "Akış okunun sağa ve yukarı bileşenleri. Eksi işareti ters yönü anlatır.",
        "vector components",
      ],
      [
        "Dolaşım",
        "Kareyi gezerken akışın sana yol boyunca verdiği net destek. Karşı akış toplamdan düşer.",
        "circulation",
      ],
      [
        "Dönme yoğunluğu",
        "Çok küçük bir karenin dolaşımını alanına bölünce yaklaşılan değer.",
        "scalar curl",
      ],
    ],
    uses: "Bir akış simülasyonunda sınırdan ve içeriden hesaplanan sonuçları karşılaştırmak işaret hatalarını gösterebilir.",
    sources: [bio("Green"), multi],
  },
  {
    id: "analiz-fourier",
    title: "Fourier serisi ve frekans",
    year: 1822,
    when: "1822",
    level: 3,
    history:
      "Fourier, 1807’de ısı iletimi üzerine sunduğu çalışmanın ardından 1822’de Isının Analitik Kuramı’nı yayımladı. Sıcaklık dağılımını sinüs ve kosinüslerin toplamlarıyla inceledi.",
    ask: "Sadece yumuşak dalgaları toplayarak köşeli bir sinyali taklit edebilir misin?",
    idea: "Frekans, birim zamanda kaç çevrim tamamlandığını söyler. Genlik, dalganın merkezden en uzak değerinin merkeze uzaklığıdır. Bir çevrimi 2π radyan say. Fourier serisi, tekrar eden uygun bir sinyali ana frekansın tam katlarındaki dalgalara ayırır. Her dalganın katsayısı onun katkısını belirler.",
    worked: [
      "Sinüsün kısa yazımı sin. Yarım turda bir +1 ile −1 arasında geçiş yapan kare dalga için ilk terim (4/π) sin(x).",
      "İkincisi (4/π) sin(3x)/3. Aynı sürede üç tur atıyor, genliği ilkinin üçte biri.",
      "x = π/2 iken sin(x) = 1 ve sin(3x) = −1. İlk iki terimin toplamı 8/(3π), yaklaşık 0,849.",
      "Sıçramanın tam üstünde sinüs terimleri sıfır verir. Bu değer iki yanın ortalamasıdır.",
    ],
    lab: {
      knob: "Toplanan dalga sayısı",
      min: 1,
      max: 10,
      start: 2,
      try: "Terim ekle. Yatay bölümleri ve sıçrama yanındaki taşmayı ayrı ayrı izle.",
      run: (n) => ({
        result: "En yüksek frekans ana frekansın " + (2 * n - 1) + " katı",
        why: "Mavi toplam, kırmızı hedefe düz kısımlarda yaklaşır. Sıçrama yakınındaki taşma daralsa bile tamamen sönmez. Buna Gibbs olayı denir.",
        art:
          line(24, 100, 456, 100, muted, 2) +
          path("M24 40H240V160H456", red, 3) +
          curve(
            (t) => 24 + 432 * t,
            (t) => {
              let s = 0;
              for (let j = 1; j < 2 * n; j += 2)
                s += Math.sin(2 * pi * t * j) / j;
              return 100 - (240 * s) / pi;
            },
            blue,
            3,
            384,
          ),
      }),
    },
    explore: [
      [
        1,
        "Mavi dalga bir kez yükselip alçalıyor. Kırmızı hedefin yatay kaldığı yerde mavi çizgi yuvarlak bir tepe yapıyor.",
      ],
      [
        2,
        "Aynı sürede üç tur atan bir dalga ekledik. Soldaki tepenin ortasında yeni dalga aşağı çektiği için bir çukur ve iki küçük tepe oluştu.",
      ],
      [
        8,
        "Sekizinci dalga aynı sürede 15 tur atıyor. Mavi çizgi ortada daha dik indi. Sıçramanın iki yanında kırmızı sınırı hâlâ aşıyor.",
      ],
    ],
    terms: [
      [
        "Çevrim",
        "Dalganın aynı hareketi tekrarlamadan önce tamamladığı bir tur.",
        "cycle",
      ],
      ["Frekans", "Aynı süreye kaç tur sığdığı.", "frequency"],
      [
        "Genlik",
        "Dalganın orta çizgiden en fazla ne kadar uzaklaştığı.",
        "amplitude",
      ],
      [
        "Gibbs olayı",
        "Keskin sıçramaların yakınındaki taşmanın çok sayıda dalga toplasak bile sürmesi.",
        "Gibbs phenomenon",
      ],
    ],
    uses: "Ses yazılımı örneklenmiş bir kaydı frekans bileşenlerine ayırabilir. Sonlu veri için ayrık Fourier dönüşümü kullanılır.",
    sources: [
      bio("Fourier"),
      mit(
        "18-085-computational-science-and-engineering-i-fall-2008",
        "Hesaplamalı bilim",
      ),
    ],
    link: 426,
  },
  {
    id: "analiz-gercel",
    title: "Gerçel analiz ve Cauchy dizileri",
    year: 1872,
    when: "1872",
    level: 4,
    history:
      "Cantor 1872’de irrasyonel sayıları rasyonel sayı dizileri aracılığıyla ele aldı. Bu yaklaşım, sayı doğrusunda eksik kalan noktaları sistematik biçimde doldurmanın yollarından biridir.",
    ask: "Dizinin ulaşacağı değeri bilmeden terimlerin birbirine yeterince yaklaştığını kanıtlayabilir misin?",
    idea: "Her pozitif hata sınırı için, bir yerden sonraki herhangi iki terimin uzaklığı bu sınırdan küçükse dizi Cauchy dizisidir. Her Cauchy dizisinin aynı uzayda bir limiti varsa o uzaya tam denir. Gerçel sayılar tamdır. İki tam sayının oranı olarak yazılan rasyonel sayılar, kendi başlarına tam bir uzay oluşturmaz.",
    worked: [
      "√2’nin ondalık yazımını n basamakta kes. Örneğin 1,4 sonra 1,41 sonra 1,414. Her biri bir kesirdir.",
      "n basamaktan sonra gelen bütün kesmeler, ilk n basamağı ortak olduğu için birbirinden 1/10ⁿ’den daha az ayrılır.",
      "İstediğin hata sınırının altına inene dek n’yi artırabilirsin. Dizi Cauchy’dir.",
      "Limit √2, kesir olarak yazılamaz. Sadece kesirlerin dünyasında limit için yer yoktur.",
    ],
    lab: {
      knob: "Korunan basamak",
      min: 1,
      max: 6,
      start: 2,
      try: "Her turda aralığı büyüteç altında yeniden gör. Genişliğin kaçta biri kaldı?",
      run: (n) => {
        const k = 10 ** n,
          a = Math.floor(k * Math.SQRT2),
          x = 42 + 396 * (k * Math.SQRT2 - a);
        return {
          result:
            "Aralık genişliği 10⁻" + ["", "¹", "²", "³", "⁴", "⁵", "⁶"][n],
          why: "Her yeni basamakta önceki aralığın onda birini büyütüyoruz. Kırmızı işaret √2’yi gösteriyor.",
          art:
            dots(10, (i) =>
              box(
                42 + i * 39.6,
                78,
                39,
                40,
                i === Math.floor((x - 42) / 39.6) ? gold : pale,
                1,
              ),
            ) +
            line(x, 64, x, 124, red) +
            circle(x, 78, 5, red) +
            label(240, 44, "√2 için büyütülmüş aralık") +
            label(42, 157, fmt(a / k, n), ink, 20, "start") +
            label(438, 157, fmt((a + 1) / k, n), ink, 20, "end"),
        };
      },
    },
    explore: [
      [
        1,
        "Kırmızı işaret 1,4 ile 1,5 arasında. İlk basamağı tutmak, bundan sonraki bütün kesilmiş değerleri 0,1 genişliğe sığdırıyor.",
      ],
      [
        2,
        "Önceki sarı kutuyu büyüttük. Uçları 1,41 ve 1,42. Ortak bir basamak daha gelince olası fark onda bire indi.",
      ],
      [
        3,
        "Şimdi solda 1,414 ve sağda 1,415 var. Sonraki her kesme bu aralıkta kalır. Hangi ikisini seçsen fark 0,001’den küçüktür.",
      ],
    ],
    terms: [
      [
        "Kesme",
        "Sayıyı belli bir basamaktan sonra yuvarlamadan kesip yazmak.",
        "truncation",
      ],
      [
        "10⁻³",
        "1’i peş peşe üç kez 10’a bölünce kalan binde bir.",
        "ten to the power of minus three",
      ],
      [
        "Cauchy dizisi",
        "Sınırı ne kadar küçük seçsek de bir yerden sonra her iki terimi bu sınırdan daha yakın olan dizi.",
        "Cauchy sequence",
      ],
      [
        "Tamlık",
        "Böyle dizilerin yaklaştığı değerlerin de çalıştığımız sayı kümesinde bulunması.",
        "completeness",
      ],
    ],
    uses: "Bir sayısal çözücüde yalnız son iki tahminin yakın olması tüm kuyruğun yakın olduğunu kanıtlamaz.",
    sources: [bio("Cantor"), real],
    link: 425,
  },
  {
    id: "analiz-karmasik",
    title: "Karmaşık analiz ve yön bağımsız türev",
    year: 1851,
    when: "1851",
    level: 4,
    history:
      "Riemann’ın 1851 doktora tezi karmaşık değişkenli fonksiyonları geometrik olarak ele aldı. Bir karmaşık sayıyı düzlemde bir noktayla eşleştirmek bu kuramın temel araçlarındandır.",
    ask: "Bir dönüşümün yatayda ve düşeyde farklı değişim oranları varsa tek bir karmaşık türevden söz edebilir miyiz?",
    idea: "i² = −1 olsun. z = x + iy sayısında x yatay, y düşey konumu belirler. Sıfırdaki karmaşık türev, sıfır olmayan h adımı her yönden küçülürken [f(h) − f(0)]/h ifadesinin ortak limitidir. Eşlenik alma, y’nin işaretini tersine çevirir.",
    worked: [
      "f(x + iy) = x − iy dönüşümünü al. f(0) = 0.",
      "Gerçel h için f(h)/h = h/h = 1.",
      "Düşey h = it için t gerçel ve sıfırdan farklıysa f(it)/(it) = −it/(it) = −1.",
      "Yönler farklı limit verdi. Bu yansımanın sıfırda karmaşık türevi yok.",
    ],
    lab: {
      knob: "Adım açısı (°)",
      min: 0,
      max: 90,
      start: 45,
      try: "Mavi adımı 0°’den 90°’ye çevir. Kırmızı eşlenik hangi yöne dönüyor?",
      run: (n) => {
        const t = (n * pi) / 180,
          x = 70 * Math.cos(t),
          y = 70 * Math.sin(t);
        return {
          result: "Bölümün açısı " + -2 * n + "°",
          why: "Eşlenik açıyı ters çevirir. Karmaşık bölmede girdi açısını bir kez daha çıkarırız. 45° girişte bölüm −i olur.",
          art:
            line(36, 100, 207, 100, muted, 2) +
            line(116, 17, 116, 183, muted, 2) +
            tip(116, 100, 116 + x, 100 - y, blue) +
            tip(116, 100, 116 + x, 100 + y, red) +
            label(335, 83, "Adım " + n + "°", blue) +
            label(335, 124, "Eşlenik " + -n + "°", red),
        };
      },
    },
    explore: [
      [
        0,
        "Yatay bir adımı yatay çizgiye göre yansıtınca ok yerinde kalır. Mavi ve kırmızı oklar çakışır. Aynı sayıyı kendisine bölünce 1 çıkar.",
      ],
      [
        45,
        "Mavi adım 45° yukarı, kırmızı yansıma 45° aşağı bakıyor. Açılar arasındaki fark −45° − 45° = −90°. Bölüm aşağı yönlü −i oldu.",
      ],
      [
        90,
        "Düşey adım tersine döndü. Bölüm −1. Okları kısaltmak yönü değiştirmez. Yatayda 1, düşeyde −1 çıktığı için ortak türev yok.",
      ],
    ],
    terms: [
      [
        "i",
        "Karesi −1 olan ve düzlemde bir birim yukarıyı gösteren sayı.",
        "imaginary unit",
      ],
      [
        "Eşlenik",
        "Noktayı yatay eksene göre yansıtınca elde edilen karmaşık sayı.",
        "complex conjugate",
      ],
      [
        "h",
        "Başlangıçtan atılan adımı anlatan karmaşık sayı.",
        "complex increment",
      ],
      [
        "Bölüm",
        "Burada yansıtılmış adımı ilk adıma bölünce çıkan sayı.",
        "quotient",
      ],
    ],
    uses: "Karmaşık sinyallerde eşlenik alma doğal bir işlemdir. Türev isteyen bir algoritmada bu işleme iki gerçek değişkenle de yaklaşabilirsin.",
    sources: [
      bio("Riemann"),
      mit(
        "18-04-complex-variables-with-applications-spring-2018",
        "Karmaşık değişkenler",
      ),
    ],
    link: 412,
  },
  {
    id: "analiz-olcu",
    title: "Ölçü kuramı ve Lebesgue integrali",
    year: 1902,
    when: "1902",
    level: 4,
    history:
      "Lebesgue 1902 tezinde uzunluk, alan ve integrali ortak bir ölçü yaklaşımında ele aldı. Böylece sık sık değer değiştiren daha fazla fonksiyonu integrallemek mümkün oldu.",
    ask: "0 ile 1 arasında her aralıkta bir kesir var. Bütün bu kesirlerin toplam uzunluğu nasıl sıfır olabilir?",
    idea: "Ölçü, bir kümenin büyüklüğünü tutarlı biçimde tanımlar. Aralıkta bildiğimiz uzunluğu kullanırız. Tek noktanın uzunluğu sıfırdır. Bir kümenin elemanlarını bir listeye dizebiliyorsak ona sayılabilir deriz. Ayrık kümelerin sayılabilir birleşiminin ölçüsü, ölçülerin toplamıdır.",
    worked: [
      "Kesirleri payda büyüklüğüne göre, aynı payda içinde pay sırasıyla yaz. Tekrarları sil. Böylece 0 ile 1 arasındaki her rasyonel sayı listeye girer.",
      "Her birinin ölçüsü sıfır. Ayrı noktaların sayılabilir toplamı da sıfır.",
      "Rasyonellerde 1, diğer noktalarda 0 değerini veren fonksiyonun Lebesgue integrali, 1 olduğu kümenin ölçüsüdür. Sonuç 0.",
      "Bu fonksiyonun her alt aralıkta en küçük değeri 0, en büyüğü 1. Bu yüzden klasik alt ve üst alan toplamları birleşmez.",
    ],
    lab: {
      knob: "Payda üst sınırı",
      min: 1,
      max: 10,
      start: 4,
      try: "Daha fazla kesri işaretle. Noktaların ekranda görünmek için kalın çizildiğini unutma.",
      run: (n) => {
        const a = new Set<number>();
        for (let d = 1; d <= n; d++) for (let p = 0; p <= d; p++) a.add(p / d);
        return {
          result: a.size + " ayrı nokta · Uzunluk 0",
          why: "Şu anda sonlu sayıda kesir işaretledik. Sonsuz listeye geçişi sağlayan ilke sayılabilir toplamsallıktır.",
          art:
            line(36, 100, 444, 100, muted, 2) +
            [...a].map((v) => circle(36 + 408 * v, 100, 4, teal)).join("") +
            label(36, 144, 0) +
            label(444, 144, 1) +
            label(240, 51, "Kesirlerin yerleri"),
        };
      },
    },
    explore: [
      [
        1,
        "Payda 1 olunca yalnız 0/1 ve 1/1 var. İki yeşil işaret çizginin uçlarını gösteriyor. Tek başına bir noktanın boyu yok.",
      ],
      [
        2,
        "Ortaya 1/2 eklendi. 0/2 ve 2/2 eski uçlarla çakışıyor. Üç ayrı noktanın uzunlukları toplamı 0 + 0 + 0 = 0.",
      ],
      [
        4,
        "Şimdi 1/3, 2/3, 1/4 ve 3/4 de görünüyor. 2/4 zaten 1/2 ile aynı yerde. Yedi işaret de boyu sıfır olan noktalar.",
      ],
    ],
    terms: [
      [
        "Payda",
        "Kesrin altındaki sayı. Bütünü kaç eş parçaya böldüğümüzü söyler.",
        "denominator",
      ],
      [
        "Ölçü",
        "Burada işaretlenen kümenin sayı doğrusunda kapladığı uzunluk.",
        "measure",
      ],
      [
        "Sayılabilir",
        "Elemanlarının tümünü sıraya koyup tek tek numaralandırabildiğimiz küme için kullanılır.",
        "countable",
      ],
      [
        "Sayılabilir toplamsallık",
        "Parçaları listeleyebiliyor ve hiçbir noktayı iki kez saymıyorsak ölçülerini toplayabiliriz.",
        "countable additivity",
      ],
    ],
    uses: "Sürekli düzgün dağılımdan teorik seçimde rasyonel sayı gelme olasılığı sıfırdır. Bilgisayardaki sonlu ikili kesirler ise rasyoneldir.",
    sources: [
      bio("Lebesgue"),
      mit("18-125-measure-and-integration-fall-2003", "Ölçü ve integral"),
    ],
  },
  {
    id: "analiz-fonksiyonel",
    title: "Fonksiyonel analiz ve Banach sabit noktası",
    year: 1922,
    when: "1922",
    level: 4,
    history:
      "Stefan Banach, soyut kümeler üzerindeki işlemleri ve integral denklemlerine uygulamalarını 1922’de yayımladı. Bir denklemin çözümünü yineleme ile kurmanın genel bir yolunu verdi.",
    ask: "Bir işlemi art arda uygularsan tek bir cevaba ulaşacağını nasıl garanti edersin?",
    idea: "Bir sayıyı ikiye böl ve 1 ekle. 2’ye uygularsan yine 2 bulursun. Bir T işleminin yerinde bıraktığı böyle bir değere sabit nokta denir. Tam ve boş olmayan bir uzaklık uzayını kendisine gönderen T, her çiftin uzaklığını en fazla sabit bir q oranına indiriyor ve 0 ≤ q < 1 ise tek bir sabit noktası vardır. Her başlangıçtan yineleme oraya gider.",
    worked: [
      "İlk adım uzunluğu d olsun. Sonraki adımlar en çok qd, q²d diye gider.",
      "n adım sonrasındaki toplam yol en çok d × qⁿ/(1 − q). Bu sınır sıfıra iner. Yinelemeler Cauchy dizisidir.",
      "Tamlık bir limit verir. Uzaklıkları küçülten T süreklidir. Limite T uygulamak diziyi bir terim kaydırır, dolayısıyla limit sabittir.",
      "İki farklı sabit nokta olsaydı aralarındaki pozitif mesafe hem değişmez hem de küçülürdü. Bu olanaksızdır.",
    ],
    lab: {
      knob: "Yineleme sayısı",
      min: 1,
      max: 9,
      start: 3,
      try: "0’dan başla. Her adımda T(x) = 1 + x/2 uygula. 2’ye kalan mesafeyi izle.",
      run: (n) => {
        const x = 2 - 2 ** (1 - n);
        return {
          result: "x = " + fmt(x, 8),
          why:
            "T(2) = 2. Şimdi hedefe kalan uzaklık " +
            fmt(2 - x, 8) +
            ". İşlem uzaklıkları yarıya indiriyor.",
          art:
            line(40, 106, 440, 106) +
            line(440, 69, 440, 130, red, 4) +
            dots(n, (i) => circle(40 + 400 * (1 - 2 ** -i), 106, 5, teal)) +
            circle(40 + 200 * x, 106, 8, gold, ink) +
            label(40, 154, 0) +
            label(440, 154, 2) +
            label(240, 43, "Her adımda yarım mesafe"),
        };
      },
    },
    explore: [
      [
        1,
        "0’ı ikiye bölüp 1 ekle. Sarı nokta 1’e, yani başlangıçla kırmızı işaretin tam ortasına geldi.",
      ],
      [
        2,
        "Bu kez 1’in yarısına 1 ekle. Yeni değer 1,5. Kırmızı işarete uzaklık 1’den 0,5’e indi.",
      ],
      [
        4,
        "İki adım daha atınca 1,75 ve 1,875 elde edilir. 2’ye yalnız 0,125 kaldı. 2’nin kendisi ise 1 + 2/2 = 2 ile yerinde kalır.",
      ],
    ],
    terms: [
      [
        "T(x)",
        "x’i alıp ona bir işlem uygulayınca çıkan sayı. Buradaki işlem yarısını alıp 1 eklemek.",
        "T applied to x",
      ],
      ["Yineleme", "Her sonuçla aynı işlemi yeniden yapmak.", "iteration"],
      ["Sabit nokta", "İşlemden değişmeden çıkan değer.", "fixed point"],
      [
        "q",
        "İki değer arasındaki uzaklığın işlemden sonra en fazla kaç kat olacağı. Burada 1/2.",
        "contraction factor",
      ],
    ],
    uses: "Noktalar fonksiyon da olabilir. Örneğin [0, 1] üzerindeki sürekli fonksiyonları en büyük mutlak farkla ölç. T(f) = 1 + f/2 bu tam uzayda da uzaklığı yarıya indirir.",
    sources: [
      ["Banach · Özgün makale", "https://eudml.org/doc/213289"],
      mit(
        "18-102-introduction-to-functional-analysis-spring-2021",
        "Fonksiyonel analiz",
      ),
    ],
  },
];
