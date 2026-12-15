import type { Source, Topic } from "./model";
import {
  box,
  circle,
  line,
  path,
  label,
  dots,
  fmt,
  ink,
  teal,
  red,
  blue,
  gold,
  muted,
  cream,
  pale,
} from "./draw";
const bio = (name: string, slug = name): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + slug + "/",
];
const prob: Source = [
  "MIT 18.05 · Olasılık ve istatistik",
  "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
];
const la: Source = [
  "MIT 18.06 · Lineer cebir",
  "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
];
const mat: Source = [
  "MacTutor · Matrisler ve determinantlar",
  "https://mathshistory.st-andrews.ac.uk/HistTopics/Matrices_and_determinants/",
];
const ml = (name: string, slug: string): Source => [
  "Google · " + name,
  "https://developers.google.com/machine-learning/crash-course/" + slug,
];
const paper = (name: string, id: string): Source => [
  name,
  "https://arxiv.org/abs/" + id,
];
const pct = (p: number) => "%" + fmt(100 * p, 2);
const choose = (n: number, k: number) => {
  let v = 1;
  for (let i = 1; i <= k; i++) v = (v * (n - i + 1)) / i;
  return v;
};
const binom = (n: number, k: number) => choose(n, k) / 2 ** n;
const plot = (
  start: number,
  end: number,
  xy: (v: number) => number[],
  color = teal,
  width = 3,
) =>
  path(
    dots(
      81,
      (i) => (i ? "L" : "M") + xy(start + ((end - start) * i) / 80).join(" "),
    ),
    color,
    width,
  );
const arrow = (x: number, y: number, u: number, v: number, color = teal) => {
  if (x === u && y === v) return circle(x, y, 5, color);
  const a = Math.atan2(v - y, u - x);
  const tip = (b: number) =>
    [u - 12 * Math.cos(a + b), v - 12 * Math.sin(a + b)].join(" ");
  return (
    line(x, y, u, v, color, 4) +
    path("M" + tip(0.52) + "L" + u + " " + v + "L" + tip(-0.52), color, 4)
  );
};
const ruler = (x: number, y: number, len: number, n: number) =>
  line(x, y, x + len, y, ink, 2) +
  dots(n + 1, (i) =>
    line(x + (i * len) / n, y - 4, x + (i * len) / n, y + 5, ink, 2),
  );
const weightBar = (a: number, b: number, left: string, right: string) => {
  const seam = (420 * a) / (a + b);
  return (
    label(30, 32, left, teal, 19, "start") +
    label(450, 32, right, blue, 19, "end") +
    box(30, 56, seam, 58, teal, 0) +
    box(30 + seam, 56, 420 - seam, 58, blue, 0) +
    line(30 + seam, 47, 30 + seam, 123, ink, 3) +
    label(30, 154, pct(a / (a + b)), teal, 21, "start") +
    label(450, 154, pct(b / (a + b)), blue, 21, "end")
  );
};

export const data: Topic[] = [
  {
    id: "sayma-ilkesi",
    title: "Her seçimden sonra kaç yol var?",
    year: 1666,
    when: "1666",
    level: 1,
    history:
      "Leibniz, birleşimler üzerine tezinde harfler, sesler ve renkler gibi basit öğelerin birleşmesinden doğan çeşitliliği araştırdı. Çarpma ile saymayı bugün küçük çizimlerle canlandırabiliriz.",
    ask: "Bir yuvarlak ya da bir kare çiz. İkisini de üç farklı renge boyayabiliyorsan kaç farklı resim yapabilirsin?",
    idea: "Her resimde bir şekil ve bir renk seçiyorsun. Her başlangıcın arkasından aynı sayıda seçim geliyorsa bu sayıları çarpmak bütün yolları sayar.",
    worked: [
      "Yuvarlak şekil için üç renk kullan. Üç resim elde edersin.",
      "Aynı renkleri kareye uygula. Üç resim daha çıktı.",
      "Üç ve üç, altı eder. 2 × 3 = 6 yolu tek tek çizmeden bulduk.",
    ],
    lab: {
      knob: "Renk sayısı",
      min: 1,
      max: 6,
      start: 3,
      try: "Bir renk daha ekle. Her satıra kaç yeni resim geldi?",
      run: (n) => {
        const x = (i: number) => 240 + (i - (n - 1) / 2) * 69;
        return {
          result: "2 × " + n + " = " + 2 * n + " resim",
          why: "Her sütun bir renge ayrıldı. Yeni bir sütunda hem yuvarlak hem kare var.",
          art: dots(n, (i) => {
            const c = [teal, red, gold, blue, "#734695", "#78933c"][i];
            return (
              circle(x(i), 54, 24, c, ink) +
              box(x(i) - 23, 111, 46, 46, c, 2, ink)
            );
          }),
        };
      },
    },
    explore: [
      [
        1,
        "Üstteki yeşil yuvarlağa, sonra altındaki yeşil kareye bak. Tek renk var ama iki farklı resim görüyorsun.",
      ],
      [
        2,
        "İkinci renk gelince yeşillerin yanına bir yuvarlak ve bir kare daha geldi. İki resme iki ekledin.",
      ],
      [
        3,
        "Sarıyı ekleyince üç yuvarlak ve üç kare oldu. Üç rengi iki şekille eşleştirince 2 × 3 = 6 resim çıkıyor.",
      ],
    ],
    terms: [
      [
        "Satır",
        "Yan yana duran resimler. Üst satırda yalnız yuvarlaklar var.",
        "row",
      ],
      [
        "Sütun",
        "Alt alta duran resimler. Burada bir sütunun iki resmi de aynı renkte.",
        "column",
      ],
      [
        "×",
        "Çarpı diye okunur. 2 × 3, her birinde üç resim olan iki sırada toplam kaç resim olduğunu söyler.",
        "multiplication sign",
      ],
    ],
    uses: "Bir ekran simgesinin her dilde hem açık hem koyu görünümünü deneyeceksen, dil sayısının iki katı kadar görüntü kontrol edersin.",
    sources: [bio("Leibniz"), prob],
    link: 417,
  },
  {
    id: "sirali-secim",
    title: "Permütasyon ve faktöriyel",
    year: 1150,
    when: "12. yüzyıl ortası",
    level: 2,
    history:
      "Hindistan’da II. Bhāskara, Līlāvatī kitabında rakamları toplamı verilen kaç farklı sayı yazılabileceğini de araştırdı. Bugünkü kısa yazım daha sonra gelişti.",
    ask: "Ada, Ece ve Can yarışa katıldı. İlk iki sırayı gösteren tabelada kaç farklı sonuç görebilirsin?",
    idea: "Sıranın önem taşıdığı dizilişe permütasyon denir. Birinciyi seçince ikinciye bir kişi eksik kalır. Tüm kişiler dizilirse seçim sayıları bire kadar iner. Örneğin 3! işaretini üç faktöriyel diye okuruz. 3 × 2 × 1 demektir.",
    worked: [
      "Ada kazanırsa ikinci Ece veya Can olabilir. İki olasılık var.",
      "Diğer iki yarışmacının her biri kazanırsa yine ikişer olasılık var.",
      "3 × 2 = 6 sıralama. Üçüncüyü de yazarsak kalan tek kişi yerini alır. 3! = 6.",
    ],
    lab: {
      knob: "Yarışmacı sayısı",
      min: 2,
      max: 6,
      start: 3,
      try: "Dört kişiyle dene. Satır ilk geleni, sütun ikinciyi seçiyor. Çarpıların yerini incele.",
      run: (n) => {
        const key = "ABCDEF";
        const first = 240 - ((n - 1) * 44) / 2;
        return {
          result: n + " × " + (n - 1) + " = " + n * (n - 1) + " sıralama",
          why: "Aynı kişi iki sıraya birden yazılamaz. Her satırda bir kullanılamayan yer var.",
          art: dots(n, (i) =>
            dots(n, (j) => {
              const x = first + 44 * j,
                y = 100 + (i - (n - 1) / 2) * 31;
              return (
                box(x - 20, y - 14, 40, 28, i === j ? pale : teal, 4) +
                label(
                  x,
                  y + 6,
                  i === j ? "×" : key[i] + key[j],
                  i === j ? ink : cream,
                  17,
                )
              );
            }),
          ),
        };
      },
    },
    explore: [
      [
        2,
        "A ile B yarıştı. AB yazan yerde A birinci, B ikinci. BA yazan yerde yer değiştirdiler. İki farklı sıra var.",
      ],
      [
        3,
        "C gelince ilk satırda AB ve AC var. A birinciyse ikinci olmak için yalnız B ile C kaldı. AA yerine çarpı koyduk.",
      ],
      [
        4,
        "Her satırda üç geçerli sıra ve bir çarpı görüyorsun. Dört farklı birinci olabildiği için 4 × 3 = 12 sıra var.",
      ],
    ],
    terms: [
      [
        "Permütasyon",
        "Sırayı gözeten seçim. Aynı iki kişinin yarışı hangi sırada bitirdiğini ayırt ederiz.",
        "permutation",
      ],
      [
        "Faktöriyel",
        "1’den başlayıp verilen sayıya kadar tüm sayıları çarparız. Dört kişi 4! = 1 × 2 × 3 × 4 = 24 sıraya girebilir.",
        "factorial",
      ],
      [
        "!",
        "Sayının ardından gelince faktöriyel diye okunur. Tabloda sadece ilk ikiyi saydığımız için her zaman tüm sıralar görünmez.",
        "factorial sign",
      ],
    ],
    uses: "Bir program her olası iş sırasını deniyorsa beş işte 120, altı işte 720 sıra sınar. Bir iş eklemek işi altı katına çıkardı.",
    sources: [bio("II. Bhāskara", "Bhaskara_II"), prob],
  },
  {
    id: "siradan-bagimsiz-secim",
    title: "Kombinasyon ve sayı üçgeni",
    year: 1261,
    when: "1261",
    level: 2,
    history:
      "Yang Hui, Jia Xian’ın daha önceki çalışmasından öğrendiğini belirttiği sayı üçgenini 1261’de Çin’de anlattı. Aynı üçgenin çeşitli geleneklerde geçmişi var. Bugün onu ekipleri saymak için kullanabiliriz.",
    ask: "Dört arkadaş arasından ikisini seçip bir takım kuracaksın. Ada ile Can ve Can ile Ada ayrı takımlar mı?",
    idea: "Sıra değiştiğinde sonuç değişmiyorsa seçime kombinasyon deriz. C(n,k), n farklı nesneden k tanesini birer kez seçme sayısıdır. Son kişiyi alan ekipler ile almayanları ayrı sayıp toplamak sayı üçgenini oluşturur.",
    worked: [
      "Önce sıralı seç. Dört kişiden birini, sonra kalan üç kişiden birini al. 4 × 3 = 12.",
      "Her takım iki sırada da göründü. 12 ÷ 2 = 6.",
      "Son kişiyi alırsan üç eş seçebilirsin. Almazsan diğer üç kişiden üç farklı ikili kurabilirsin. 3 + 3 = 6.",
    ],
    lab: {
      knob: "Arkadaş sayısı",
      min: 2,
      max: 8,
      start: 4,
      try: "Bir arkadaş daha ekle. Yeni kişinin daha önceki her kişiyle bir çift kurduğunu izle.",
      run: (n) => {
        const pt = (i: number) => [
          240 + 133 * Math.sin((2 * Math.PI * i) / n),
          100 - 78 * Math.cos((2 * Math.PI * i) / n),
        ];
        return {
          result: "C(" + n + ",2) = " + choose(n, 2) + " takım",
          why:
            n -
            1 +
            " turuncu çizgi son kişinin kurduğu çiftleri gösterir. Her iki kişiyi bir çizgi bağlar.",
          art:
            dots(n, (i) =>
              dots(i, (j) =>
                line(
                  pt(i)[0],
                  pt(i)[1],
                  pt(j)[0],
                  pt(j)[1],
                  i === n - 1 ? red : teal,
                  2.5,
                ),
              ),
            ) +
            dots(
              n,
              (i) =>
                circle(pt(i)[0], pt(i)[1], 15, i === n - 1 ? red : ink) +
                label(pt(i)[0], pt(i)[1] + 6, "ABCDEFGH"[i], cream, 16),
            ),
        };
      },
    },
    explore: [
      [
        2,
        "A ile B’yi bir çizgi bağlıyor. A’dan B’ye de B’den A’ya da aynı çizgiyi izlersin. Tek takım var.",
      ],
      [
        3,
        "C, A’yla da B’yle de takım olabilir. C’den çıkan iki çizgiyi önceden var olan tek çizgiye ekle. Üç takım oldu.",
      ],
      [
        4,
        "D’den çıkan üç çizgiyi say. Yeşil çizgiler D olmadan kurulan üç takımı gösteriyor. Toplam altı takım oldu.",
      ],
    ],
    terms: [
      [
        "Kombinasyon",
        "Dizilişe bakmadan grup seçmek. Ada ile Can’ı seçmek ve Can ile Ada’yı seçmek tek takım verir.",
        "combination",
      ],
      [
        "C(n, 2)",
        "n kişi arasından iki kişilik kaç ayrı takım seçebileceğini gösteren kısa yazım.",
        "n choose two",
      ],
      [
        "Sayı üçgeni",
        "Kenarlarda 1 olan sayı düzeni. Her iç sayı üstündeki iki komşunun toplamıdır. Burada iki komşu D’li ve D’siz takım sayılarıdır.",
        "Pascal’s triangle",
      ],
    ],
    uses: "Bir ağda her iki bilgisayarı tek kabloyla doğrudan bağlarsak kablo sayısı C(n,2) olur.",
    sources: [bio("Yang Hui", "Yang_Hui"), prob],
  },
  {
    id: "es-sansli-olasilik",
    title: "Eş şanslı sonuçlar ve olasılık",
    year: 1654,
    when: "1654",
    level: 1,
    history:
      "Pascal ile Fermat, 1654 yazında yarım kalan bir oyunun ödülünü adil paylaşma sorununu mektupla tartıştı. Oyunun sürebileceği farklı yolları incelemek payları belirlemeye yardım etti.",
    ask: "Bir torbadaki dört taştan yalnız biri çizgili. Bakmadan bir taş çektiğinde çizgili taşın gelme şansı ne kadar?",
    idea: "Olasılık bir olayın gerçekleşme şansını anlatır. Sonlu ve eş şanslı örneğimizde sıfır imkânsız, bir kesin demektir. Her taş eşit şansla çekiliyorsa istediğin taşların sayısını bütün taşların sayısına böl.",
    worked: [
      "Dört olası çekilişten yalnızca biri istediğin taşı verir.",
      "Bir bölü dört, yani 1/4. Dört eş paydan birini düşün.",
      "Yüz eş paya çevirirsen 25 pay eder. Bu şansı %25 diye yazarız.",
    ],
    lab: {
      knob: "Çizgili taş sayısı",
      min: 0,
      max: 8,
      start: 2,
      try: "Önce hiç çizgili taş bırakma. Ardından tüm taşları çizgili yap.",
      run: (n) => ({
        result: n + "/8 = " + pct(n / 8),
        why:
          n === 8
            ? "Çizgisiz taş kalmadı. Her çekiş çizgili."
            : n === 0
              ? "Çizgili taş yok. Bu çekilişte onu bulamazsın."
              : "Sekiz ayrı taştan " +
                n +
                " tanesi çizgili. Her birinin çekilme şansı aynı.",
        art:
          box(30, 13, 420, 174, pale, 40, muted) +
          dots(8, (i) => {
            const x = 93 + (i % 4) * 98,
              y = 60 + 80 * Math.floor(i / 4);
            return (
              circle(x, y, 32, i < n ? teal : cream, ink) +
              (i < n ? line(x - 18, y + 18, x + 18, y - 18, cream, 8) : "")
            );
          }),
      }),
    },
    explore: [
      [
        0,
        "İki sırada da yalnız düz taş var. Hangisini çekersen çek çizgili gelmez. Bunu %0 diye yazarız.",
      ],
      [
        4,
        "Üst sıranın tamamı çizgili. Sekiz taşın dördü çizgili olduğu için şansın yarı yarıya.",
      ],
      [
        8,
        "Alt sıra da çizgili oldu. Sekiz taştan hangisini alsan çizgili gelir. Bu kez şansın %100.",
      ],
    ],
    terms: [
      [
        "Eş şans",
        "Torbadaki her bir taşın çekilme olasılığının aynı olması.",
        "equal chance",
      ],
      [
        "4/8",
        "Dört bölü sekiz diye okunur. İlk sayı çizgili taşların, ikinci sayı bütün taşların sayısıdır.",
        "four eighths",
      ],
      [
        "%",
        "Yüzde işareti. Bütün şansı yüz eşit paya ayırdığında yarısı 50 pay eder. Kısaca %50 yazılır.",
        "percent sign",
      ],
    ],
    uses: "Bir uygulamanın sekiz eş şanslı başlangıç ekranından ikisi hatalıysa bir açılışta hata olasılığı dörtte birdir. Bu, her dört açılışta tam bir hata garantilemez.",
    link: 417,
    sources: [bio("Pascal"), prob],
  },
  {
    id: "kosul-ve-olasilik",
    title: "Koşullu olasılık ve bağımsızlık",
    year: 1933,
    when: "1933",
    level: 2,
    history:
      "Kolmogorov 1933’te olasılığın temel kurallarını bir kitapta birleştirdi. Yeni haberle şansın değişmesi daha önce de çalışılmıştı. Kitap bu hesaplara ortak bir matematiksel temel sağladı.",
    ask: "Sekiz kartın dördü kare. Üç kartta yıldız var ve bunlardan ikisi kare. Seçtiğin kartın kare olduğunu öğrendiğinde yıldız şansı değişir mi?",
    idea: "P(A | B), B olayının gerçekleştiği bilinirken A’nın olasılığıdır. Yalnız B’ye uyan sonuçları tut. Hem A’ya hem B’ye uyanların şansını B’nin şansına böl. B’nin olasılığı pozitif olmalı. Koşul şansı değiştirmiyorsa olaylar bağımsızdır.",
    worked: [
      "Haberden önce sekiz kartın üçünde yıldız var. P(yıldız) = 3/8.",
      "Kare olduğunu bilince geriye dört kart kalır. İkisinde yıldız var.",
      "P(yıldız | kare) = 2/4 = 1/2. Bu 3/8’den büyük. İki özellik bağımsız değil.",
    ],
    lab: {
      knob: "Yıldızlı kare sayısı",
      min: 0,
      max: 4,
      start: 2,
      try: "Yuvarlaklarda bir yıldız sabit. Şekli bilmenin bilgi vermediği sayıyı bul.",
      run: (n) => ({
        result: "Tümü " + (n + 1) + "/8 · Kareler " + n + "/4",
        why:
          n === 1
            ? "İki grupta da dörtte bir yıldız var. Şekli bilmek şansı değiştirmez."
            : "Sadece karelerin içindeki yıldızları say. Dört yuvarlak hesap dışında kaldı.",
        art:
          box(18, 10, 444, 86, "#e8d6a3", 16) +
          dots(8, (i) => {
            const x = 90 + (i % 4) * 100,
              y = i < 4 ? 53 : 146;
            return (
              (i < 4
                ? box(x - 33, y - 33, 66, 66, teal)
                : circle(x, y, 33, blue)) +
              (i < n || i === 4 ? label(x, y + 13, "★", cream, 38) : "")
            );
          }),
      }),
    },
    explore: [
      [
        0,
        "Tek yıldız mavi yuvarlakta. Kartın kare olduğunu duyunca onu elersin. Dört karede hiç yıldız yok.",
      ],
      [
        1,
        "Üst sırada da bir yıldız var. Sekizde iki ile dörtte bir aynı paydır. Kare olduğunu duymak şansını değiştirmedi.",
      ],
      [
        3,
        "Şimdi sekiz kartın dördünde yıldız var. Üst sıraya bakınca dört kartın üçünde yıldız görüyorsun. Şansın arttı.",
      ],
    ],
    terms: [
      [
        "Koşul",
        "Hangi kartların hâlâ seçilmiş olabileceğini belirleyen bilgi. Kart kareyse yalnız üst sıraya bak.",
        "condition",
      ],
      [
        "P(A | B)",
        "B’yi bildiğinde A’nın gerçekleşme şansı. Burada A yıldızlı olmak, B kare olmak.",
        "probability of A given B",
      ],
      [
        "Bağımsızlık",
        "Bir özelliği öğrenmenin diğerinin olasılığını değiştirmemesi. Karelerin ve yuvarlakların aynı payı yıldızlıysa buna örnek olur.",
        "independence",
      ],
    ],
    uses: "Bir programın genel hata oranı düşükken belirli bir cihazdaki hata oranı yüksek olabilir. Cihazı bilen kullanıcı için ikinci oran daha açıklayıcıdır.",
    sources: [bio("Kolmogorov"), prob],
    link: 437,
  },
  {
    id: "bayes-guncelleme",
    title: "Bayes kuralıyla tahmini güncelle",
    year: 1763,
    when: "1763",
    level: 2,
    history:
      "Richard Price, Thomas Bayes’in ölümünden sonra bulduğu çalışmayı Royal Society’ye iletti. 1763 tarihli ciltteki makale gözlemlerden bilinmeyen bir olasılığa nasıl gidileceğini soruyordu.",
    ask: "Yüz parçanın onu kusurlu. Tarayıcı bu on parçayı ve dokuz sağlam parçayı işaretliyor. Bir işaret gören kişi ne beklemeli?",
    idea: "Kusurluların ne kadarının işaretlendiği ile işaretlenenlerin ne kadarının kusurlu olduğu farklı sorular. Bayes kuralı koşulu ters çevirir. Kusur ve işaretin birlikte görülme şansını bütün işaretlerin şansına böl.",
    worked: [
      "Önce kusur olasılığı 10/100. Tarayıcı kusurların hepsini yakaladığı için hem kusurlu hem işaretli olasılığı 10/100 × 1.",
      "İşaretli toplamı 10 + 9 = 19. İşaret olasılığı 19/100.",
      "İşaret sonrası kusur olasılığı (10/100) ÷ (19/100) = 10/19 ≈ %52,6. ≈ işareti yaklaşık demek.",
    ],
    lab: {
      knob: "Yüzde kaç parça kusurlu?",
      min: 1,
      max: 20,
      start: 10,
      try: "Kusur oranını %1’e düşür. Sağlamların onda biri yine işaretleniyor. İşaret neden zayıfladı?",
      run: (n) => {
        const a = 10 * n,
          b = 100 - n;
        return {
          result: "İşaret sonrası kusur " + pct(a / (a + b)),
          why:
            "Bin parçadan " +
            a +
            " kusurlu, " +
            (1000 - a) +
            " sağlam. İşaret alan " +
            (a + b) +
            " parçanın " +
            b +
            " tanesi sağlam.",
          art: weightBar(a, b, "Kusurlu · " + a, "Sağlam · " + b),
        };
      },
    },
    explore: [
      [
        10,
        "Çubuk yalnız işaretlileri gösteriyor. 100 kusurlunun yanında 90 sağlam parça var. Kusurlular yarıdan biraz fazla.",
      ],
      [
        1,
        "Bin parçanın yalnız 10’u kusurlu. 990 sağlamın onda biri olan 99 parça da işaretlendi. Mavi bölüm bu yüzden çok geniş.",
      ],
      [
        20,
        "Kusurlular 200’e çıktı. Şimdi 80 sağlam yanlış işaretlendi. Yeşil pay 200/280 oldu. Tarayıcının kuralı hep aynı.",
      ],
    ],
    terms: [
      [
        "Önsel olasılık",
        "Tarayıcıdan bilgi almadan önce rastgele seçilen bir parçanın kusurlu olma şansı.",
        "prior probability",
      ],
      [
        "Yanlış uyarı",
        "Sağlam bir parçanın kusurluymuş gibi işaretlenmesi. Çubuğun mavi tarafı bu parçaları sayar.",
        "false positive",
      ],
      [
        "Sonsal olasılık",
        "İşareti gördükten sonraki kusur şansı. İşaretli kusurlu sayısını işaretli toplamına bölerek buluruz.",
        "posterior probability",
      ],
      [
        "≈",
        "Yaklaşık olarak eşit demek. Örneğin 10/19 oranını %52,6 diye yazarken daha sonraki basamakları atıp yuvarlarız.",
        "approximately equal to",
      ],
    ],
    uses: "Nadir bir olayı arayan model, çoğu sağlam örneği doğru tanısa bile çok sayıda yanlış uyarı verebilir. Olayın başlangıç sıklığını da ölç.",
    sources: [
      [
        "York Üniversitesi · Bayes ve Price",
        "https://www.york.ac.uk/depts/maths/histstat/essay.pdf",
      ],
      bio("Bayes"),
    ],
    link: 421,
  },
  {
    id: "beklenen-deger",
    title: "Beklenen değer ve ağırlıklı ortalama",
    year: 1657,
    when: "1657",
    level: 2,
    history:
      "Huygens, şans oyunları üzerine 1657’de basılan çalışmasında belirsiz getirileri karşılaştırdı. Benzer hesaplar bugün bir işin ortalama süresini kestirmeye yarıyor.",
    ask: "Bir sayfa dört açılışın üçünde bir saniyede, birinde beş saniyede geliyorsa uzun dönemde açılış başına kaç saniye ayırırsın?",
    idea: "Beklenen değer, her sonucu kendi olasılığıyla çarpıp toplamaktır. Olasılık burada ağırlık görevi görür. Aynı koşullarda çok sayıda bağımsız denemenin ortalaması bu değere yaklaşır.",
    worked: [
      "Dört eş şanslı kart çiz. Üçüne 1, birine 5 yaz.",
      "Toplam süre 1 + 1 + 1 + 5 = 8 saniye.",
      "Kart başına 8/4 = 2 saniye. Eşdeğer hesap 1 × 3/4 + 5 × 1/4 = 2. Kartlarda 2 yazması gerekmez.",
    ],
    lab: {
      knob: "Yavaş açılış süresi (s)",
      min: 1,
      max: 9,
      start: 5,
      try: "Yavaş açılışı dört saniye uzat. Yatay ortalama çizgisi ne kadar yükseldi?",
      run: (n) => {
        const avg = (n + 3) / 4;
        return {
          result: "(3 + " + n + ") ÷ 4 = " + fmt(avg) + " s",
          why: "Dört eş şanslı durumun yalnız biri değişti. Her ek saniye ortalamaya çeyrek saniye ekler.",
          art:
            dots(4, (i) => {
              const h = i === 3 ? n : 1,
                x = 72 + 111 * i;
              return (
                box(x - 33, 159 - 14 * h, 66, h * 14, i === 3 ? blue : teal) +
                label(x, 185, h + " s")
              );
            }) + line(20, 159 - 14 * avg, 460, 159 - 14 * avg, red, 4),
        };
      },
    },
    explore: [
      [
        1,
        "Her sütun bir saniye. Dört açılışın hepsi aynı sürdüğü için kırmızı ortalama çizgisi dört sütunun tepesinden geçiyor.",
      ],
      [
        5,
        "Mavi sütun dört saniye uzadı. Bu fazlalığı dört açılışa eşit paylaştır. Çizgi bir saniye yükselip 2’ye geldi.",
      ],
      [
        9,
        "Toplam 12 saniyeyi dörde bölünce çizgi 3 saniyeye ulaşıyor. Tek tek açılışların hiçbiri tam 3 saniye sürmüyor.",
      ],
    ],
    terms: [
      ["s", "Saniyenin kısa yazımı. Bir dakika 60 saniyedir.", "second"],
      [
        "Ağırlık",
        "Her sürenin ortalamada ne kadar payı olduğu. Bir saniye yazan üç kartın toplam payı dörtte üçtür.",
        "weight",
      ],
      [
        "Beklenen değer",
        "Her süreyi görülme olasılığıyla çarpıp bulduğun sonuçları topladığında elde ettiğin ortalama süre.",
        "expected value",
      ],
    ],
    uses: "Bir işi yeniden denemeye karar verirken beklenen zaman kazancını hesapla. En kötü bekleme süresi için ayrıca sınır koy.",
    sources: [
      bio("Huygens"),
      [
        "York Üniversitesi · Huygens",
        "https://www.york.ac.uk/depts/maths/histstat/huygens.pdf",
      ],
    ],
  },
  {
    id: "binom-dagilimi",
    title: "Binom dağılımı ve tekrarlı deney",
    year: 1713,
    when: "1713",
    level: 2,
    history:
      "Jacob Bernoulli’nin ölümünden sonra 1713’te basılan Ars Conjectandi, benzer denemelerde başarı sayısının olasılıkla ilişkisini araştırdı. Büyük sayılar yasasına giden yolu açtı.",
    ask: "Bir yüzünde yıldız olan dengeli parayı üç kez at. Tam iki yıldız elde etmek üç yıldızdan neden daha olası?",
    idea: "Dağılım, mümkün sonuçları ve her sonucun olasılığını verir. Deneme sayısı sabitse, denemeler bağımsızsa ve her birinde aynı başarı şansı varsa başarı sayısı binom dağılımına uyar.",
    worked: [
      "Y yıldız, D diğer yüz olsun. Her atışta iki seçenek var. Üç atışta 2 × 2 × 2 = 8 eş şanslı sıra var.",
      "İki yıldız verenler YYD, YDY ve DYY. Bunların sayısı C(3,2) = 3.",
      "Olasılık 3/8. Üç yıldız için yalnız YYY var. Olasılığı 1/8.",
    ],
    lab: {
      knob: "Para atışı sayısı",
      min: 2,
      max: 10,
      start: 3,
      try: "Altı atış seç. Üç yıldız veren sütunla altı yıldız vereni karşılaştır.",
      run: (n) => {
        const k = Math.floor(n / 2),
          w = 428 / (n + 1);
        return {
          result:
            k +
            " yıldız · " +
            choose(n, k) +
            "/" +
            2 ** n +
            " = " +
            pct(binom(n, k)),
          why: "Her sütunun altında yıldız sayısı yazıyor. Ortalara yakın sonuçlara ulaşmanın daha fazla yolu var.",
          art:
            dots(n + 1, (i) => {
              const x = 26 + (i + 0.5) * w,
                h = 260 * binom(n, i);
              return (
                box(x - w * 0.4, 160 - h, w * 0.8, h, i === k ? red : teal, 1) +
                label(x, 185, i, ink, 17)
              );
            }) + line(20, 160, 460, 160, ink, 2),
        };
      },
    },
    explore: [
      [
        2,
        "Ortadaki sütun bir yıldızı gösteriyor. Yıldız ilk atışta da ikinci atışta da gelebilir. Dört sıranın ikisi böyle.",
      ],
      [
        3,
        "1 ve 2 yazan sütunlar aynı boyda. Üç atışta tek yıldızın da tek düz yüzün de gelebileceği üç yer var.",
      ],
      [
        6,
        "Tam üç yıldızı 20 farklı sırada görebilirsin. Altı yıldız içinse her atışta yıldız şart. Bu yüzden en sağdaki sütun çok kısa.",
      ],
    ],
    terms: [
      [
        "Bağımsız atış",
        "İlk atışın sonucunu bilmek sonraki atışta yıldız gelme şansını değiştirmez.",
        "independent toss",
      ],
      [
        "Binom dağılımı",
        "Sabit sayıda bağımsız atışta yıldız şansı hep aynıysa kaç yıldız gelebileceğini ve her sayının şansını gösterir.",
        "binomial distribution",
      ],
      [
        "Sütun boyu",
        "Daha uzun bir sütun, altında yazan sayıda yıldız gelme şansının daha yüksek olduğunu gösterir.",
        "bar height",
      ],
    ],
    uses: "Parça kusurları aynı ortam yüzünden birlikte artıyorsa bağımsızlık bozulur. Böyle bir üretim hattına binom hesabını doğrudan uygulamak yanıltabilir.",
    sources: [
      bio("Jacob Bernoulli", "Bernoulli_Jacob"),
      [
        "NIST · Binom dağılımı",
        "https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm",
      ],
    ],
  },
  {
    id: "dagilim-yayilim",
    title: "Varyans, standart sapma ve normal eğri",
    year: 1733,
    when: "1733",
    level: 3,
    history:
      "De Moivre, çok sayıda tekrardaki binom olasılıklarını daha kolay hesaplamak için 1733’te çan biçimli bir yaklaşım yayımladı. Bugün normal dağılım dediğimiz eğriyi ortalama ve yayılmayla tarif ediyoruz.",
    ask: "İki ekibin ortalama yol süresi on dakika. Biri hep on dakikada geliyor. Diğeri bazen sekiz, bazen on iki dakikada. Aradaki farkı nasıl ölçersin?",
    idea: "Sapma, değer ile ortalama arasındaki farktır. Tüm grubun sapmalarının karelerini ortalarsan varyans elde edersin. Varyansın karekökü standart sapmadır. Süreler için birimi yine dakikadır.",
    worked: [
      "İkinci grubun tamamı 8 ve 12 olsun. Ortalama 10. Sapmalar −2 ve 2.",
      "Kareleri 4 ve 4. Varyans (4 + 4)/2 = 4. Standart sapma √4 = 2 dakika.",
      "İlk grupta bütün sapmalar sıfırdır. Bu iki gözlemden tek başına çan eğrisi sonucu çıkmaz.",
    ],
    lab: {
      knob: "Standart sapma (dk)",
      min: 1,
      max: 4,
      start: 2,
      try: "Ortası 10 olan normal eğriyi genişlet. Tepe nasıl değişiyor?",
      run: (n) => ({
        result: "Varyans = " + n + "² = " + n * n + " dk²",
        why: "Eğri altında kalan toplam alan hep 1. Mavi çizgiler ortalamadan bir standart sapma uzaklıkta. Aralarında yaklaşık %68 olasılık var.",
        art:
          ruler(30, 160, 420, 20) +
          dots(
            3,
            (i) =>
              line(
                240 + (i - 1) * n * 21,
                28,
                240 + (i - 1) * n * 21,
                160,
                i === 1 ? muted : blue,
                2,
              ) + label(240 + (i - 1) * n * 21, 186, 10 + (i - 1) * n, ink, 15),
          ) +
          plot(
            -10,
            10,
            (x) => [
              240 + 21 * x,
              160 - (132 / n) * Math.exp(-0.5 * (x / n) ** 2),
            ],
            red,
            4,
          ),
      }),
    },
    explore: [
      [
        1,
        "İki mavi çizgi 9 ve 11’de. İkisi de ortadaki 10’dan bir dakika uzakta. Süreler 10’un çevresinde sık toplanıyor.",
      ],
      [
        2,
        "Çizgiler şimdi 8 ve 12’de. Aynı olasılık iki kat geniş bir aralığa yayıldığı için tepe yarı yüksekliğe indi.",
      ],
      [
        4,
        "Çizgiler 6 ve 14’e açıldı. Ortalama hâlâ 10 dakika. Yayılmayı ölçen 4 dakikanın karesi 4 × 4 = 16.",
      ],
    ],
    terms: [
      [
        "Varyans",
        "Her süreden ortalamayı çıkar ve farkı kendisiyle çarp. Bütün grubun bu sonuçlarını toplayıp süre sayısına böl.",
        "variance",
      ],
      [
        "dk²",
        "Dakika kare diye okunur. Dakikayla ölçtüğün iki süreyi çarptığında ortaya çıkan birim.",
        "minutes squared",
      ],
      [
        "Standart sapma",
        "Kendisiyle çarpıldığında varyansı veren sıfır ya da pozitif sayı. Sürelerin ne kadar yayıldığını dakika cinsinden anlatır.",
        "standard deviation",
      ],
      [
        "Normal eğri",
        "Çan biçimli, ortasına göre iki yanı birbirinin aynısı olan eğri. Bir aralığın olasılığı o aralıkta eğrinin altındaki alandır.",
        "normal curve",
      ],
    ],
    uses: "Sensör gürültüsünü özetlerken standart sapma kullanabilirsin. Aykırı değerleri ve çarpık dağılımı saklamamak için ham ölçüleri de çiz.",
    sources: [
      bio("De Moivre", "De_Moivre"),
      [
        "NIST · Normal dağılım",
        "https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm",
      ],
    ],
  },
  {
    id: "ornekleme",
    title: "Örnekleme ve büyük sayılar yasası",
    year: 1713,
    when: "1713",
    level: 2,
    history:
      "Bernoulli’nin 1713’te yayımlanan çalışması, bir olayın şansını tekrarlı gözlemlerden öğrenmeye matematiksel dayanak verdi. Günümüzde bu ilişkiyi büyük sayılar yasasıyla ifade ediyoruz.",
    ask: "Kırk ağacın meyve verip vermediğini bütün ağaçlara bakmadan nasıl tahmin edersin?",
    idea: "Hakkında konuşmak istediğin grubun tümüne evren, incelediğin kısmına örneklem denir. Aynı şansla, birbirinden bağımsız ve yerine koyarak seçersen örneklem oranı gerçek orana yaklaşma eğilimi gösterir. Her yeni seçim hatayı azaltmak zorunda değildir.",
    worked: [
      "Meyve veren 20, vermeyen 20 ağaç olsun. Gerçek oran 20/40 = %50.",
      "İlk sekiz gözlemde altı meyveli gördün. Tahmin 6/8 = %75. Fark 25 yüzde puanı.",
      "Sadece güneş alan sıradan seçersen örnek büyüse bile bahçenin tamamını temsil etmeyebilir.",
    ],
    lab: {
      knob: "Gözlem sayısı",
      min: 1,
      max: 20,
      start: 8,
      try: "Aynı gözlem dizisini uzat. Oran %50’ye varınca sonraki adımda ne oluyor?",
      run: (n) => {
        const picks = "11011101000100110110",
          yes = picks.slice(0, n).replaceAll("0", "").length;
        return {
          result: yes + " / " + n + " = " + pct(yes / n),
          why: "Bu örnek dizi tekrar oynatılıyor. Dolgu görülenleri, içlerindeki sarı noktalar meyve verenleri gösterir. Evren oranı %50.",
          art:
            dots(20, (i) => {
              const x = 46 + (i % 10) * 43,
                y = 45 + 60 * Math.floor(i / 10);
              return (
                circle(x, y, 18, i < n ? teal : pale) +
                (i < n && picks[i] === "1" ? circle(x, y, 8, gold) : "")
              );
            }) +
            box(30, 154, 420, 16, pale) +
            box(30, 154, (420 * yes) / n, 16, blue) +
            line(240, 144, 240, 182, red),
        };
      },
    },
    explore: [
      [
        8,
        "Sekiz dolu dairenin altısında sarı meyve var. Mavi çubuk %75’e uzandı. Ortadaki çizgi bahçenin gerçek oranı olan %50’yi gösteriyor.",
      ],
      [
        14,
        "Şimdi yedi meyveli, yedi meyvesiz gözlem var. İkisi eşit olunca mavi çubuğun ucu ortadaki çizgiye değdi.",
      ],
      [
        15,
        "Bir sarı nokta daha geldi. 15 gözlemin 8’i meyveli oldu. Yeni gözlem eklendiğinde tahmin bazen gerçek orandan uzaklaşır.",
      ],
    ],
    terms: [
      [
        "Evren",
        "Tanımak istediğimiz grubun tamamı. Bahçedeki kırk ağacın hepsi.",
        "population",
      ],
      [
        "Örneklem",
        "Tahminde kullanmak üzere seçtiğimiz ağaçlar. Aynı ağaç yeniden seçilebilir.",
        "sample",
      ],
      [
        "Yüzde puanı",
        "İki yüzde arasındaki farkı söyler. %50 ile %75 arasında 25 yüzde puanı var.",
        "percentage point",
      ],
    ],
    uses: "Modeli sınarken yalnız kolay örnekleri seçmek gerçek kullanım başarısını olduğundan yüksek gösterebilir.",
    sources: [bio("Jacob Bernoulli", "Bernoulli_Jacob"), prob],
  },
  {
    id: "hipotez-testi",
    title: "Hipotez testi ve p değeri",
    year: 1925,
    when: "1925",
    level: 3,
    history:
      "Fisher, 1925’te araştırmacılara yönelik kitabında istatistiksel sınamaları yaygınlaştırdı. Önceden seçilen bir varsayım altında sonucu değerlendiriyoruz.",
    ask: "On bağımsız atışta dokuz kez yıldız geldi. Paranın yıldıza eğilimli olduğunu sınamak istiyorsun. Dengeli bir parada bu kadar çok yıldız ne sıklıkta çıkar?",
    idea: "Başlangıç varsayımına sıfır hipotezi denir. Burada yıldızın şansı 1/2. Önceden yalnız çok yıldız gelmesini araştırmayı seçtik. p değeri, hipotez doğruysa gözlediğimiz kadar veya daha uç bir sonuç alma olasılığıdır.",
    worked: [
      "Dengeli bir parayla on bağımsız atış için 2¹⁰ = 1024 eş şanslı sıra var.",
      "Tam dokuz yıldızda diğer yüz on yerden birindedir. On yıldız için tek sıra var.",
      "Tek yönlü p = 11/1024 ≈ 0,0107. Önceden seçilen 0,05 eşiğinin altında, bu kuralla hipotezi reddederiz.",
      "Bu hesap paranın dengeli olma olasılığını vermez.",
    ],
    lab: {
      knob: "Gözlenen yıldız sayısı",
      min: 0,
      max: 10,
      start: 9,
      try: "Gözlemi dokuzdan sekize indir. Kırmızı bölüme hangi sütun eklendi?",
      run: (n) => {
        let tail = 0;
        const art = dots(11, (i) => {
          const p = binom(10, i);
          if (i >= n) tail += p;
          return (
            box(
              23 + 40 * i,
              153 - 520 * p,
              34,
              520 * p,
              i >= n ? red : teal,
              0,
            ) + label(40 + 40 * i, 181, i, i >= n ? red : ink, 17)
          );
        });
        return {
          result: "p ≈ " + fmt(tail, 5),
          why:
            "Kırmızı sütunların olasılıkları toplanır. " +
            (tail < 0.05
              ? "Sonuç 0,05’in altında."
              : "0,05 eşiğiyle reddetmek için yeterli kanıt yok."),
          art: art + line(20, 154, 460, 154, ink, 2),
        };
      },
    },
    explore: [
      [
        10,
        "En sağda kırmızı 10’un üstündeki ince şeride bak. On atışın hepsinde yıldız çıkması için 1024 sıradan yalnız biri uygun.",
      ],
      [
        9,
        "9 yazan sütun da eklendi. Dokuz yıldız için 10 sıra var. On yıldızla birlikte 11 sıra eder. 11/1024, 0,05’ten küçük.",
      ],
      [
        8,
        "Sekiz yıldız veren 45 sıra da eklenince toplam 56 oldu. 56/1024 yaklaşık 0,055. Bu kez 0,05 eşiğini geçtik.",
      ],
    ],
    terms: [
      [
        "Sıfır hipotezi",
        "Sınamak için başta doğru saydığımız iddia. Burada her bağımsız atışta yıldız şansının yarı yarıya olması.",
        "null hypothesis",
      ],
      [
        "Tek yönlü test",
        "Önceden yalnız bir yöne bakmayı seçmek. Burada gözlediğimiz kadar veya daha çok yıldız çıkan sıraları sayıyoruz.",
        "one-sided test",
      ],
      [
        "p değeri",
        "Başlangıç varsayımı doğruysa gözlemimiz kadar ya da daha uç bir sonuç alma şansı.",
        "p-value",
      ],
      [
        "Eşik",
        "Deneyden önce seçilen karar sınırı. Bu örnekte p, 0,05’ten küçükse başlangıç varsayımını reddediyoruz.",
        "significance level",
      ],
    ],
    uses: "İki arayüzü karşılaştırırken ölçütü testten önce seç. Etkinin büyüklüğünü de bildir. Küçük p değeri büyük kazanç anlamına gelmez.",
    sources: [bio("Fisher"), prob],
    link: 435,
  },
  {
    id: "vektor-toplami",
    title: "Vektör ve bileşenlerine ayırma",
    year: 1844,
    when: "1844",
    level: 2,
    history:
      "Grassmann 1844’te yönleri cebirsel olarak birleştiren bir sistem sundu. Bu yaklaşım, çizim yapamadığımız kadar çok bileşenle de hesaplamanın yolunu açtı.",
    ask: "Bir robot üç kare sağa, sonra iki kare yukarı gitti. Başlangıç ile bitiş arasına hangi oku çizersin?",
    idea: "Bir hareketi yönü ve büyüklüğüyle anlatan oka vektör diyelim. (3, 2) yazımında ilk sayı sağa, ikincisi yukarı harekettir. Negatif işaret ters yönü gösterir. Bu sayılara bileşen denir.",
    worked: [
      "Sağa gidiş (3, 0), yukarı çıkış (0, 2).",
      "Yatayları ve düşeyleri kendi aralarında topla. (3 + 0, 0 + 2) = (3, 2).",
      "Çizilen doğrudan okun uzunluğu Pisagor ile √(3² + 2²) = √13. Robotun yürüdüğü yol ise 3 + 2 = 5 kare.",
    ],
    lab: {
      knob: "Yukarı adım",
      min: -3,
      max: 3,
      start: 2,
      try: "Sıfırı geç ve okun aşağı döndüğünü gör. Uzunluk ne zaman en az?",
      run: (n) => ({
        result: "(3, " + n + ") · Uzunluk ≈ " + fmt(Math.hypot(3, n)),
        why: "Yatay uzaklık hep üç. Düşey uzaklık artınca uçlar arasındaki doğru uzar.",
        art:
          dots(
            7,
            (i) =>
              line(156, 22 + i * 26, 324, 22 + i * 26, pale, 2) +
              line(162 + i * 26, 22, 162 + i * 26, 178, pale, 2),
          ) +
          arrow(188, 100, 266, 100, blue) +
          arrow(266, 100, 266, 100 - n * 26, red) +
          arrow(188, 100, 266, 100 - n * 26) +
          circle(188, 100, 5, ink) +
          label(127, 105, "Başla", ink, 18, "end") +
          label(341, 106 - n * 26, "Bitiş", ink, 18, "start"),
      }),
    },
    explore: [
      [
        0,
        "Başla noktasından sağa doğru üç kare say. Yukarı hiç adım atılmadı. Bu yüzden düz yol ile başlangıcı bitişe bağlayan ok üst üste.",
      ],
      [
        2,
        "Üç kare sağa, iki kare yukarı ilerle. Beş karelik yolun iki ucunu birleştiren yeşil ok köşeyi kestiği için daha kısa.",
      ],
      [
        -2,
        "İkinci sayı −2 olunca bitiş başlangıçtan iki kare aşağıda. Yeşil ok öncekinin ayna görüntüsü. Uzunluğu yine yaklaşık 3,606 kare.",
      ],
    ],
    terms: [
      [
        "Vektör",
        "Bir noktadan ötekine hangi yönde ve ne kadar gidileceğini gösteren ok.",
        "vector",
      ],
      [
        "Bileşen",
        "Okun yatay ya da düşey yöndeki payı. (3, −2) yazarken sağa üç, aşağı iki kareyi anlatırız.",
        "component",
      ],
      [
        "√13",
        "Karekök on üç diye okunur. Kendisiyle çarpıldığında 13 veren pozitif sayı.",
        "square root of thirteen",
      ],
    ],
    uses: "Bir görüntü pikselinin kırmızı, yeşil ve mavi değerlerini de üç bileşenli bir vektörde saklayabilirsin.",
    sources: [bio("Grassmann"), la],
    link: 429,
  },
  {
    id: "ic-carpim",
    title: "İç çarpım ve yön benzerliği",
    year: 1881,
    when: "1881–1884",
    level: 3,
    history:
      "Gibbs, 1881 ve 1884’te öğrencileri için vektör hesabı notları bastırdı. Bu gösterim fizik hesaplarında iki okun nasıl hizalandığını tek sayıya dönüştürmeyi kolaylaştırdı.",
    ask: "Bir kutuyu sağa iterken kutu yalnız yukarı giderse itme yönünde ne kadar yol alır?",
    idea: "İki gerçek vektörün standart iç çarpımı, aynı konumdaki bileşenlerin çarpımlarının toplamıdır. a · b diye yazılır. Sıfırdan farklı iki ok için bu sayı sıfırsa oklar diktir.",
    worked: [
      "Sağa iten kuvvet (2, 0), yukarı hareket (0, 3) olsun.",
      "(2, 0) · (0, 3) = 2 × 0 + 0 × 3 = 0. Bu kuvvet hareket yönünde iş yapmadı.",
      "Hareket (1, 3) olsaydı sonuç 2 × 1 + 0 × 3 = 2 olurdu.",
    ],
    lab: {
      knob: "İkinci okun yatay bileşeni",
      min: -4,
      max: 4,
      start: 1,
      try: "Mavi oku sabit tut. Hareket sola kayınca iç çarpımın işaretini izle.",
      run: (n) => ({
        result: "(2, 0) · (" + n + ", 3) = " + 2 * n,
        why:
          n === 0
            ? "İki ok dik. Yatay hareket sıfır."
            : n < 0
              ? "Hareketin yatay kısmı kuvvete ters."
              : "Hareketin yatay kısmı kuvvetle aynı yönde.",
        art:
          line(42, 158, 438, 158, muted, 2) +
          line(240, 18, 240, 174, pale, 2) +
          line(240 + n * 40, 38, 240 + n * 40, 158, red, 2) +
          arrow(240, 158, 320, 158, blue) +
          arrow(240, 158, 240 + n * 40, 38) +
          label(275, 186, "Kuvvet", blue, 17) +
          label(240 + n * 40, 25, "Hareket", teal, 17),
      }),
    },
    explore: [
      [
        0,
        "Mavi ok sağa itiyor. Yeşil ok dümdüz yukarı gidiyor. İtme yönünde hiç yol alınmadığı için sonuç sıfır.",
      ],
      [
        2,
        "Yeşil okun ucu şimdi mavi okun ucunun tam üzerinde. Sağa iki birim hareket ettik. İtme de iki birim. 2 × 2 = 4.",
      ],
      [
        -2,
        "Yeşil okun ucu solda. Hareketin yatay kısmı itmeye ters yönde olduğu için 2 × (−2) = −4. Yukarıdaki üç adım hiç değişmedi.",
      ],
    ],
    terms: [
      [
        "Kuvvet",
        "Cismi itme ya da çekme etkisi. Bu çizimde hep sağa itiyoruz.",
        "force",
      ],
      [
        "Dik",
        "İki okun bir kare köşesi gibi 90 derecelik açı yapması.",
        "perpendicular",
      ],
      [
        "a · b",
        "İki okun iç çarpımı. Yatay sayıları çarp. Düşey sayıları da çarp. Bulduğun iki sonucu topla.",
        "dot product of a and b",
      ],
    ],
    uses: "Öneri sistemlerinde uzunluğu bire indirgenmiş vektörlerin iç çarpımı yön benzerliğini ölçer. Uzunlukları eşitlemeden büyüklük de puanı etkiler.",
    sources: [bio("Gibbs"), la],
  },
  {
    id: "matris-donusumu",
    title: "Matris çarpımıyla görüntüyü dönüştür",
    year: 1858,
    when: "1858",
    level: 2,
    history:
      "Cayley 1858’de matrisleri başlı başına incelenen cebirsel nesneler olarak ele aldı. Sayı tablolarının denklem çözümündeki kullanımı bundan çok daha eski.",
    ask: "Bir çizimin her noktasını yatayda iki kat uzağa taşıyıp yüksekliğini nasıl sabit tutarsın?",
    idea: "Matris yatay satırlar ve dikey sütunlardan oluşan bir sayı tablosudur. Her satır, giriş vektörüyle iç çarpım yaparak çıkışın bir bileşenini üretir. Noktalara aynı kural uygulanır.",
    worked: [
      "Yatay sonuç için (2, 0), düşey sonuç için (0, 1) satırını kullan.",
      "(3, 4) noktasının yeni yatay konumu 2 × 3 + 0 × 4 = 6.",
      "Yeni düşey konum 0 × 3 + 1 × 4 = 4. Nokta (6, 4) oldu.",
    ],
    lab: {
      knob: "Yatay çarpan",
      min: -2,
      max: 3,
      start: 2,
      try: "Çarpanı sıfır ve ardından −1 yap. Evin çatısının yönünü izle.",
      run: (n) => {
        const roof = (k: number, c: string) =>
          path(
            "M216 162h" + 60 * k + "v-76l" + -42 * k + " -52L216 86Z",
            c,
            4,
            "none",
          );
        return {
          result: "(3, 4) → (" + 3 * n + ", 4)",
          why:
            n === 0
              ? "Tüm yatay konumlar sıfır oldu. Yükseklik korundu."
              : n < 0
                ? "Çizim düşey eksenin diğer yanına geçti."
                : "Yalnız yatay uzaklık çarpanla değişir.",
          art:
            line(216, 15, 216, 178, ink, 2) +
            line(38, 162, 440, 162, ink, 2) +
            roof(1, muted) +
            roof(n, blue) +
            circle(216 + 60 * n, 86, 6, red),
        };
      },
    },
    explore: [
      [
        2,
        "Gri evin sağ üst köşesinden renkli noktaya bak. Yatay uzaklık 3’ten 6’ya çıktı. Yükseklik 4 kaldığı için mavi ev iki kat geniş.",
      ],
      [
        0,
        "Her yatay uzaklık sıfırla çarpıldı. Bütün köşeler dik çizgiye taşındı. Evin genişliği kayboldu ama çatının yüksekliği aynı.",
      ],
      [
        -1,
        "Nokta şimdi çizginin üç birim solunda. Eksi işareti sağ ile solu ters çevirdi. Çatının kısa eğimi de öbür yana geçti.",
      ],
    ],
    terms: [
      [
        "Matris",
        "Sayıları satır ve sütunlar hâlinde tutan tablo. Burada üst satır yeni yatay konumu, alt satır yüksekliği hesaplar.",
        "matrix",
      ],
      [
        "Çarpan",
        "Bir konumun kaç katına çıkacağını belirleyen sayı. Negatifse yön de ters döner.",
        "scale factor",
      ],
      [
        "→",
        "İlk noktanın işlem sonunda nereye taşındığını gösterir. Solda eski konumu, sağda yeni konumu okursun.",
        "maps to",
      ],
    ],
    uses: "Ekran kartında çok sayıda köşe aynı matrisle dönüşür. Dönüşümleri ardışık uygulamanın karşılığı matrisleri uygun sırada çarpmaktır.",
    sources: [mat, la],
    link: 431,
  },
  {
    id: "yonlu-alan",
    title: "Determinant ve alan değişimi",
    year: 1683,
    when: "1683",
    level: 3,
    history:
      "Japon matematikçi Seki, 1683 tarihli çalışmasında denklem tabloları için bugün determinant diye tanıdığımız hesapları verdi. Düzlemdeki alan yorumu bu işlemin modern bir açıklamasıdır.",
    ask: "Kare bir haritayı eğip daralttın. Hangi durumda farklı noktalar artık aynı yere düşer?",
    idea: "İki satırı (a, b) ve (c, d) olan matris için determinant ad − bc’dir. Burada ad, a ile d’nin çarpımıdır. Alan, determinantın işaretsiz büyüklüğü kadar katlanır. Eksi işaret yönün ters döndüğünü anlatır.",
    worked: [
      "İlk satır (2, 1), ikinci satır (1, 2) ise determinant 2 × 2 − 1 × 1 = 3.",
      "Birim karenin alanı 1’den 3’e çıkar.",
      "Satırlar (2, 1) ve (4, 2) olursa determinant sıfır. İkinci çıktı ilkinin iki katı olduğundan görüntü bir doğruya sıkışır.",
    ],
    lab: {
      knob: "İkinci kenarın yüksekliği",
      min: -2,
      max: 2,
      start: 1,
      try: "Yüksekliği sıfırdan geçir. Bir paralelkenarın ne zaman çizgiye dönüştüğünü bul.",
      run: (n) => ({
        result: "det = 2 × (" + n + ") = " + 2 * n,
        why:
          "Yatay taban 2, diğer kenar (1, " +
          n +
          "). Alan " +
          2 * Math.abs(n) +
          " birim kare. " +
          (n < 0 ? "Yön ters döndü." : n ? "Yön korundu." : "Bilgi kaybı var."),
        art:
          line(40, 100, 440, 100, muted, 2) +
          path("M180 100h80l40 " + -40 * n + "h-80Z", teal, 3, "#b4ddd1") +
          arrow(180, 100, 260, 100, blue) +
          arrow(180, 100, 220, 100 - 40 * n, red),
      }),
    },
    explore: [
      [
        2,
        "Mavi taban iki birim. Eğik okun ucu iki birim yukarıda. Tabanla yüksekliği çarpınca boyalı alan 2 × 2 = 4 birim kare.",
      ],
      [
        0,
        "İki okun da ucu yatay çizgide. Yükseklik sıfır olunca şekil tek çizgiye sıkıştı. İçini boyayacak yer kalmadı.",
      ],
      [
        -2,
        "Eğik okun ucu tabanın iki birim altında. Alan yine 4 birim kare. Sonuçtaki eksi işareti şeklin ters döndüğünü gösteriyor.",
      ],
    ],
    terms: [
      [
        "Birim kare",
        "Kenarları birer birim uzunluğunda olan kare. Bir şeklin ne kadar yer kapladığını bununla ölçüyoruz.",
        "unit square",
      ],
      [
        "Paralelkenar",
        "Karşılıklı kenarları birbirine paralel olan dörtgen. Eğik de olsa alanını tabanla dik yüksekliği çarparak buluruz.",
        "parallelogram",
      ],
      [
        "det",
        "Determinantın kısaltması. Birim kareye uygulanan bu işlemin sonucunda alanı ve yönün değişip değişmediğini birlikte anlatır.",
        "determinant",
      ],
    ],
    uses: "Bir düzlem dönüşümünün determinantı sıfırsa ters dönüşümle başlangıçtaki her noktayı tek anlamlı geri getiremezsin.",
    sources: [mat, la],
  },
  {
    id: "ozdeger-ve-ozvektor",
    title: "Özvektör ve özdeğer",
    year: 1826,
    when: "1826",
    level: 3,
    history:
      "Cauchy, birden fazla değişken içeren ikinci derece ifadeleri karelerin toplamına dönüştürürken katsayı tablosunun özdeğerlerini hesapladı. Böylece uygun eksenleri seçmenin hesapları nasıl sadeleştirdiğini gösterdi.",
    ask: "Esnek bir fotoğrafı yalnız sağa doğru uzatınca hangi oklar eski doğruları üzerinde kalır?",
    idea: "Sıfırdan farklı bir vektörün yeni hâli eskisinin bir sayıyla çarpımıysa ona özvektör deriz. Çarpan sayıya özdeğer denir. A dönüşümü, v vektörü ve λ (lambda) sayısıyla bunu Av = λv diye yazarız. Negatif çarpan oku ters çevirir.",
    worked: [
      "A yatay uzaklığı ikiye katlasın ve yüksekliği korusun. (x, y) noktası (2x, y) olur.",
      "(1, 0) oku (2, 0) olur. Eski okun 2 katı olduğu için özdeğeri 2.",
      "(0, 1) oku hiç değişmez. Özdeğeri 1.",
      "(1, 1) oku (2, 1) olur. Bileşenleri aynı sayıyla çarparak bu sonucu elde edemeyiz. Bu ok özvektör olamaz.",
    ],
    lab: {
      knob: "İlk okun yüksekliği",
      min: -2,
      max: 2,
      start: 1,
      try: "Mavi ok ilk vektörü, yeşil ok sonucu gösteriyor. Boyları farklı olsa da ikisini aynı doğrultuya getir.",
      run: (n) => ({
        result: "(1, " + n + ") → (2, " + n + ")",
        why: n
          ? "Yatay bileşen iki katına çıktı ama yükseklik aynı kaldı. Tek çarpan yok."
          : "Yükseklik sıfır olduğunda onu ikiyle çarpmak da sonucu değiştirmez. Özdeğer 2.",
        art:
          line(80, 100, 398, 100, muted, 2) +
          line(200, 16, 200, 184, muted, 2) +
          arrow(200, 100, 280, 100 - 40 * n, teal) +
          arrow(200, 100, 240, 100 - 40 * n, blue),
      }),
    },
    explore: [
      [
        1,
        "Mavi ok bir sağa, bir yukarı gidiyor. Yeşil ok iki sağa, bir yukarı gidiyor. Yalnız sağa gidiş ikiye katlandığı için eğimleri farklı.",
      ],
      [
        0,
        "İki ok aynı çizgide. Mavi okun hem 1 hem 0 bileşenini ikiyle çarp. (2, 0) tam olarak yeşil ok. Çarpanımız 2.",
      ],
      [
        -1,
        "Oklar aşağı eğildi. Mavi okun iki katı (2, −2) olurdu. Yeşil okun ucu (2, −1) olduğu için bu kez ortak çarpan yok.",
      ],
    ],
    terms: [
      [
        "Özvektör",
        "Dönüşümün yalnızca bir sayıyla çarparak değiştirdiği sıfırdan farklı ok.",
        "eigenvector",
      ],
      [
        "λ",
        "Lambda diye okunur. Özvektörü çarptığımız bu sayıya özdeğer denir. Eksi olursa ok tersine döner.",
        "eigenvalue (lambda)",
      ],
      [
        "Av = λv",
        "v okuna A dönüşümünü uygulamakla aynı oku λ sayısıyla çarpmak aynı sonucu verir.",
        "eigenvalue equation",
      ],
    ],
    uses: "Bir makinenin doğal titreşim biçimleri bir özdeğer problemiyle bulunabilir. Tek bir biçimde parçaların hareket oranları sabit kalır.",
    sources: [mat, la],
  },
  {
    id: "regresyon-kareler",
    title: "Doğrusal regresyon ve en küçük kareler",
    year: 1805,
    when: "1805",
    level: 3,
    history:
      "Legendre, kuyruklu yıldızların yörüngelerini belirlemeye ilişkin kitabında hataların kareleri toplamını küçültme yöntemini yayımladı. Gauss da 1809’da yöntemle ilgili çalışmasını yayımladı.",
    ask: "Bir işin kaç dakika süreceğini dosya sayısından tahmin etmek istiyorsun. Ölçümlerin hepsine uyan tek bir hız yoksa ne yaparsın?",
    idea: "Bir sayıyı başka ölçümlerle tahmin etmeye regresyon denir. Basit bir modelde x dosya için süreyi ax alalım. Burada a dosya başına dakikadır. Gerçek süre ile tahmin arasındaki farkı kareye yükseltirsek artılar ve eksiler birbirini götürmez.",
    worked: [
      "Bir, iki ve üç dosya için 1, 3 ve 7 dakika ölçtük. Başlangıç süresini sıfır kabul ettik.",
      "Kareler toplamı (1 − a)² + (3 − 2a)² + (7 − 3a)² olur.",
      "Çarpımları açıp topla. 14a² − 56a + 59 = 14(a − 2)² + 3.",
      "Gerçek bir sayının karesi sıfırın altına inmez. a = 2 ile en küçük toplam olan 3’e ulaşırız. Dört dosya için tahmin 8 dakika.",
    ],
    lab: {
      knob: "Dosya başına dakika",
      min: 0,
      max: 3,
      start: 1,
      try: "Noktalar kayıtlara, doğru tahmine ait. Kırmızı farkların kareleri toplamını olabildiğince küçült.",
      run: (n) => {
        const time = [1, 3, 7],
          err = time.map((y, i) => y - (i + 1) * n);
        return {
          result: "Kareler toplamı = " + err.reduce((sum, v) => sum + v * v, 0),
          why:
            "Farklar " +
            err.join(", ") +
            ". " +
            (n === 2
              ? "Doğru hiçbir noktaya tam değmeden en iyi uyumu yakaladı."
              : "Kare almak büyük sapmaların etkisini artırır."),
          art:
            ruler(56, 165, 360, 3) +
            line(56, 165, 56, 16, ink, 2) +
            line(56, 165, 416, 165 - 48 * n, blue) +
            dots(3, (i) => {
              const x = 176 + i * 120,
                y = 165 - time[i] * 16;
              return (
                line(x, y, x, 165 - (i + 1) * 16 * n, red, 4) +
                circle(x, y, 7, teal, cream) +
                label(x, 192, i + 1, ink, 17)
              );
            }),
        };
      },
    },
    explore: [
      [
        1,
        "Bir dosyada mavi çizgi noktaya değiyor. Üç dosyada tahmin 3, ölçüm 7 dakika. Bu tek fark bile kareler toplamına 4 × 4 = 16 ekliyor.",
      ],
      [
        2,
        "Mavi çizgi hiçbir noktaya değmiyor. Yine de her tahmin sadece bir dakika yanılıyor. Üç küçük karenin toplamı 1 + 1 + 1 = 3.",
      ],
      [
        3,
        "Mavi çizgi bütün noktaların üstüne çıktı. Tahminler 2, 3 ve 2 dakika fazla. Kareleri topla. 4 + 9 + 4 = 17. Ortadaki ayar daha iyiydi.",
      ],
    ],
    terms: [
      [
        "Regresyon",
        "Ölçümlere bakarak bir sayıyı tahmin edecek kural bulmak. Burada dosya sayısından süreyi tahmin ediyoruz.",
        "regression",
      ],
      [
        "ax",
        "a ile x’in çarpımı. Dosya başına süreyi dosya sayısıyla çarpınca toplam süre tahminini bulursun.",
        "a times x",
      ],
      [
        "Hata",
        "Ölçülen süreden tahmin edilen süreyi çıkarınca kalan fark. Tahmin yüksekse hata eksi çıkar.",
        "residual",
      ],
      [
        "En küçük kareler",
        "Her hatayı kendisiyle çarpıp hepsini topla. Bu toplamın en küçük olduğu kuralı seç.",
        "least squares",
      ],
    ],
    uses: "Başlangıçta programın açılması süre alıyorsa modele sabit bir süre ekle. Elde tutulan yeni kayıtlarda tahmin hatasını yeniden ölç.",
    link: 424,
    sources: [bio("Legendre"), la],
  },
  {
    id: "tekil-deger",
    title: "SVD ile tekil değer ayrışımı",
    year: 1873,
    when: "1873–1874",
    level: 4,
    history:
      "Beltrami ve Jordan, ikişer değişken kümesinin çarpımlarını içeren ifadeleri sadeleştiren çalışmalar yayımladı. Bu çalışmalar bugün SVD kısaltmasıyla anılan ayrışımın tarihindeki erken adımlardandır.",
    ask: "Bir çemberi bir elipse dönüştüren işlemde en belirgin uzama ne yönde? Dar yöndeki ayrıntıyı atarsan ne kaybedersin?",
    idea: "Gerçek bir A matrisi için A = UΣVᵀ. Sağdan başla. Vᵀ uygun dik eksenlere geçer. Üstteki T, satır ve sütunların değiştiğini gösterir. Σ (sigma) her eksende tekil değer denen negatif olmayan bir sayıyla ölçekler. U sonucu çıkış yönlerine yerleştirir.",
    worked: [
      "A, (x, y) noktasını (3x, y) yapsın. Eksenler zaten uygun olduğundan U ve V yönleri değiştirmez.",
      "Birim çemberin yatay yarıçapı 3, dikey yarıçapı 1 olur. Tekil değerler 3 ve 1.",
      "Her birinin karesini topla. 9 + 1 = 10. Sadece büyük olanı korursan bu toplamın %90’ı kalır.",
      "Yaklaşık çıktı (3x, 0) olur. Örneğin (1, 2) girdisinde tam çıktı (3, 2) iken 2 birim dikey ayrıntı kaybolur.",
    ],
    lab: {
      knob: "Küçük tekil değer",
      min: 0,
      max: 3,
      start: 1,
      try: "Kırmızı çizgi, yalnız yatay çarpanı tutan modeli gösteriyor. Küçük değeri büyütüp kaybı incele.",
      run: (n) => ({
        result: "Korunan pay ≈ " + pct(9 / (9 + n * n)),
        why:
          "Tekil değerlerin kareleri toplamı " +
          (9 + n * n) +
          ". İlk yön tek başına 9 taşıyor. " +
          (n
            ? "Dikey ayrıntılar elipsin yüksekliğini oluşturuyor."
            : "Şekil yatay bir çizgiye dönüştü."),
        art:
          circle(85, 100, 29, "none", blue, 3) +
          arrow(145, 100, 193, 100, ink) +
          plot(
            0,
            Math.PI * 2,
            (t) => [336 + 87 * Math.cos(t), 100 + 29 * n * Math.sin(t)],
            teal,
            4,
          ) +
          line(249, 100, 423, 100, red, 4),
      }),
    },
    explore: [
      [
        0,
        "Soldaki çember sağda yatay bir çizgiye dönüştü. Dikey çarpan sıfır. Yalnız yatay çizgiyi saklayınca hiçbir ayrıntı kaybolmuyor.",
      ],
      [
        1,
        "Çizginin üstünde ve altında yeşil kavisler belirdi. Yatay çarpan 3, dikey çarpan 1. Kareleri 9 ve 1. Yatay pay 9/10.",
      ],
      [
        3,
        "İki yönde de üç kat büyüyünce sağda büyük bir çember oluştu. Artık iki yönün katkısı eşit. Yatay çizgi toplamın yarısını koruyor.",
      ],
    ],
    terms: [
      [
        "Tekil değer",
        "Bir dönüşümde özel olarak seçilen yönlerden birindeki uzunluk çarpanı. Sıfırsa o yöndeki uzunluk kaybolur.",
        "singular value",
      ],
      [
        "SVD",
        "Tekil değer ayrışımının kısaltması. Dönüşümü uygun yönleri seçme, uzunlukları değiştirme ve yeni yönlere yerleştirme adımlarına ayırır.",
        "singular value decomposition",
      ],
      [
        "Σ",
        "Büyük sigma harfi. Burada köşegeninde tekil değerleri taşıyan tabloyu gösterir.",
        "singular value matrix",
      ],
      [
        "Korunan pay",
        "Sakladığımız çarpanların kareleri toplamını tüm çarpanların kareleri toplamına böleriz. Bu oran alan ölçmez.",
        "retained fraction",
      ],
    ],
    uses: "Görüntüleri daha az sayıyla yaklaşık saklamak için küçük tekil değerler atılabilir. Küçük bir yazı da bu sırada kaybolabilir. Sonucu gözle incele.",
    sources: [
      [
        "MIT 18.06 · Tekil değer ayrışımı",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/",
      ],
      [
        "Stewart · SVD tarihçesinin kaynakları",
        "https://api.crossref.org/works/10.1137/1035134",
      ],
    ],
  },
  {
    id: "temel-bilesen",
    title: "PCA ile temel bileşen analizi",
    year: 1901,
    when: "1901 ve 1933",
    level: 4,
    history:
      "Pearson, 1901’de noktalara en iyi uyan doğruları ve düzlemleri inceledi. Hotelling 1933’te birden çok ölçümü temel bileşenler aracılığıyla çözümledi.",
    ask: "İki ölçüyü tek bir çizgiye gölge gibi düşüreceksin. Çizgiyi nasıl çevirirsen noktalar birbirinden en iyi ayrılır?",
    idea: "Önce her sütunun ortalamasını o sütundan çıkar. Buna merkezleme denir. Temel bileşen analizi (PCA), gölgelerin varyansını en büyük yapan birim yönü bulur. Merkezlenmiş veri matrisinin SVD işlemindeki en büyük tekil değere karşılık gelen sağ yönü kullanabilirsin.",
    worked: [
      "Ölçümler (1, 1), (2, 2), (3, 3). Her sütunun ortalaması 2. Merkezlenmiş noktalar (−1, −1), (0, 0), (1, 1).",
      "Yatay eksende gölgeler −1, 0 ve 1. Bu üç sayının varyansı (1 + 0 + 1) ÷ 3 = 2/3.",
      "Köşegenin birim yönü (1/√2, 1/√2). İç çarpımla gölgeler −√2, 0, √2. Varyans 4/3.",
      "Bir gölge asıl uzaklıktan daha uzun olamaz. Köşegende hiçbir uzaklık kısalmadığı için en büyük varyansı bulduk.",
    ],
    lab: {
      knob: "15 derecelik dönüş sayısı",
      min: 0,
      max: 6,
      start: 0,
      try: "Çizgiyi birkaç kez çevir. Mavi noktaların yeşil doğru üzerindeki gölgeleri hangi açıda asıllarıyla çakışır?",
      run: (n) => {
        const a = (n * Math.PI) / 12,
          x = Math.cos(a),
          y = Math.sin(a),
          d = x + y;
        return {
          result: 15 * n + "° → varyans ≈ " + fmt((2 * d * d) / 3),
          why:
            n === 3
              ? "45 derecede tüm yayılım korundu. Bu örnekte tek sayı iki ölçümün yerini alabilir."
              : "Kırmızı çizgiler her ölçümden gölgesine olan dik uzaklığı gösterir.",
          art:
            line(
              240 - 88 * x,
              100 + 88 * y,
              240 + 88 * x,
              100 - 88 * y,
              teal,
              3,
            ) +
            dots(3, (i) => {
              const f = 56 * (i - 1),
                X = 240 + f * d * x,
                Y = 100 - f * d * y;
              return (
                line(240 + f, 100 - f, X, Y, red, 2) +
                circle(240 + f, 100 - f, 8, blue) +
                circle(X, Y, 4, gold, ink, 1)
              );
            }),
        };
      },
    },
    explore: [
      [
        0,
        "Üç sarı gölge yatay çizgide. Dıştaki iki mavi noktanın yüksekliğini gölgelerinden göremiyoruz. Aradaki dik çizgiler kaybı gösteriyor.",
      ],
      [
        2,
        "Çizgi 30 derece döndü. Sarı gölgeler birbirinden uzaklaştı ve mavi noktalara yaklaştı. Artık yükseklik de gölgenin yerini etkiliyor.",
      ],
      [
        3,
        "45 derecede çizgi üç mavi noktadan da geçiyor. Sarı gölgeler noktaların tam üstünde. Uzaklıklar kısalmadığı için yayılma en büyük.",
      ],
    ],
    terms: [
      [
        "Merkezleme",
        "Her ölçümden kendi sütununun ortalamasını çıkararak noktaları sıfırın çevresine taşıma.",
        "centering",
      ],
      [
        "Gölge",
        "Noktadan çizgiye en kısa yoldan inince vardığın yer. Buna dik izdüşüm denir.",
        "orthogonal projection",
      ],
      [
        "Varyans",
        "Gölgelerin ortalamadan uzaklıklarını kendileriyle çarpıp bu sonuçların ortalamasını alarak bulduğumuz yayılma ölçüsü.",
        "variance",
      ],
      [
        "PCA",
        "Temel bileşen analizi. Çok sayıda ölçümü daha az sayıyla anlatmak için gölgelerin en fazla yayıldığı yönleri arar.",
        "principal component analysis",
      ],
    ],
    uses: "Bir sensör metreyle, diğeri santimetreyle ölçüyorsa birim seçimi baskın yönü değiştirebilir. Ölçekleri karşılaştırmadan değişkenleri birleştirme.",
    sources: [
      [
        "Jolliffe ve Cadima · PCA",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4792409/",
      ],
      paper("Shlens · PCA", "1404.1100"),
    ],
  },
  {
    id: "gradyan-inisi",
    title: "Optimizasyon ve gradyan inişi",
    year: 1847,
    when: "1847 · Cauchy’nin yöntemi",
    level: 3,
    history:
      "Augustin-Louis Cauchy 1847’de denklem çözmek için en dik iniş yönünden yararlandı. 2011’de Duchi, Hazan ve Singer geçmişteki değişim bilgisine göre her yönde adım büyüklüğünü uyarlayan yöntemler yayımladı. Neden buna gerek duyulduğunu görmek için önce sabit adımlı gradyan inişini deneyelim.",
    ask: "Bir ayarı değiştirdikçe hatanın arttığını veya azaldığını görebiliyorsun. Kaç birim ve hangi yöne gitmelisin?",
    idea: "Bir hedefi en iyi yapan ayarı aramaya optimizasyon denir. Hatayı ölçen sayıya kayıp, ayarlara göre yerel değişim hızlarını gösteren vektöre gradyan deriz. Gradyanı öğrenme hızıyla çarpıp ayarlardan çıkar. Yeterince küçük bir adım, sıfırdan farklı eğimde kaybı düşürür.",
    worked: [
      "Ayarımız x, hedefimiz 2 olsun. Kaybı (x − 2)² ile ölçelim. Tek değişkende gradyan türevtir. Burada 2(x − 2).",
      "x = 0 konumunda kayıp 4, türev −4. Öğrenme hızını 0,25 seç.",
      "Yeni x = 0 − 0,25 × (−4) = 1. Kayıp artık (1 − 2)² = 1.",
      "Yeni türev −2. Bir kez daha ilerle. 1 − 0,25 × (−2) = 1,5. Kayıp 0,25 oldu.",
    ],
    lab: {
      knob: "Öğrenme hızı (yüzde)",
      min: 5,
      max: 100,
      start: 25,
      try: "İlk adımı %50, sonra %100 ile dene. Hangi ayar seni çukurun öbür kenarına taşıdı?",
      run: (n) => {
        const x = (4 * n) / 100,
          l = (x - 2) ** 2;
        return {
          result: "Yeni x = " + fmt(x) + " · Kayıp = " + fmt(l, 4),
          why:
            n === 50
              ? "Bu örnekte en alt noktaya tek adımda ulaştın."
              : n === 100
                ? "Eski kayıp 4, yeni kayıp 4. Bir sonraki adım başladığın yere döndürür."
                : n > 50
                  ? "Dibi geçtin. Kayıp yine de ilk değerden küçük."
                  : "Dibe doğru ilerledin. Sonraki adımda eğimin büyüklüğü daha az olacak.",
          art:
            plot(0, 4, (t) => [54 + 93 * t, 155 - 32 * (t - 2) ** 2], ink) +
            arrow(54, 27, 54 + 93 * x, 155 - 32 * l, blue) +
            circle(54, 27, 7, red) +
            circle(54 + 93 * x, 155 - 32 * l, 8, teal) +
            dots(5, (i) => label(54 + 93 * i, 187, i)),
        };
      },
    },
    explore: [
      [
        25,
        "Soldaki başlangıçta kayıp 4. Eğim −4 olduğu için sağa git. Dördün dörtte biri kadar ilerleyince x = 1 ve kayıp 1 oluyor.",
      ],
      [
        50,
        "Aynı başlangıçtan bu kez dördün yarısı kadar ilerle. Yeşil nokta tam çukurun dibine geldi. Hedef 2’ye varınca kayıp sıfır.",
      ],
      [
        100,
        "Dört birimlik adım seni karşı yamaca taşıdı. Yeşil nokta başlangıçla aynı yükseklikte. Hedefi aştığın için kayıp yine 4.",
      ],
    ],
    terms: [
      [
        "Kayıp",
        "Tahminin hedeften ne kadar uzaklaştığını ölçen sayı. Burada farkın kendisiyle çarpımı.",
        "loss",
      ],
      [
        "Gradyan",
        "Ayarlar biraz değiştiğinde kaybın nasıl değişeceğini gösterir. Tek ayarda bu, eğrinin o noktadaki eğimidir.",
        "gradient",
      ],
      [
        "Öğrenme hızı",
        "Eğimin ne kadarını kullanarak adım atacağını belirleyen çarpan. %25 seçersen dörtte birini kullanırsın.",
        "learning rate",
      ],
    ],
    uses: "Sinir ağlarının kayıp yüzeyinde birçok çukur ve düz bölge olabilir. Yerel adımların her zaman en iyi çözüme ulaşacağına dair genel bir garanti yok.",
    sources: [
      [
        "Gradyan inişinin tarihi · Cauchy ve Hadamard",
        "https://en.wikipedia.org/wiki/Gradient_descent",
      ],
      [
        "Duchi, Hazan ve Singer · Uyarlamalı adımlar",
        "https://jmlr.org/papers/v12/duchi11a.html",
      ],
      ml("Gradyan inişi", "linear-regression/gradient-descent"),
    ],
  },
  {
    id: "algilayici",
    title: "Sınıflandırma ve algılayıcı",
    year: 1958,
    when: "1958",
    level: 3,
    history:
      "Rosenblatt, algılayıcı adını verdiği öğrenme modelini 1958’de bir makalede anlattı. Hatalı bir kararın ardından bağlantı ağırlıklarını değiştirmek, örneklerden karar kuralı öğrenmenin bir yoluydu.",
    ask: "Banttan geçen kutular için iki çıkış var. Kutunun boyunu ve enini ölçüp hangi yola gideceğini seçebilir misin?",
    idea: "Bir girdiye sınıf adı vermeye sınıflandırma denir. Ölçülere özellik, her özelliği çarptığın sayıya ağırlık denir. Algılayıcı bu çarpımları toplar. Puan belirlediğin eşiğe ulaşırsa birinci sınıfı, altında kalırsa ikinci sınıfı seçer.",
    worked: [
      "Boy 3, en 2 olsun. Boyun ağırlığı 2, enin ağırlığı 1. Eşik 9. Puan 2 × 3 + 1 × 2 = 8. Model küçük kutu diyor.",
      "Kutunun aslında büyük olduğunu öğrendik. Basit bir düzeltme için her ağırlığa ilgili ölçünün onda birini ekleyelim ve eşiği sabit tutalım.",
      "Yeni ağırlıklar 2,3 ve 1,2. Puan 2,3 × 3 + 1,2 × 2 = 9,3. Kutu büyük sınıfına geçti.",
      "Diğer kutuların puanları da değişti. Tüm örnekleri yeniden kontrol etmeliyiz.",
    ],
    lab: {
      knob: "Büyük kutu için eşik",
      min: 2,
      max: 10,
      start: 7,
      try: "Küçükler mavi daire, büyükler yeşil kare. Kural, çizgiye değen ve sağında kalanları büyük sayıyor. Hataları sıfırla.",
      run: (n) => {
        const scores = [2, 3, 5, 6, 8, 9],
          wrong = scores.filter((s, i) => s >= n !== i >= 3).length;
        return {
          result: "Yanlış karar sayısı = " + wrong,
          why: wrong
            ? "Kırmızı halkalı kutuların gerçek sınıfı tahminden farklı."
            : "Burada iki grubu tek eşikle ayırabildik. Her veri kümesinde böyle bir eşik bulunmaz.",
          art:
            box(n * 40, 20, 450 - 40 * n, 118, "#c6e6d8") +
            ruler(40, 143, 360, 9) +
            line(n * 40, 14, n * 40, 153, red, 3) +
            dots(10, (i) => label(40 * (i + 1), 180, i + 1, ink, 18)) +
            dots(6, (i) => {
              const x = scores[i] * 40;
              return (
                (scores[i] >= n !== i >= 3
                  ? circle(x, 84, 18, "none", red, 3)
                  : "") +
                (i >= 3
                  ? box(x - 11, 73, 22, 22, teal, 1)
                  : circle(x, 84, 12, blue))
              );
            }),
        };
      },
    },
    explore: [
      [
        5,
        "Çizgideki ve sağındaki kutuları büyük sayıyoruz. 5 puanlı mavi daire küçük bir kutu. Üzerindeki halka bu yanlışı gösteriyor.",
      ],
      [
        6,
        "Çizgi şimdi ilk yeşil kareden geçiyor. 6 puanı da büyük sayınca üç kare ve üç dairenin hepsi doğru gruba girdi.",
      ],
      [
        7,
        "Çizgi sağa gidince 6 puanlı kare solda kaldı. Kutu aynı kutu. Yalnız kural değiştiği için şimdi küçük diye ayrılıyor.",
      ],
    ],
    terms: [
      [
        "Özellik",
        "Bir kutudan aldığımız ölçü. Burada en ve boy iki ayrı özellik.",
        "feature",
      ],
      [
        "Ağırlık",
        "Bir ölçünün puana katkısını belirleyen çarpan. Ağırlığı 2 olan bir ölçü bir birim artınca puan iki artar.",
        "weight",
      ],
      [
        "Eşik",
        "Büyük kutu demek için gereken en az puan. Çizginin tam üstü de bu koşulu karşılıyor.",
        "threshold",
      ],
      [
        "Algılayıcı",
        "Ölçüleri kendi ağırlıklarıyla çarpıp toplar. Sonra bu puanı eşikle karşılaştırarak iki gruptan birini seçer.",
        "perceptron",
      ],
    ],
    uses: "Tek doğruyla ayrılamayan şekilleri tanımak için ara katmanlar ve doğrusal olmayan işlemler gerekir. İki girdiden yalnız biri açıkken çalışan bir anahtar bunun basit örneğidir.",
    sources: [
      [
        "Cornell · Algılayıcı",
        "https://www.cs.cornell.edu/courses/cs4780/2018fa/lectures/lecturenote03.html",
      ],
      [
        "Rosenblatt · 1958 kaydı",
        "https://api.crossref.org/works/10.1037/h0042519",
      ],
    ],
  },
  {
    id: "geri-yayilim",
    title: "Sinir ağlarında geri yayılım",
    year: 1986,
    when: "1986",
    level: 3,
    history:
      "Rumelhart, Hinton ve Williams, 1986’da çok katmanlı ağların geri yayılımla yararlı ara temsiller öğrenebildiğini gösterdi. Zincir kuralına dayanan bu yöntemin daha eski öncülleri de vardı.",
    ask: "Bir sayıyı iki ayrı düğme art arda büyütüyor. Sondaki hata için ilk düğmenin etkisini nasıl hesaplarsın?",
    idea: "Önce ağın katmanlarından ileri giderek ara değerleri ve son kaybı bul. Sonra geriye giderken her işlemdeki yerel değişim hızlarını çarp. Bu zincir kuralıdır. Bir ayar farklı yollardan sonucu etkiliyorsa o yolların katkılarını topla.",
    worked: [
      "Girdi 2. Ayarlanabilir ağırlığa w diyelim. Ara değer h = 2w. Çıktı y = 3h. Hedef 4, kayıp (y − 4)².",
      "w = 1 için h = 2, y = 6 ve kayıp 4.",
      "Çıktıya göre kaybın türevi 2(y − 4) = 4. Ara değere göre çıktının türevi 3. Ağırlığa göre ara değerin türevi 2.",
      "Geriye çarp. Kayıp w’ye göre 4 × 3 × 2 = 24 hızında artıyor. w’yi biraz azalt.",
      "Örneğin w = 0,9 yapınca y = 5,4. Kayıp 1,4² = 1,96 oldu.",
    ],
    lab: {
      knob: "Ağırlık w",
      min: -1,
      max: 3,
      start: 1,
      try: "Önce üst sırayı soldan sağa oku. Altta yerel türevleri sağdan sola izle. w sıfırken ilk sayı neden negatif?",
      run: (n) => {
        const y = 6 * n,
          d = 2 * (y - 4);
        return {
          result: "Kayıp türevi = " + d + " × 3 × 2 = " + 6 * d,
          why:
            d < 0
              ? "Tahmin hedefin altında. w’yi biraz büyütmek kaybı düşürür."
              : "Tahmin hedefin üzerinde. w’yi biraz küçültmek kaybı düşürür.",
          art: dots(4, (i) => {
            const x = 57 + 122 * i;
            return (
              label(x, 30, ["w", "h", "y", "Kayıp"][i]) +
              box(x - 40, 42, 80, 52, teal) +
              label(x, 76, [n, 2 * n, y, (y - 4) ** 2][i], cream, 23) +
              (i === 3
                ? ""
                : arrow(x + 46, 68, x + 76, 68, ink) +
                  arrow(x + 122, 131, x, 131, red) +
                  label(x + 61, 170, "× (" + [2, 3, d][i] + ")", red, 18))
            );
          }),
        };
      },
    },
    explore: [
      [
        0,
        "Üst sırada w, h ve y sıfır. Hedef 4 olduğu için kayıp 16. Altta sağdan sola −8 × 3 × 2 = −48. Eksi işareti w’yi biraz artırmayı önerir.",
      ],
      [
        1,
        "Üst sırayı izle. 1 önce 2, sonra 6 oldu. Hedefi iki aştık. Kayıp 4’e indi. Alttaki çarpım artık pozitif. w’yi biraz küçült.",
      ],
      [
        2,
        "Bu kez çıktı 12. Hedefi sekiz aştığımız için kayıp 64. Geriye doğru 16 × 3 × 2 = 96. Kayıp, w’deki küçük değişime daha duyarlı.",
      ],
    ],
    terms: [
      [
        "w, h, y",
        "w ayarlanan çarpan, h ilk işlemin sonucu, y son tahmin. Burada h = 2 × w ve y = 3 × h.",
        "weight, hidden value, output",
      ],
      [
        "Türev",
        "Bir sayıyı çok az artırırsan sonucun hangi yönde ve ne hızla değişeceğini anlatır.",
        "derivative",
      ],
      [
        "Zincir kuralı",
        "Bir işlem ötekini besliyorsa yol boyunca değişim hızlarını çarpıp ilk ayarın sonucu nasıl etkilediğini bulursun.",
        "chain rule",
      ],
      [
        "Geri yayılım",
        "Çıktıdan geriye giderek her ayarın kayıptaki etkisini hesaplama yöntemi. Birden çok yol varsa etkilerini toplarsın.",
        "backpropagation",
      ],
    ],
    uses: "Geri yayılım türevleri hesaplar. Öğrenme algoritması bu türevlerden yararlanarak ağırlıkları değiştirir. Örnekte doğrusal katmanlarla başladık, aynı kural türevlenebilir eğrilere de uygulanır.",
    sources: [
      [
        "Rumelhart, Hinton ve Williams · 1986",
        "https://www.nature.com/articles/323533a0",
      ],
      ml("Gradyan inişi", "linear-regression/gradient-descent"),
    ],
  },
  {
    id: "softmax",
    title: "Softmax ile puandan olasılığa",
    year: 2013,
    when: "2013 · Sözcük modelleri",
    level: 3,
    history:
      "Mikolov ve çalışma arkadaşları, bir sözcüğün çevresindeki sözcükleri tahmin eden modellerini anlatırken softmax hesabının büyük sözlüklerde getirdiği maliyeti tartıştı. Daha az işlem gerektiren eğitim yöntemlerini incelediler.",
    ask: "Bir model sıradaki kelime için bazen negatif bile olabilen puanlar verdi. Nasıl toplamı bire eşit, pozitif paylar oluşturursun?",
    idea: "Her puanı doğal logaritmanın tabanı olan e sayısının üssü yap. e yaklaşık 2,718’dir. Negatif üsler bile pozitif sonuç verir. Her sonucu bütün sonuçların toplamına böldüğünde softmax olasılıklarını elde edersin.",
    worked: [
      "İki adayın puanları 1 ve 0 olsun. Üsler e¹ ≈ 2,718 ve e⁰ = 1 verir.",
      "Toplam 3,718 civarı. Birinci pay 2,718 ÷ 3,718 ≈ %73,1. İkinci pay 1 ÷ 3,718 ≈ %26,9.",
      "İki puana da 5 ekleseydik tüm paylar ve payda aynı e⁵ çarpanını alırdı. Bu çarpan sadeleşir. Paylar değişmez.",
    ],
    lab: {
      knob: "İlk adayın puanı",
      min: -4,
      max: 4,
      start: 1,
      try: "İkinci puan sabit ve sıfır. İlkini sıfıra, sonra eksi ikiye getir. İki payın toplamını kontrol et.",
      run: (n) => ({
        result: "İlk adayın payı ≈ " + pct(Math.exp(n) / (1 + Math.exp(n))),
        why:
          "İlk ağırlık " +
          fmt(Math.exp(n)) +
          ", ikincisi 1. " +
          (n
            ? "Büyük puan daha fazla pay alıyor."
            : "İki ağırlık eşit, paylar yarı yarıya."),
        art: weightBar(Math.exp(n), 1, "İlk puan · " + n, "İkinci puan · 0"),
      }),
    },
    explore: [
      [
        0,
        "İki adayın da puanı sıfır. İkisinin ağırlığı da 1 olduğu için yeşil ve mavi bölümler çubuğu tam ortadan paylaşıyor.",
      ],
      [
        1,
        "İlk puan bir arttı. İlk ağırlık yaklaşık 2,718 oldu. Toplam 3,718’e bölünce yeşil pay yaklaşık %73’e çıktı.",
      ],
      [
        -1,
        "İlk puan şimdi diğerinden bir eksik. Yeşil bölüm yaklaşık %27’ye düştü. Puan eksi olsa da ağırlık sıfırdan büyük.",
      ],
    ],
    terms: [
      [
        "Puan",
        "Modelin bir aday için hesapladığı sayı. Doğrudan yüzde olarak okunmaz.",
        "logit",
      ],
      [
        "e",
        "Yaklaşık 2,718 değerindeki sayı. e⁰ = 1 olur. e⁻¹ ise birin e’ye bölümüdür.",
        "Euler’s number",
      ],
      [
        "Softmax",
        "Her puanı e’nin üssü yapıp bir ağırlık bul. Her ağırlığı tüm ağırlıkların toplamına böl. Böylece payların toplamı 1 olur.",
        "softmax",
      ],
    ],
    uses: "Çok büyük puanlar sayısal taşmaya yol açabilir. Hesaptan önce her puandan en büyüğünü çıkarmak sonucu korur. Yüksek model olasılığı tek başına doğruluk kanıtı değildir.",
    sources: [
      paper("Mikolov ve arkadaşları · Sözcükler", "1310.4546"),
      ml("Çok sınıflı tahmin", "neural-networks/multi-class"),
    ],
  },
  {
    id: "dikkat-mekanizmasi",
    title: "Transformer ve dikkat hesabı",
    year: 2017,
    when: "2017",
    level: 4,
    history:
      "Vaswani ve ekibi, 2017’de Transformer mimarisini tanıttı. Çeviride dizinin farklı konumları arasındaki ilişkileri dikkat işlemleriyle kurdular. Çalışma birden fazla dikkat hesabını paralel kullandı.",
    ask: "“Bardağı kutuya koydum. Sonra onu kırdım.” Bir model, “onu” sözcüğünü işlerken bardak ve kutudan gelen bilgileri hangi oranlarda birleştirir?",
    idea: "Her sözcük parçasından üç vektör üret. Sorgu arananı, anahtar karşılaştırma bilgisini, değer aktarılacak içeriği taşır. Sorgu ile her anahtarın iç çarpımını al. Puanları anahtar boyutunun kareköküne böl, softmax ile paylaştır. Değerleri bu paylarla çarp ve topla.",
    worked: [
      "Tek sayı kullanan küçük bir örnekte sorgu 1, anahtarlar 1 ve 0 olsun. Tek boyutun karekökü 1’dir.",
      "Puanlar 1 × 1 ÷ 1 = 1 ve 1 × 0 ÷ 1 = 0. Softmax payları yaklaşık 0,731 ve 0,269.",
      "Aktarılacak değerler 6 ve 2 olsun. Birleşik sonuç 0,731 × 6 + 0,269 × 2 ≈ 4,924.",
      "Bu sayı, yeni temsilin bir bileşeni. Yüksek dikkat payı tek başına zamirin neyi gösterdiğini kanıtlamaz.",
    ],
    lab: {
      knob: "Sorgu değeri",
      min: -4,
      max: 4,
      start: 1,
      try: "Sorguyu sıfırla. Sonra işaretini değiştir. Çıktı 2’ye mi, 6’ya mı yaklaştı?",
      run: (n) => {
        const e = Math.exp(n),
          a = e / (e + 1);
        return {
          result: "Birleşik değer ≈ " + fmt(2 + 4 * a),
          why:
            "Anahtarlar yine 1 ve 0. Puanlar " +
            n +
            " ve 0. " +
            (n
              ? "Büyük payı alan değerin etkisi daha fazla."
              : "İki değer eşit pay aldı. Ortalamaları 4."),
          art: weightBar(e, 1, "Bardak · 6", "Kutu · 2"),
        };
      },
    },
    explore: [
      [
        0,
        "İki anahtarı da sıfırla çarpınca iki puan da sıfır. Bardak ve kutu eşit yer kaplıyor. 6 ile 2’nin ortalaması 4.",
      ],
      [
        1,
        "Bardağın puanı 1, kutununki 0 oldu. Yeşil bölüm artık daha geniş. Bardaktan gelen 6 daha etkili olduğu için sonuç 4’ü geçti.",
      ],
      [
        -1,
        "Kutu 0 puanda kaldı. Bardak −1’e inince kutunun mavi payı büyüdü. Bu kez sonuç yaklaşık 3,076 ile kutunun değeri 2’ye yaklaştı.",
      ],
    ],
    terms: [
      [
        "Sorgu",
        "Modelin bir sözcüğü işlerken diğerlerinde ne aradığını sayılarla anlatan bilgi. Bu deneyde tek sayıyı sen değiştiriyorsun.",
        "query",
      ],
      [
        "Anahtar",
        "Sorguyla karşılaştırılan bilgi. Burada bardak için 1, kutu için 0 seçtik.",
        "key",
      ],
      [
        "Değer",
        "Sonuca aktarılacak bilgi. Bardak 6, kutu 2 getiriyor. Her birinden ne kadar alacağımızı dikkat payı belirliyor.",
        "value",
      ],
      [
        "Dikkat",
        "Sorguyla anahtarların uyumuna göre bilgi paylarını hesaplayıp değerleri bu paylarla birleştiren işlem.",
        "attention",
      ],
    ],
    uses: "Uzun bir metinde her konumu her konumla karşılaştıran tam dikkat, uzunluk iki katına çıkınca dört kat çok puan hesaplar. Bu maliyet, uzun bağlamlı model tasarımını etkiler.",
    sources: [paper("Vaswani ve arkadaşları · Transformer", "1706.03762")],
    link: 467,
  },
  {
    id: "uretim-difuzyon",
    title: "Üretken modeller ve difüzyon",
    year: 2020,
    when: "2020",
    level: 4,
    history:
      "Ho, Jain ve Abbeel, 2020’de görüntü üretimi için adım adım gürültü gideren olasılıksal difüzyon modellerini inceledi. Gürültü tahminiyle eğitilen bir ağın ayrıntılı görüntüler üretebildiğini gösterdiler.",
    ask: "Bir resmi rastgele beneklerle karıştırdık. Beneklerin ne kadarını temizleyebileceğini bir bilgisayara nasıl öğretebilirsin?",
    idea: "Görüntüyü küçük renk hücrelerine, yani piksellere ayır. Eğitimde bilinen bir resimle rastgele gürültüyü karıştır. Model, karışımı ve adım numarasını görerek eklenen gürültüyü tahmin etsin. Tahmin hatasının karesini küçültmek öğrenmeye yardım eder.",
    worked: [
      "Tek pikselde temiz değer x, gürültü z olsun. Bir adımda 0,8x + 0,6z karışımını gözle. Katsayı kareleri toplamı 1.",
      "x = 1, z = 0,5 için gözlem 0,8 + 0,3 = 1,1.",
      "Model gürültüyü 0,4 tahmin ettiyse hata karesi (0,4 − 0,5)² = 0,01.",
      "Temiz değer için tahmin (1,1 − 0,6 × 0,4) ÷ 0,8 = 1,075. Gürültü tam bilinseydi sonuç 1 olurdu.",
    ],
    lab: {
      knob: "Gürültü katsayısı (onda bir)",
      min: 0,
      max: 10,
      start: 6,
      try: "Gürültüyü en yükseğe çıkarıp yeniden azalt. Sağdaki hücrelerde soldaki şekli ne zaman ayırt edebiliyorsun?",
      run: (n) => {
        const b = n / 10,
          a = Math.sqrt(1 - b * b),
          shape = ["00100", "01110", "10101", "00100", "00100"];
        const pix = (x: number, y: number, v: number) => {
          const g = Math.round(Math.max(0, Math.min(255, 128 + v * 104)));
          return box(x, y, 31, 31, "rgb(" + g + "," + g + "," + g + ")", 2);
        };
        return {
          result: "Karışım ≈ " + fmt(a) + " × şekil + " + fmt(b) + " × gürültü",
          why:
            n === 10
              ? "Şeklin katkısı sıfır oldu. Tek gözlemden bu şekli geri çıkarmak mümkün değil."
              : "Soldaki şekil aynı sabit gürültü örneğiyle karışıyor. Bu çizim karıştırma adımını gösteriyor. Eğitilmiş ağ çalışmıyor.",
          art:
            dots(25, (i) => {
              const x = 34 + (i % 5) * 33,
                y = 18 + Math.floor(i / 5) * 33,
                v = shape[Math.floor(i / 5)][i % 5] === "1" ? -1 : 1;
              const noise =
                Math.sqrt(-2 * Math.log((((i * 19 + 4) % 31) + 1) / 32)) *
                Math.cos(i * 21.29);
              return pix(x, y, v) + pix(x + 248, y, a * v + b * noise);
            }) + arrow(214, 100, 266, 100, teal),
        };
      },
    },
    explore: [
      [
        0,
        "Soldaki yukarı bakan okun koyu karelerini izle. Gürültüyü sıfırla çarptığımız için sağda da aynı kareler koyu.",
      ],
      [
        6,
        "Sağda benekler belirdi. Her karede şeklin değerini 0,8 ile, gürültüyü 0,6 ile çarpıp topladık. Artık aynı renkteki kareler farklı.",
      ],
      [
        10,
        "Şeklin çarpanı sıfır oldu. Sağda yalnız gürültü var. Solda başka bir resim kullansaydık da sağdaki desen aynı kalırdı.",
      ],
    ],
    terms: [
      [
        "Piksel",
        "Resmi oluşturan küçük renk hücresi. Buradaki her resimde beş sırada beşer hücre var.",
        "pixel",
      ],
      [
        "Gürültü",
        "Resme karıştırılan rastgele değerler. Değişimi karşılaştırabilmen için her adımda aynı gürültü örneğini kullanıyoruz.",
        "noise",
      ],
      [
        "Katsayı",
        "Bir değeri toplama katmadan önce çarptığımız sayı. Örneğin gürültü ayarı 6 ise katsayısı 6/10 olur.",
        "coefficient",
      ],
      [
        "Difüzyon modeli",
        "Resimlere farklı düzeylerde gürültü ekleyip bunu tahmin etmeyi öğrenen model. Ters adımlarla yeni resimler üretebilir.",
        "diffusion model",
      ],
    ],
    uses: "Üretimde rastgele gürültüden başla. Ağın öğrendiği tahminlerle birçok küçük ters adım uygula. Aynı koşullardan farklı örnekler doğabilir. İnandırıcı bir görüntü tarihsel kanıt sayılmaz.",
    sources: [paper("Ho, Jain ve Abbeel · Difüzyon modelleri", "2006.11239")],
  },
  {
    id: "modeli-degerlendir",
    title: "Yapay zekâyı yeni verilerle değerlendir",
    year: 2020,
    when: "2020–2025",
    level: 3,
    history:
      "Hendrycks ve ekibi, 2020’de 57 alandan sorularla MMLU adlı değerlendirmeyi sundu. 2025’te DeepSeek-R1 raporu da farklı görevlerde ayrı sonuçlar verdi. Hangi soruların seçildiği ve puanın nasıl hesaplandığı önemlidir.",
    ask: "Yüz mesajdan yalnız beşi istenmeyen posta. Her mesajı temiz sayan bir program %95 doğrulukla övünebilir. Tek bir istenmeyen mesajı yakaladı mı?",
    idea: "Doğruluk, tüm kararlar içinde doğru olanların payıdır. Kesinlik, işaretlediklerinin ne kadarının gerçekten istenmeyen mesaj olduğunu gösterir. Duyarlılık, tüm istenmeyenlerin ne kadarını yakaladığındır. Bu ölçüler farklı hataları görünür kılar.",
    worked: [
      "Beş istenmeyen mesajdan dördünü yakala. İki temiz mesajı da yanlış işaretle.",
      "95 temiz mesajın 93’ünü doğru tanıdın. Doğruluk (93 + 4) ÷ 100 = %97.",
      "Altı işaretin dördü doğru. Kesinlik 4/6 ≈ %66,7. Duyarlılık 4/5 = %80.",
      "Hiç işaret koymayan ilk sistemin duyarlılığı sıfırdı. Kesinliği hesaplanamaz çünkü payda sıfırdır.",
    ],
    lab: {
      knob: "Filtrenin hassasiyet ayarı",
      min: 0,
      max: 5,
      start: 3,
      try: "Bu örnek veride tüm istenmeyenleri yakalayan iki ayarı karşılaştır. Kaç temiz mesajı da engelledin?",
      run: (n) => {
        const found = [0, 1, 3, 4, 5, 5][n],
          miss = [0, 0, 1, 2, 4, 12][n],
          flags = found + miss;
        return {
          result:
            "Kesinlik " +
            (flags ? pct(found / flags) : "tanımsız") +
            " · Duyarlılık " +
            pct(found / 5),
          why:
            "Üstte 5 istenmeyen, altta 95 temiz mesaj var. Halkalılar işaretlendi. " +
            miss +
            " temiz mesaj engellendi. Doğruluk %" +
            (95 + found - miss) +
            ".",
          art:
            dots(
              5,
              (i) =>
                circle(112 + i * 64, 28, 13, red) +
                (i < found ? circle(112 + i * 64, 28, 19, "none", ink, 3) : ""),
            ) +
            line(30, 55, 450, 55, muted, 2) +
            dots(95, (i) => {
              const x = 42 + (i % 19) * 22,
                y = 75 + Math.floor(i / 19) * 25;
              return (
                circle(x, y, 7, teal) +
                (i < miss ? circle(x, y, 10, "none", ink, 2) : "")
              );
            }),
        };
      },
    },
    explore: [
      [
        0,
        "Hiç halka yok. Filtre tüm mesajları geçirdi. 95 temiz mesajı doğru tanıdığı için doğruluk %95. Oysa beş istenmeyen mesajı da kaçırdı.",
      ],
      [
        4,
        "Üstteki beş mesajı da halkalar sardı. Duyarlılık %100. Altta dört temiz mesaj da işaretlendiği için dokuz işaretin yalnız beşi doğru.",
      ],
      [
        5,
        "Üstte yine beş halka var. Altta ise sayı 4’ten 12’ye çıktı. Filtre aynı beş mesajı yakalarken sekiz temiz mesaj daha engelledi.",
      ],
    ],
    terms: [
      [
        "Doğruluk",
        "Doğru karar sayısının bütün mesajların sayısına oranı. Burada her doğru karar yüzde bir eder.",
        "accuracy",
      ],
      [
        "Kesinlik",
        "Halka konan mesajların ne kadarının gerçekten istenmeyen mesaj olduğu. Hiç halka yoksa bu oran hesaplanamaz.",
        "precision",
      ],
      [
        "Duyarlılık",
        "Gerçekten istenmeyen beş mesajın ne kadarını yakaladığımız. Üstteki her halka bu oranı 20 yüzde puanı yükseltir.",
        "recall (sensitivity)",
      ],
    ],
    uses: "Modeli eğitim örnekleriyle kur, ayarları ayrı doğrulama verisiyle seç, son testi daha önce kullanılmamış örneklerle yap. Üretken modelde doğru yanıt, dayanak ve farklı dillerdeki hataları ayrı denetle.",
    sources: [
      paper("Hendrycks ve arkadaşları · MMLU", "2009.03300"),
      paper("DeepSeek-R1 · Değerlendirmeler", "2501.12948"),
      ml("Değerlendirme ölçüleri", "classification/accuracy-precision-recall"),
      ml("Veriyi ayırma", "overfitting/dividing-datasets"),
    ],
  },
];
