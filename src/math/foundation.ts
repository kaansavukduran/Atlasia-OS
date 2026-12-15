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

const history = (slug: string, name: string): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/HistTopics/" + slug + "/",
];
const bio = (name: string): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + name + "/",
];
const smith: Source = [
  "Smithsonian · Ishango kemiği",
  "https://humanorigins.si.edu/evidence/behavior/recording-information/ishango-bone",
];
const met: Source = [
  "The Met · Arpa dağıtım tableti",
  "https://www.metmuseum.org/art/collection/search/329081",
];
const egypt = history("Egyptian_papyri", "Mısır papirüslerindeki örnekler");
const dates = history("Egyptian_mathematics", "Eski Mısır matematiği");
const china = history("Nine_chapters", "Matematik Sanatı Üzerine Dokuz Bölüm");
const babylon = history("Babylonian_mathematics", "Babil matematiği");
const numbers = history("Indian_numerals", "Hint rakamları");
const primes = history("Prime_numbers", "Asal sayılar");
const rhind = {
  year: -1600,
  when: "MÖ 17. veya 16. yüzyıl",
  sources: [egypt, dates],
};
const nine = { year: -200, when: "Yaklaşık MÖ 200 – MS 50", sources: [china] };
const names = [
  "sıfır",
  "bir",
  "iki",
  "üç",
  "dört",
  "beş",
  "altı",
  "yedi",
  "sekiz",
  "dokuz",
  "on",
];
const bead = (x: number, y: number, c = teal, r = 15) =>
  circle(x, y + 1, r, c, ink) +
  circle(x - r * 0.3, y - r * 0.28, r * 0.2, "#fff4dbb3");
const jar = (x: number, y: number) =>
  path(`M${x - 23} ${y}q3 24 23 24t23-24Z`, ink, 2, red) +
  `<ellipse cx="${x}" cy="${y}" rx="23" ry="7" fill="${gold}" stroke="${ink}" stroke-width="2"/>`;
const row = (
  n: number,
  x: number,
  y: number,
  gap: number,
  draw: (cx: number, cy: number, i: number) => string,
) => dots(n, (i) => draw(x + i * gap, y, i));
const strip = (
  x: number,
  y: number,
  w: number,
  h: number,
  total: number,
  filled: number,
  color = teal,
) =>
  box(x, y, w, h, pale, 0) +
  box(x, y, (w * filled) / total, h, color, 0) +
  dots(total - 1, (i) =>
    line(
      x + (w * (i + 1)) / total,
      y,
      x + (w * (i + 1)) / total,
      y + h,
      cream,
      2,
    ),
  ) +
  box(x, y, w, h, "none", 1, ink);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const mark = (x: number, y: number) =>
  line(x - 4, y + 14, x + 4, y - 14, ink, 5);

// Keep these in learning order. Each year refers to a surviving record or
// publication, not a conjectured date of discovery.
export const foundation: Topic[] = [
  {
    id: "ilk-es",
    title: "Saymadan başla · Her kâseye bir taş",
    level: 1,
    year: -23000,
    when: "Taş Devri · yaklaşık 25 bin yıl önce",
    history:
      "Bugünkü Kongo Demokratik Cumhuriyeti’nde bulunan Ishango kemiğinin üzerinde küçük kesikler var. Kimin neyi izlediğini bilmiyoruz. Taşlarla benzer bir hatırlama yolu deneyelim.",
    ask: "Dere kenarındaki kâselere taş bırakacağız. Taşların yetip yetmediğini saymadan nasıl görürüz?",
    idea: "Kâse küçük bir kaptır. Her kabın karşısına bir taş koy. Bir kabı bir taşla buluşturmaya eşleme diyelim.",
    worked: [
      "Bir kâseye bir taş ver. Bu taşı başka kâseye verme.",
      "Boş kalan her kâseye de bir taş ver.",
      "Taşlar tükendiğinde hâlâ boş bir kâse varsa daha çok taş gerekir.",
    ],
    lab: {
      knob: "Taşlar",
      min: 1,
      max: 5,
      start: 2,
      try: "Artıya (+) dokun. Bir taş daha gelsin. Boş kâse kaldı mı?",
      run: (n) => ({
        result:
          n < 3
            ? "Boş kâse var"
            : n === 3
              ? "Her kâsenin bir taşı var"
              : "Taş arttı",
        why:
          n < 3
            ? "Taşlar bitti ama bütün kâseler eş bulamadı."
            : n === 3
              ? "Her çizginin ucunda bir taş ve bir kâse var. Hiçbiri artmadı."
              : "Son taşın altında kâse yok. Kâselere yetecek kadar taşımız var, hatta fazla.",
        art:
          row(Math.min(n, 3), 74, 0, 83, (x) => line(x, 70, x, 121, teal, 4)) +
          row(
            3,
            74,
            132,
            83,
            (x, y, i) =>
              jar(x, y) + (i >= n ? circle(x, y + 9, 33, "none", red, 3) : ""),
          ) +
          row(n, 74, 48, 83, (x, y) => bead(x, y, teal, 21)),
      }),
    },
    quiz: [
      "Bütün taşları birer kâseyle eşledin. Bir kâse boş kaldı. Ne yaparsın?",
      "Bir taş getiririm.",
      "Bir taşı atarım.",
      "Kâseleri aralarım.",
      "Bir taş daha getirirsen boşta kalan kâseye de bir eş bulursun.",
    ],
    uses: "Her yolcuya ayrı koltuk veren bir program da aynı koltuğu iki yolcuya vermemek için eşleri saklar.",
    sources: [smith],
    link: 388,
  },
  {
    id: "ilk-iz",
    title: "Çetele · Her taş için bir çizgi",
    level: 1,
    year: -23000,
    when: "Taş Devri · yaklaşık 25 bin yıl önce",
    history:
      "Ishango kemiğinin üzerinde üç sıra çentik görülüyor. Her çentiğin bir nesneyi gösterdiği fikri olası bir yorum. Aşağıdaki oyunda bu kuralı biz seçiyoruz.",
    ask: "Arkadaşın taşları götürdü. Geri getirdiğinde eksik olup olmadığını nasıl anlarsın?",
    idea: "Her taşın yanına küçük bir çizgi çiz. Bu çizgilerin oluşturduğu kayda çetele denir. Taşları kaldırınca çizgiler kalır.",
    worked: [
      "Bir taşı gör, bir çizgi çek. Taşı başka bir kaba koy.",
      "Aynı taşı yeniden işaretleme. Bütün taşlara birer çizgi düşene kadar sürdür.",
      "Taşlar dönünce her çizginin önüne bir taş koy. Boş bir çizgi, eksik bir taş demektir.",
    ],
    lab: {
      knob: "Geri gelen taşlar",
      min: 0,
      max: 6,
      start: 4,
      try: "Taşları azalt. Çizgilere bakarak hepsini geri getir.",
      run: (n) => ({
        result:
          n === 5
            ? "Kayıtla aynı"
            : n < 5
              ? "Eşini bekleyen çizgi var"
              : "Çizgiden fazla taş var",
        why:
          n === 5
            ? "Her çizgi bir taşla buluştu. Kaç taşın geldiğini biliyoruz. Hangi taşların geldiği ise kayıtta görünmüyor."
            : n < 5
              ? "Her boş çizgi bir taşın hâlâ dışarıda olduğunu söylüyor."
              : "Son taşın çizgisi yok. Giderken tuttuğumuz kayıttan fazla taş geldi.",
        art:
          box(23, 25, 365, 64, "#dfb079", 28, "#825b32") +
          row(5, 59, 56, 73, mark) +
          row(5, 59, 140, 73, (x, y) => circle(x, y, 23, "none", muted)) +
          row(n, 59, 140, 73, (x, y) => bead(x, y, teal, 19)),
      }),
    },
    quiz: [
      "Bir taşın yanına dalgınlıkla iki çizgi koydun. Ne olur?",
      "Kayıt fazla gösterir.",
      "Kayıt eksik gösterir.",
      "Kayıt aynı kalır.",
      "Aynı taşı iki kez işaretlediğinde son çizginin karşısına koyacak taş bulamazsın.",
    ],
    uses: "Ekrana her dokunuşta tek bir iz tutulmalı. Bir dokunuşu iki kere kaydetmek sonucu şişirir.",
    sources: [smith],
    link: 397,
  },
  {
    id: "rakamlar",
    title: "Sayı adları ve 0’dan 9’a rakamlar",
    level: 1,
    year: -250,
    when: "Yaklaşık MÖ 250 · Brahmi işaretleri",
    history:
      "Hindistan’daki Brahmi işaretleri, kullandığımız rakamların tarihindeki bir durak. Şekiller yüzyıllar boyunca değişti. Sıfırın bugünkü görevi daha sonra gelişti.",
    ask: "Her taş için kâğıda yeni bir çizgi çekmeden, kaç taş gördüğünü nasıl söylersin?",
    idea: "Kaç tane olduğunu bir sayıyla söyleriz. Sayıyı yazarken çizdiğimiz işarete rakam deriz. Bir taşı bir kez göster ve sıradaki adı söyle. Son söylediğin ad bütün taşların sayısını anlatır.",
    worked: [
      "Kap boşsa sıfır yaz. İşareti 0.",
      "Bir taş koy ve “bir” diye seslen. İşareti 1. Bir taş daha koy. İki (2). Bir tane daha. Üç (3).",
      "Birer taş daha koyarak dört (4), beş (5) ve altıya (6) ulaş.",
      "Devam et. Yedi (7), sekiz (8), dokuz (9). Şimdi tersten birer taş kaldır.",
    ],
    lab: {
      knob: "Taş sayısı",
      min: 0,
      max: 9,
      start: 0,
      try: "Boş tepsiye birer taş ekle. Her defasında yeni adı sesli söyle.",
      run: (n) => ({
        result: n + " · " + names[n],
        why: n
          ? "Son taşı da sayınca " +
            names[n] +
            " diyoruz. Bu, tepsideki tüm taşların sayısı."
          : "Tepsi boş. Hiç taş olmadığını sıfırla gösteriyoruz.",
        art:
          box(36, 14, 195, 172, "#f1dfb9", 20, muted) +
          dots(n, (i) =>
            bead(73 + (i % 3) * 60, 48 + Math.floor(i / 3) * 52, teal, 20),
          ) +
          label(355, 102, n, ink, 84) +
          label(355, 163, names[n], blue, 28),
      }),
    },
    quiz: [
      "Bir, iki, üç, dört diye her taşı bir kez saydın. Hangi rakamı yazarsın?",
      "4",
      "3",
      "5",
      "Son söylediğin ad dört. Dördü 4 işaretiyle gösterirsin.",
    ],
    uses: "Bir bilgisayar ekranına aynı sayıyı taş resimleriyle, bir rakamla ya da bir sözcükle çizebiliriz.",
    sources: [numbers, history("Zero", "Sıfırın gelişimi")],
    link: 391,
  },
  {
    id: "siralama",
    title: "Az, çok ve eşit · Sayıları sırala",
    level: 1,
    year: -3100,
    when: "Yaklaşık MÖ 3100–2900",
    history:
      "Mezopotamya’da kil üzerine basılan işaretler, örneğin dağıtılan arpa miktarını kaydetmeye yaradı. Böyle kayıtları karşılaştırabiliriz. Deneydeki işaretler günümüzden.",
    ask: "İki tabakta erik var. Hangisinde daha çok? Tabakları azdan çoğa dizebilir misin?",
    idea: "Erikleri karşılıklı eşle. Artan hangi taraftaysa o tarafta daha çok var. İki miktar aynıysa araya = yazıp eşit deriz. Büyüklük işaretinin açık ağzı büyük sayıya, sivri ucu küçük sayıya bakar.",
    worked: [
      "İki erikle dört eriği eşleştir. Dört olan tarafta iki erik artar.",
      "2 < 4 ifadesi “iki dörtten küçük” demek. Tersten 4 > 2 diye yazarsın.",
      "İkişer erik varsa 2 = 2 yazarsın.",
      "2, 4 ve 3 arasından önce en küçüğü al. Kalanlardan yine en küçüğü seç. Sıra 2, 3, 4.",
    ],
    lab: {
      knob: "Alttaki erikler",
      min: 1,
      max: 7,
      start: 3,
      try: "Alt sırayı üst sırayla eşitle. Sonra bir erik daha ekle.",
      run: (n) => ({
        result: "4 " + (n === 4 ? "=" : n < 4 ? ">" : "<") + " " + n,
        why:
          n === 4
            ? "Her eriğin bir eşi var. İki sırada da dört erik var."
            : n < 4
              ? "Üst sırada erik arttı. Dört, " +
                names[n] +
                " sayısından daha büyük."
              : "Alt sırada erik arttı. Dört, " +
                names[n] +
                " sayısından daha küçük.",
        art:
          dots(Math.min(n, 4), (i) =>
            line(95 + i * 54, 62, 95 + i * 54, 138, muted),
          ) +
          row(4, 95, 44, 54, (x, y) => bead(x, y, blue, 18)) +
          row(n, 95, 155, 54, (x, y) => bead(x, y, teal, 18)) +
          label(35, 53, 4, ink, 28) +
          label(35, 164, n, ink, 28),
      }),
    },
    quiz: [
      "Üç sepeti azdan çoğa sırala. İçlerinde 5, 2 ve 7 erik var.",
      "2, 5, 7",
      "7, 5, 2",
      "5, 2, 7",
      "İki en az. Sonra beş geliyor. Yedi en çok.",
    ],
    uses: "Bir listedeki en küçük sayıyı bulup başa taşıyarak sıralama yapan programlar da bu fikri kullanır.",
    sources: [met],
    link: 390,
  },
  {
    id: "toplama",
    title: "Toplama · İki avucu birleştir",
    level: 1,
    year: -1500,
    when: "Yaklaşık MÖ 1500 · Karnak",
    history:
      "Karnak’tan kalan yazılarda Mısır’ın sayı işaretleri görülür. Aynı değerdeki işaretler yan yana getirilebiliyordu. Toplamanın çok daha eski örnekleri de var.",
    ask: "Bir avucunda iki, ötekinde üç boncuk var. Ellerini açınca masada kaç boncuk olur?",
    idea: "İki grubu bir araya getirip hepsini saymaya toplama deriz. + işareti artı diye okunur. 2 + 3, ikiye üç ekle demektir.",
    worked: [
      "Önce iki boncuğu masaya bırak.",
      "Ardından üç boncuğu tek tek ekle. Üç, dört, beş.",
      "2 + 3 = 5. Ters sırayla bıraksan da masada aynı boncuklar olur.",
    ],
    lab: {
      knob: "İkinci avuç",
      min: 0,
      max: 6,
      start: 1,
      try: "Önce ikinci avucunu boşalt. Ardından birer boncuk ekle.",
      run: (n) => ({
        result: "2 + " + n + " = " + (2 + n),
        why:
          n === 0
            ? "Hiç eklemedin. Sıfır eklemek sayıyı değiştirmedi."
            : "İlk iki boncuk yerinde kaldı. Yanlarına " +
              names[n] +
              " boncuk gelince toplam " +
              names[2 + n] +
              " oldu.",
        art:
          row(2, 61, 51, 40, (x, y) => bead(x, y)) +
          label(157, 60, "+", ink, 32) +
          row(n, 211, 51, 41, (x, y) => bead(x, y, gold)) +
          line(45, 95, 435, 95, muted, 2) +
          row(n + 2, 61, 144, 41, (x, y, i) =>
            bead(x, y, i < 2 ? teal : gold),
          ) +
          label(425, 154, n + 2, ink, 35),
      }),
    },
    quiz: [
      "Üç çileğin yanına iki tane daha koydun. Kaç çileğin oldu?",
      "5",
      "4",
      "6",
      "Üçten sonra iki defa ilerle. Dört, beş. Yani 3 + 2 = 5.",
    ],
    uses: "Bir kasada satılan biletleri toplarken dünkü sayıya bugün satılanları ekleyebilirsin.",
    sources: [history("Egyptian_numerals", "Mısır sayı işaretleri"), babylon],
    link: 392,
  },
  {
    id: "cikarma",
    title: "Çıkarma · Geriye ne kaldı?",
    level: 1,
    year: -1600,
    when: rhind.when,
    history:
      "Ahmes’in kopyaladığı Rhind papirüsünde bir dairenin alanını tahmin etmek için dokuzdan bir çıkarılan bir adım var. Aynı işlemi günlük bir paylaşımda deneyelim.",
    ask: "Altı yumurtadan ikisini kullandın. Sepette kaç tane kaldı?",
    idea: "Bir grubun bir bölümünü ayırıp kalanını bulmaya çıkarma deriz. − işareti eksi diye okunur. 6 − 2, altıdan iki çıkar demektir.",
    worked: [
      "Altıdan başla. Birini alınca beş, bir tane daha alınca dört kaldı.",
      "6 − 2 = 4.",
      "Kontrol et. Ayırdığın iki yumurtayı geri koy. 4 + 2 = 6.",
    ],
    lab: {
      knob: "Alınan yumurta",
      min: 0,
      max: 6,
      start: 2,
      try: "Yumurtaların hepsini al. Sonra birini geri koy.",
      run: (n) => ({
        result: "6 − " + n + " = " + (6 - n),
        why:
          "Boş yuvalar alınan yumurtaları gösterir. Kontrol için " +
          (6 - n) +
          " + " +
          n +
          " = 6.",
        art:
          box(20, 52, 440, 100, "#eabd83", 21, "#814f2a") +
          dots(6, (i) => {
            const x = 60 + 72 * i;
            return (
              circle(x, 101, 30, "#af794d") +
              (i < 6 - n
                ? `<ellipse cx="${x}" cy="97" rx="22" ry="35" fill="#fff9ef" stroke="${ink}" stroke-width="2"/>`
                : "")
            );
          }),
      }),
    },
    quiz: [
      "Yedi bilyeden üçünü verdin. Kaç bilyen kaldı?",
      "4",
      "3",
      "5",
      "Yediden geriye üç adım at. Altı, beş, dört. Dörtle üçü toplayınca yediyi bulursun.",
    ],
    uses: "Bir oyunda harcanan canları başlangıç sayısından çıkararak kalan canları gösterirsin.",
    sources: [egypt, dates],
    link: 392,
  },

  {
    id: "basamak",
    title: "Onluk, birlik ve sıfırın yeri",
    level: 1,
    year: -400,
    when: "Yaklaşık MÖ 400 · Babil",
    history:
      "Babilli yazıcılar altmışlı gruplarla çalışıyordu. Boş kalan bir yeri göstermek için araya iki kama izi koydular. Bugün kullandığımız onluk sistemi, boş yeri sıfırla işaretleyerek deneyelim.",
    ask: "Dokuz çubuğun yanına bir tane daha koyarsan hangi yeni sayı gelir? Onu nasıl yazarsın?",
    idea: "Dokuzdan sonra on gelir. On çubuğu birbirine bağla. Bu demet bir onluk eder. Sayıyı yazarken her rakamın durduğu yere basamak deriz. En sağa tek çubuk sayısını, hemen soluna demet sayısını yaz.",
    worked: [
      "On çubuğu bağlayınca bir demet var. Tek kalan yok. Yan yana 1 ve 0 yaz. 10 diye yazılır, on diye okunur.",
      "İki çubuk daha ekle. Bir onluk iki birlik, yani 12. On iki diye oku.",
      "İkinci demeti de tamamlarsan iki onluk ve sıfır birlik olur. 20, yirmi demektir.",
      "Birer demet daha koy. Otuz, kırk, elli, altmış, yetmiş, seksen, doksan. Dokuz demet oldu.",
      "Son bir demet ekle. On demeti bağlayınca bir yüzlük elde edersin. Yüzlük, onluk, birlik sırasıyla 1, 0, 0 yaz. 100 diye yazılır, yüz diye okunur.",
    ],
    lab: {
      knob: "Çubuk sayısı",
      min: 1,
      max: 100,
      start: 9,
      try: "Dokuzdan ona geçerken çubukları izle. On dokuzdan yirmiye geçince ne oldu?",
      run: (n) => {
        const a = Math.floor(n / 10),
          b = n % 10;
        const tens = [
          "",
          "on",
          "yirmi",
          "otuz",
          "kırk",
          "elli",
          "altmış",
          "yetmiş",
          "seksen",
          "doksan",
          "yüz",
        ];
        const spoken = [tens[a], b ? names[b] : ""].filter(Boolean).join(" ");
        const rod = (x: number, y: number) =>
          box(x, y, 6, 55, "#be6b31", 3, "#77441d");
        return {
          result:
            n === 100
              ? "100 · yüz · 10 onluk = 1 yüzlük"
              : n + " · " + spoken + " · " + a + " onluk, " + b + " birlik",
          why:
            n === 100
              ? "On demeti tek çerçeveye aldık. Dışarıda tek çubuk da demet de kalmadı. O yüzden 1’in sağına iki sıfır yazdık."
              : a === 0
                ? "Henüz bir demete yetecek kadar çubuk yok. Sadece tek çubukları say."
                : b === 0
                  ? "Tek çubuk kalmadı. En sağdaki sıfır, demetlerin tek çubuk gibi okunmasını önlüyor."
                  : "Her demette on çubuk var. Demetlerin dışındaki " +
                    b +
                    " çubuğu en sağdaki rakam gösteriyor.",
          art:
            line(240, 20, 240, 180, muted, 2) +
            label(120, 34, n === 100 ? "Yüzlük" : "Onluk", ink, 21) +
            (n === 100
              ? label(300, 34, "Onluk", ink, 21) +
                line(360, 20, 360, 180, muted, 2) +
                label(420, 34, "Birlik", ink, 21)
              : label(360, 34, "Birlik", ink, 21)) +
            (a > 2
              ? (n === 100 ? box(11, 41, 218, 115, pale, 7, teal) : "") +
                dots(a, (k) => {
                  const x = 21 + (k % 2) * 108,
                    y = 46 + Math.floor(k / 2) * 22;
                  return (
                    dots(10, (i) =>
                      box(x + 9 * i, y, 6, 16, "#be6b31", 1, "#77441d"),
                    ) + box(x - 4, y + 6, 95, 5, teal, 1)
                  );
                })
              : dots(
                  a,
                  (k) =>
                    dots(10, (i) => rod(20 + k * 108 + i * 9, 60)) +
                    box(15 + k * 108, 81, 97, 12, teal, 5, ink),
                )) +
            dots(b, (i) => rod(265 + i * 23, 60)) +
            label(120, 188, a === 10 ? 1 : a, teal, 30) +
            (n === 100
              ? label(300, 188, "0", teal, 30) + label(420, 188, "0", blue, 30)
              : label(360, 188, b, blue, 30)),
        };
      },
    },
    quiz: [
      "Üç demette toplam otuz çubuk var. Tek kalan yok. Hangi yazım doğru?",
      "30",
      "3",
      "13",
      "Onluk yerine 3, birlik yerine 0 gelir. Yalnız 3 yazarsan üç tek çubuğu anlatırsın.",
    ],
    uses: "Bilgisayarlar da bir işaretin bulunduğu yeri kullanır. İleride tek tek çubuklar yerine ikili demetler kuracağız.",
    sources: [
      history("Zero", "Sıfır ve boş basamak"),
      history("Babylonian_numerals", "Babil sayıları"),
      numbers,
    ],
    link: 407,
  },
  {
    ...rhind,
    id: "carpma",
    title: "Çarpma · Aynı gruptan kaç tane?",
    level: 1,
    history:
      "Rhind papirüsünde çarpma yaparken miktarların tekrar tekrar iki katı alınır. Bir sayıyı iki katına çıkarmak için kendisini bir kez daha ekleyebilirsin.",
    ask: "Üç tabakta dörder kurabiye var. Tek tek saymadan hepsini nasıl bulursun?",
    idea: "Aynı büyüklükteki grupları toplamanın kısa yoluna çarpma deriz. 3 × 4, üç kere dört diye okunur. Burada ilk sayı tabakların, ikincisi her tabaktaki kurabiyelerin sayısı.",
    worked: [
      "İki tabak için 4 + 4 = 8.",
      "Üçüncüyü ekle. 8 + 4 = 12.",
      "Kısa yazımı 3 × 4 = 12. Dört sıra üçer kurabiye de aynı toplamı verir.",
    ],
    lab: {
      knob: "Tabak sayısı",
      min: 0,
      max: 5,
      start: 2,
      try: "İki tabaktan dörde çık. Kurabiyelerin sayısı da iki katına çıktı mı?",
      run: (n) => ({
        result: n + " × 4 = " + n * 4,
        why:
          (n === 0
            ? "Tabak yok. Masada hiç kurabiye kalmadı."
            : n === 1
              ? "İlk tabakta dört kurabiye var."
              : Array(n).fill("4").join(" + ") + " = " + n * 4 + ".") +
          " Her yeni tabakta dört kurabiye daha gelir.",
        art:
          n === 0
            ? box(45, 20, 390, 109, pale, 15, muted) +
              label(240, 173, "Boş masa", ink, 25)
            : row(
                n,
                240 - (n - 1) * 46,
                100,
                92,
                (x, y) =>
                  box(x - 37, y - 79, 74, 158, "#fffdf3", 28, muted) +
                  dots(4, (i) => bead(x, y - 54 + i * 36, gold, 14)),
              ),
      }),
    },
    quiz: [
      "Dört çocuk ikişer resim yaptı. Toplam kaç resim var?",
      "8",
      "6",
      "4",
      "Dört çift resim var. 2 + 2 + 2 + 2 = 8.",
    ],
    uses: "Ekranda her sırada sekiz simge varsa beş sırada 5 × 8 = 40 simgeye yer açmak gerekir.",
    link: 402,
  },
  {
    ...rhind,
    id: "bolme",
    title: "Bölme ve kalan · Eşit paylaştır",
    level: 1,
    history:
      "Rhind papirüsünün ilk sorularında ekmeklerin on kişiye nasıl paylaştırılacağı incelenir. Bir bütünü eşit bölmekle, tek tek nesneleri kırmadan paylaştırmak arasında önemli bir fark var.",
    ask: "On boncuğu üç arkadaş paylaşacak. Herkese aynı sayıda verip hiç boncuk kırmadan ne kadar dağıtabilirsin?",
    idea: "Eşit payı bulmaya bölme deriz. ÷ işareti böl demektir. Her turda herkese birer boncuk ver. Bir tura yetmeyenlere kalan, her arkadaşın aldığı sayıya bölüm denir.",
    worked: [
      "Her turda üç boncuk gidiyor. Üç turda 3 × 3 = 9 boncuk dağıttın.",
      "10 − 9 = 1. Bir boncuk üç arkadaşa birden yetmez.",
      "10 ÷ 3 işleminde bölüm 3, kalan 1. Kontrol et. 3 × 3 + 1 = 10.",
      "Hiç arkadaş olmasa kimseye pay veremezdin. Hangi sayıyı sıfırla çarparsan çarp on elde edemezsin. 10 ÷ 0 tanımsızdır.",
    ],
    lab: {
      knob: "Boncuk sayısı",
      min: 0,
      max: 14,
      start: 8,
      try: "Her seferinde bir boncuk ekle. Kalan hangi sayılarda sıfır oluyor?",
      run: (n) => {
        const a = Math.floor(n / 3),
          b = n % 3;
        return {
          result: n + " ÷ 3 → bölüm " + a + ", kalan " + b,
          why:
            "Herkes " +
            a +
            " boncuk alır. " +
            (b
              ? b + " boncukla üç kişilik yeni bir tur yapamazsın."
              : "Hiç boncuk artmadı.") +
            " 3 × " +
            a +
            " + " +
            b +
            " = " +
            n +
            ".",
          art:
            dots(
              3,
              (i) =>
                box(19, 14 + i * 59, 287, 52, "#ffe0ae", 20, muted) +
                row(a, 63, 39 + i * 59, 65, (x, y) => bead(x, y)),
            ) +
            label(391, 43, "Kalan") +
            box(327, 64, 128, 70, pale, 13, muted) +
            row(b, 363, 98, 55, (x, y) => bead(x, y, gold)) +
            label(391, 169, b, red, 23),
        };
      },
    },
    quiz: [
      "Üç arkadaş on bir bilyeyi kırmadan paylaşıyor. Her birine en çok kaç bilye düşer, kaç artar?",
      "Üçer alır, iki artar.",
      "İkişer alır, beş artar.",
      "Dörder alır, hiç artmaz.",
      "Üç kişi üçer alınca dokuz bilye gider. İki bilye kalır. Dörder almak için on iki gerekirdi.",
    ],
    uses: "Bir kutu üç dosya alıyorsa on dosyanın dokuzu üç kutuyu doldurur. Kalan tek dosya için de bir kutu gerekir.",
    link: 402,
  },
  {
    id: "uzunluk",
    title: "Uzunluk · Birimle ölç",
    level: 1,
    year: -2500,
    when: "Yaklaşık MÖ 2500–1700",
    history:
      "İndus Vadisi’ndeki Harappa uygarlığından aralıklı işaretler taşıyan uzunluk ölçüleri kaldı. İki kişinin aynı uzunluğu bulması için aralığın boyunda anlaşması gerekir.",
    ask: "Aynı yol senin altı adımın, ablanın üç adımı. Yol uzayıp kısaldı mı?",
    idea: "Uzunluk bir uçtan öbürüne ne kadar yer olduğunu anlatır. Birim, hep aynı boyda kullandığın ölçüdür. Birimleri boşluk bırakmadan ve üst üste bindirmeden diz.",
    worked: [
      "Yan yana altı kısa çubukla bir yol kur.",
      "İki kısa çubuk boyunda uzun bir çubuk yap.",
      "Aynı yolu üç uzun çubuk kaplar. Uzunluk aynı, seçtiğimiz birim değişti.",
    ],
    lab: {
      knob: "Bir adımın boyu",
      min: 1,
      max: 4,
      start: 1,
      try: "Adımı iki kat uzat. Yolun sonuna varmak için kaç adım gerekiyor?",
      run: (n) => ({
        result: "12 kısa birim = " + 12 / n + " adım",
        why:
          "Bir adım " +
          n +
          " küçük aralık kaplar. " +
          12 / n +
          " × " +
          n +
          " = 12. İki işaret arasındaki her boşluğu bir kez sayıyoruz.",
        art:
          label(240, 33, "Aynı yol", ink, 23) +
          dots(12, (i) => box(24 + i * 36, 52, 36, 34, pale, 0, muted)) +
          dots(12 / n, (i) =>
            box(
              24 + i * n * 36,
              110,
              n * 36,
              43,
              i % 2 ? teal : blue,
              3,
              cream,
            ),
          ) +
          label(240, 184, 12 / n + " adım"),
      }),
    },
    quiz: [
      "Bir kurdele sekiz kısa çubuk boyunda. Her uzun çubuk iki kısa çubuk kadar. Kaç uzun çubuk gerekir?",
      "4",
      "8",
      "16",
      "Dört uzun çubuk, 4 × 2 = 8 kısa çubuk kadar yer tutar.",
    ],
    uses: "Harita programında bir çizginin ekrandaki uzunluğunu yol uzunluğuna dönüştürmek için her aralığın kaç metre ettiğini bilmek gerekir.",
    sources: [history("Measurement", "Uzunluk ölçüleri")],
    link: 401,
  },
  {
    ...rhind,
    id: "alan",
    title: "Alan ve çevre · Yer mi, kenar mı?",
    level: 1,
    history:
      "Rhind papirüsünün 50. sorusunda yuvarlak bir tarlanın kapladığı yer, bir kareyle yaklaşık olarak hesaplanıyor. Önce karelerin tam oturduğu bir bahçeyi ölçelim.",
    ask: "Bir bahçenin etrafına çit çekecek, içine çim döşeyeceksin. İkisi için aynı şeyi mi ölçersin?",
    idea: "Kenarların toplam uzunluğu çevredir. İçeride kaplanan yerin ölçüsü alandır. Dört eş kenarı ve bir kitap köşesi gibi dört köşesi olan şekle kare deriz. Bir kenarı bir birimlik kare, alan için birim karedir.",
    worked: [
      "Kitap kapağı gibi dört köşeli bahçeye dikdörtgen diyelim. İki uzun kenarı dörder, iki kısa kenarı üçer birim.",
      "Çit için bütün kenarları topla. 4 + 3 + 4 + 3 = 14 birim.",
      "Çim için dörder karelik üç sıra diz. 3 × 4 = 12 birim kare.",
    ],
    lab: {
      knob: "Sıradaki kareler",
      min: 1,
      max: 7,
      start: 3,
      try: "Bir sütun daha ekle. İçeride kaç kare, dışarıda kaç kenar birimi eklendi?",
      run: (n) => {
        const x = 240 - n * 19;
        return {
          result:
            "Alan " + 3 * n + " birim kare · Çevre " + (2 * n + 6) + " birim",
          why:
            "İçeride üç sıranın her birinde " +
            n +
            " kare var. Kırmızı çerçevenin uzunluğu " +
            n +
            " + 3 + " +
            n +
            " + 3 = " +
            (2 * n + 6) +
            ".",
          art:
            dots(3, (i) =>
              dots(n, (j) =>
                box(
                  x + 38 * j,
                  49 + 38 * i,
                  38,
                  38,
                  (i + j) % 2 ? teal : "#469985",
                  1,
                  cream,
                ),
              ),
            ) +
            box(x, 49, n * 38, 114, "none", 0, red) +
            label(240, 33, n, red, 23) +
            label(x - 25, 114, "3", red, 23),
        };
      },
    },
    quiz: [
      "Kenarları ikişer birim olan kare bir bahçenin alanı ve çevresi kaçtır?",
      "4 birim kare ve 8 birim",
      "8 birim kare ve 4 birim",
      "4 birim kare ve 4 birim",
      "İki sıra ikişer kare dört birim kare yer kaplar. Dışarıda dört kenarın her biri iki birim.",
    ],
    uses: "Bir resmin her satırında kaç renk noktası olduğunu satır sayısıyla çarparak resimdeki toplam nokta sayısını bulursun.",
    link: 402,
  },
  {
    id: "hacim",
    title: "Hacim · Küpleri kat kat diz",
    level: 1,
    year: -1850,
    when: "Yaklaşık MÖ 1850",
    history:
      "Moskova Matematik Papirüsü’nün 14. sorusu, tepesi kesik bir piramidin hacmini bulur. Biz önce her katta aynı sayıda küçük küp olan bir kutuya bakalım.",
    ask: "Bir kutunun tabanına altı oyuncak sığıyor. Üst üste üç kat doldurursan kutuya kaç oyuncak sığar?",
    idea: "Bir cismin uzayda kapladığı yer hacmidir. Altı yüzü de birbirine eş kareler olan kutuya küp deriz. Bir kenarı bir birim olan küp, hacim için birim küptür.",
    worked: [
      "Kutunun tabanında iki sıra var. Her sıraya üç birim küp koy.",
      "İlk kat 2 × 3 = 6 birim küp alır.",
      "Üç katın hepsini doldur. 3 × 6 = 18 birim küp. Arkada gizlenenleri de say.",
    ],
    lab: {
      knob: "Kat sayısı",
      min: 1,
      max: 4,
      start: 1,
      try: "Bir kat daha koy. Üstteki küpleri say. Toplam neden daha büyük?",
      run: (n) => ({
        result: "2 × 3 × " + n + " = " + 6 * n + " birim küp",
        why:
          "Her katta altı küp var. " +
          (n === 1
            ? "Şimdilik bütün küpler üstten görünüyor."
            : "Üstten baktığında altta kalan " +
              6 * (n - 1) +
              " küp gizleniyor."),
        art:
          dots(n, (k) =>
            dots(2, (j) =>
              dots(3, (i) => {
                const x = 114 + i * 44 - j * 23,
                  y = 124 - k * 28 + j * 14;
                return (
                  path(`M${x} ${y}l23-14h44l-23 14Z`, ink, 2, "#a9d7b3") +
                  path(`M${x + 44} ${y}l23-14v28l-23 14Z`, ink, 2, "#266461") +
                  box(x, y, 44, 28, k % 2 ? "#6eb394" : "#409a84", 0, ink)
                );
              }),
            ),
          ) +
          label(369, 83, "Bir kat", ink, 19) +
          dots(2, (i) =>
            dots(3, (j) =>
              box(318 + 34 * j, 98 + 32 * i, 34, 32, "#a9d7b3", 0, ink),
            ),
          ),
      }),
    },
    quiz: [
      "Bir kutuda her katta dört küp, toplam iki kat var. Kaç küp bulunur?",
      "8",
      "6",
      "4",
      "Dört küpün üstüne dört küp daha koydun. İki kat birlikte sekiz küp.",
    ],
    uses: "Üç boyutlu bir oyunda üstten baktığında yalnızca en üst katı görürsün. Program alttaki katlarda hangi taşların olduğunu da saklar.",
    sources: [dates, egypt],
  },
  {
    id: "zaman",
    title: "Zaman ölçüsü · Bir saat kaç dakika?",
    level: 1,
    year: 1656,
    when: "1656 · Sarkaçlı saat",
    history:
      "Huygens, gökyüzünü gözlerken zamanı daha hassas ölçmek istiyordu. 1656’da bir ağırlığın düzenli gidip gelmesinden yararlanan sarkaçlı saat üzerinde çalıştı. Saat ve dakika ayrımı daha eskidir.",
    ask: "Bir saatlik yolculuğa çıktın. Yirmi dakika geçti. Ne kadar yolculuk süren kaldı?",
    idea: "Geçen zamanı ölçmek için hep aynı sürenin tekrarını sayarız. Altmış saniye bir dakika, altmış dakika bir saat eder. Yuvarlak saatin dakika koluna yelkovan denir. Yelkovan bir saatte bir tur atar.",
    worked: [
      "Bir saati altmış dakika olarak yaz.",
      "Geçen yirmi dakikayı çıkar. 60 − 20 = 40 dakika.",
      "Kontrol et. 20 + 40 = 60 dakika.",
    ],
    lab: {
      knob: "Geçen dakika",
      min: 0,
      max: 60,
      start: 15,
      try: "Dakikayı 15, 30, 45 ve 60 yap. Kol yeniden yukarıdayken ne kadar süre geçti?",
      run: (n) => {
        const arc = (n * Math.PI) / 30;
        return {
          result: n + " dakika geçti · " + (60 - n) + " dakika kaldı",
          why:
            "Her küçük aralık bir dakika. " +
            (n === 60
              ? "Yelkovan başa döndü. Bir tam saati ayrı kaydetmeliyiz."
              : n + " + " + (60 - n) + " = 60."),
          art:
            circle(125, 100, 87, "#fffdf3", ink, 3) +
            dots(60, (i) => {
              const a = (i * Math.PI) / 30,
                r = i % 5 ? 75 : 67;
              return line(
                125 + r * Math.sin(a),
                100 - r * Math.cos(a),
                125 + 80 * Math.sin(a),
                100 - 80 * Math.cos(a),
                i < n ? teal : muted,
                i % 5 ? 2 : 4,
              );
            }) +
            line(
              125,
              100,
              125 + 64 * Math.sin(arc),
              100 - 64 * Math.cos(arc),
              red,
              6,
            ) +
            circle(125, 100, 7, ink) +
            label(340, 79, "Geçen dakika") +
            strip(249, 105, 180, 29, 1, n / 60) +
            label(340, 168, n, teal, 28),
        };
      },
    },
    quiz: [
      "Bir oyun bir saat on dakika sürdü. Bu toplam kaç dakika?",
      "70",
      "110",
      "50",
      "Bir saat altmış dakika eder. On dakika daha ekle. 60 + 10 = 70.",
    ],
    uses: "Bir yazılımdaki zamanlayıcı saniye sayıyorsa iki dakikalık beklemeyi 2 × 60 = 120 saniye olarak ayarlarsın.",
    sources: [bio("Huygens")],
  },

  {
    ...rhind,
    id: "kesir",
    title: "Kesir · Bütünden pay al",
    level: 1,
    history:
      "Ahmes, Rhind papirüsüne eş parçaların hesabı için bir tablo kopyaladı. Örneğin bir ekmeği eş parçalara ayırıp bir parçasını almak, Mısırlı yazıcıların çok kullandığı bir fikirdi.",
    ask: "Bir somun ekmeği dört kişi eşit paylaşacak. Senin parçan bütün ekmeğin ne kadarı?",
    idea: "Eş parçalara ayrılan bir bütünden ne kadar aldığını kesirle gösterebilirsin. 1/4, dörtte bir diye okunur. Çizgiden sonraki 4, bütünün kaç eş parçaya ayrıldığını söyler. Buna payda denir. Önceki 1, aldığın parça sayısıdır. Buna pay denir.",
    worked: [
      "Önce ekmeği iki eş parçaya ayır. Her biri 1/2, yani yarım.",
      "Her yarımı iki eş parçaya böl. Dört eş parça oldu.",
      "Her kişiye bir parça ver. Sana 1/4, yani çeyrek düşer.",
    ],
    lab: {
      knob: "Alınan dilim",
      min: 0,
      max: 4,
      start: 1,
      try: "Her adımda bir dilim al. Bütünün yarısı için kaç dilim lazım?",
      run: (n) => ({
        result:
          n +
          "/4" +
          (n === 2 ? " = 1/2" : n === 4 ? " = 1" : n === 0 ? " = 0" : ""),
        why:
          n === 4
            ? "Dört parçanın dördü de senin. Bir bütün aldın."
            : n === 2
              ? "Dört dilimin ikisi bir yarım eder."
              : "Dilimlerin boyu aynı kaldı. Dört dilimin " +
                n +
                " tanesini aldın.",
        art:
          dots(
            4,
            (i) =>
              box(51 + i * 96, 36, 90, 87, i < n ? gold : pale, 15, muted) +
              dots(3, (j) =>
                line(
                  68 + i * 96 + j * 21,
                  91,
                  78 + i * 96 + j * 21,
                  65,
                  i < n ? red : muted,
                  4,
                ),
              ),
          ) + label(240, 170, n + " dilim", ink, 26),
      }),
    },
    quiz: [
      "Bir portakalı üç eş dilime böldün. İkisini yedin. Ne kadarını yedin?",
      "2/3",
      "1/3",
      "3/2",
      "Üç eş parçadan ikisini yedin. Önce yediğin iki parçayı, çizgiden sonra toplam üç parçayı yazarsın.",
    ],
    uses: "Bir dosyanın dört eş bölümünden üçü yüklenince ilerleme göstergesinin 3/4’ü dolabilir.",
    link: 402,
  },
  {
    ...nine,
    id: "denk-kesir",
    title: "Denk kesirler ve karşılaştırma",
    level: 1,
    history:
      "Çin’de derlenen Dokuz Bölüm’ün ilk kısmında kesirleri daha küçük sayılarla yazmaya yarayan ortak bölen hesabı bulunur. Eser farklı dönemlerden bilgiler taşır.",
    ask: "Aynı boy iki çikolatadan birinin yarısını, ötekinin dörtte ikisini aldın. Hangisi daha çok?",
    idea: "Bütünler aynı boydaysa alınan parçaları üst üste koyup karşılaştırabilirsin. Farklı yazılıp aynı miktarı gösteren kesirlere denk kesirler denir. Her parçayı ikiye kesersen, hem parça sayısı hem aldığın parça sayısı iki katına çıkar.",
    worked: [
      "Üst çikolatada iki eş parçadan birini al. Payın 1/2.",
      "Alt çikolatada dört eş parçadan ikisini al. Payın 2/4.",
      "Aldığın parçaların bittiği yerler aynı. 1/2 = 2/4.",
      "Bir parça daha alırsan 3/4 > 1/2 olur.",
    ],
    lab: {
      knob: "Alttaki çeyrekler",
      min: 1,
      max: 4,
      start: 1,
      try: "Alt şeridin boyalı ucunu üsttekine getir. Sonra bir parça daha boya.",
      run: (n) => ({
        result: n + "/4 " + (n < 2 ? "<" : n === 2 ? "=" : ">") + " 1/2",
        why:
          "Yarımın içinde iki çeyrek var. " +
          (n === 2
            ? "Boyalı uzunluklar aynı."
            : n < 2
              ? "Bir çeyrek yarımdan kısa."
              : "Alttaki renk yarımın sınırını aşıyor."),
        art:
          strip(96, 29, 352, 53, 2, 1, teal) +
          strip(96, 118, 352, 53, 4, n, blue) +
          line(272, 18, 272, 182, red, 4) +
          label(49, 64, "1/2", teal, 25) +
          label(49, 154, n + "/4", blue, 25),
      }),
    },
    quiz: [
      "Aynı boy iki ekmekten hangisinde daha büyük bir pay alırsın?",
      "Üçte ikisini aldığımda",
      "Altıda üçünü aldığımda",
      "İkisi de eşit",
      "Üçte iki, altıda dört eder. Dört eş parça üç eş parçadan daha çoktur.",
    ],
    uses: "Ekrandaki bir göstergenin yarısını boyamak için iki parçalı bir çizimde bir, sekiz parçalı çizimde dört parça boyarsın.",
    link: 402,
  },
  {
    ...nine,
    id: "kesir-toplam",
    title: "Kesirlerde toplama ve çıkarma",
    level: 2,
    history:
      "Dokuz Bölüm’ün ilk kısmı arazi ölçüsünden kesirlerle işlemlere geçer. Farklı biçimde bölünmüş payları toplamak, bunları aynı büyüklükte parçalarla ifade etmeyi gerektirir.",
    ask: "Bir şişenin yarısı dolu. Aynı şişenin üçte biri kadar daha su ekledin. Taşar mı?",
    idea: "Yarım ile üçte birlik dilimin boyları farklı. Toplamak veya çıkarmak için aynı boy dilimlerde buluşalım. İki kesri de aynı payda ile yazmaya ortak payda bulmak denir.",
    worked: [
      "Şişeyi altı eş bölme olarak düşün. 1/2 = 3/6 ve 1/3 = 2/6.",
      "Üç bölme suya iki bölme daha ekle. 3/6 + 2/6 = 5/6.",
      "Şişe taşmadı. 6/6 − 5/6 = 1/6 boş yer kaldı.",
      "Bir bölme su içersen 5/6 − 1/6 = 4/6 kalır.",
    ],
    lab: {
      knob: "Eklenen altıda birler",
      min: 0,
      max: 3,
      start: 2,
      try: "Yarımın üstüne iki küçük pay ekle. Şişeyi dolduracak son payı bul.",
      run: (n) => ({
        result: "1/2 + " + n + "/6 = " + (3 + n) + "/6",
        why:
          "Yeşil yarım üç küçük bölmedir. Mavi su " +
          n +
          " bölme daha doldurdu. Boş kalan pay " +
          (3 - n) +
          "/6.",
        art:
          label(240, 35, "Altı eş bölme") +
          dots(6, (i) =>
            box(
              36 + 68 * i,
              56,
              68,
              67,
              i < 3 ? teal : i < 3 + n ? blue : pale,
              0,
              cream,
            ),
          ) +
          box(36, 56, 408, 67, "none", 4, ink) +
          line(36, 145, 240, 145, teal, 4) +
          label(138, 177, "1/2", teal, 23) +
          label(342, 177, "+ " + n + "/6", blue, 23),
      }),
    },
    quiz: [
      "Bir pastanın 3/4’ü kaldı. Tüm pastanın 1/2’si kadarını verdin. Geriye ne kaldı?",
      "1/4",
      "2/4",
      "2/2",
      "Yarım pasta iki çeyrek eder. Üç çeyrekten iki çeyrek gidince bir çeyrek kalır.",
    ],
    uses: "Bir ses kaydının yarım ve üçte bir saniyelik parçalarını birleştirirken altıda bir saniyelik adımlarla süreyi toplayabilirsin.",
  },
  {
    ...nine,
    id: "kesir-carpim",
    title: "Kesirleri çarpma ve bölme",
    level: 2,
    history:
      "Çin’in Dokuz Bölüm metninde kesirlerin çarpımı ve bölümü için de yöntemler tarif edilir. Burada aynı işlemleri bir kâğıt şeridi katlayarak göreceğiz.",
    ask: "Bir kâğıdın dörtte üçünü ayırdın. Ayırdığın kısmın yarısı, ilk kâğıdın ne kadarı?",
    idea: "Bir miktarın yarısını bulmak onu 1/2 ile çarpmaktır. Kesirleri çarparken payları kendi aralarında, paydaları da kendi aralarında çarp. Bölme için ise bir miktarın içinde seçtiğin parçadan kaç tane olduğunu sor.",
    worked: [
      "Kâğıdı dört eş şeride ayır. Üç şeridi seç.",
      "Her şeridi ikiye kes. Sekiz parça oluştu. Seçtiğin altı parçanın yarısı üç parça.",
      "Bu yüzden 3/4 × 1/2 = 3/8.",
      "3/4 içinde üç tane çeyrek var. 3/4 ÷ 1/4 = 3. Aynı sonucu 3/4 × 4/1 verir. Sıfırdan farklı bir kesre bölerken onu ters çevirip çarparız.",
    ],
    lab: {
      knob: "Seçilen çeyrek",
      min: 1,
      max: 4,
      start: 3,
      try: "İki çeyrek seç. Seçtiğin kısmın yarısına bak. Bir çeyreğe eşit mi?",
      run: (n) => ({
        result: n + "/4 × 1/2 = " + n + "/8",
        why:
          "Boyalı bölgenin üst yarısının payı " +
          n +
          "/8. Boyalı bölgenin tamamına " +
          n +
          " tane çeyrek sığıyor.",
        art:
          dots(4, (i) =>
            dots(2, (j) =>
              box(
                60 + i * 90,
                32 + j * 59,
                90,
                59,
                i >= n ? pale : j === 0 ? teal : gold,
                0,
                cream,
              ),
            ),
          ) +
          box(60, 32, 360, 118, "none", 1, ink) +
          label(240, 181, "Üst yarıda " + n + " boyalı parça", teal),
      }),
    },
    quiz: [
      "Yarım somunun içine kaç tane çeyrek somun sığar?",
      "2",
      "1/8",
      "4",
      "Yarım somun iki çeyrektir. 1/2 ÷ 1/4 = 2.",
    ],
    uses: "Bir görüntünün seçtiğin bölümünü yeniden ikiye ayırdığında yeni parçanın tüm görüntü içindeki payını çarpma ile bulursun.",
  },
  {
    id: "ondalik",
    title: "Ondalık sayılar · Virgülün sağı",
    level: 1,
    year: 1585,
    when: "1585 · Stevin’in kitapçığı",
    history:
      "Simon Stevin 1585’te ondalık kesirlerle hesap yapmayı anlatan bir kitapçık yayımladı. Ondalık kesirler daha önce de kullanılıyordu. Stevin’in gösteriminde bugünkü virgül yoktu.",
    ask: "Bir metrelik kurdeleden otuz beş santimetre kestin. Bu miktarı metreyle nasıl yazarsın?",
    idea: "Metre bir uzunluk birimidir. Bir metrenin yüzde biri bir santimetredir. Bir bütünü ona bölünce onda bir, yüze bölünce yüzde bir elde edilir. Virgülün sağına önce onda birler, sonra yüzde birler yazılır.",
    worked: [
      "Otuz beş santimetre, yüz eş parçanın otuz beşidir. 35/100 metre.",
      "Bunun 30/100 kısmı 3/10 eder. Geriye 5/100 kalır.",
      "Tam metre yok. Virgülden önce 0, sonra sırasıyla 3 ve 5 yaz. 0,35 metre.",
    ],
    lab: {
      knob: "Santimetre",
      min: 0,
      max: 100,
      start: 35,
      try: "Beş ve elli santimetreyi karşılaştır. Virgülden sonra beş hangi yerde?",
      run: (n) => ({
        result:
          n +
          " santimetre = " +
          (n / 100).toFixed(2).replace(".", ",") +
          " metre",
        why:
          n === 100
            ? "On tane onda bir bir bütün yaptı."
            : "Dolu şerit sayısı " +
              Math.floor(n / 10) +
              ". Sonraki şeritte " +
              (n % 10) +
              " küçük parça boyalı. Her şerit bir metrenin onda biridir.",
        art: dots(10, (i) =>
          strip(
            90,
            12 + 18 * i,
            300,
            16,
            10,
            Math.max(0, Math.min(n - 10 * i, 10)),
            i % 2 ? blue : teal,
          ),
        ),
      }),
    },
    quiz: [
      "Hangisi yarım metredir?",
      "0,50 metre",
      "0,05 metre",
      "0,15 metre",
      "Elli santimetre bir metrenin yarısıdır. 50/100 = 5/10 = 0,50.",
    ],
    uses: "Bir uygulamada 35 kuruşu tam sayı 35 olarak saklayıp ekranda 0,35 lira gösterebilirsin. Böylece kuruşları toplarken tam sayılarla çalışırsın.",
    sources: [bio("Stevin")],
    link: 413,
  },
  {
    ...nine,
    id: "oran",
    title: "Oran ve orantı · Tadı koru",
    level: 2,
    history:
      "Dokuz Bölüm’ün ikinci kısmında farklı ürünleri aynı değerde değişmek için miktarların nasıl ayarlanacağı sorulur. Tahıl yerine bir içecek hazırlayalım.",
    ask: "İki bardak suya bir bardak meyve suyu koydun. Altı bardak suyla aynı tadı nasıl yakalarsın?",
    idea: "Bir miktarın diğerinin kaç katı olduğunu anlatan karşılaştırmaya oran deriz. Burada suyun meyve suyuna oranı 2/1. İki oranın eşitliğine orantı denir. İki miktarı da iki katına çıkarırsan oran değişmez.",
    worked: [
      "İki bardaktan altı bardağa çıkarken suyu üç katına taşıdın.",
      "Meyve suyunu da üç katına çıkar. 1 × 3 = 3 bardak.",
      "Kontrol et. 6/3 = 2/1. Her bir bardak meyve suyuna yine iki bardak su düşüyor.",
    ],
    lab: {
      knob: "Tarif sayısı",
      min: 1,
      max: 5,
      start: 1,
      try: "Tarifi iki katına çıkar. Sonra üç katını yap. Her grupta neler aynı?",
      run: (n) => ({
        result: 2 * n + " bardak su ve " + n + " bardak meyve suyu",
        why:
          "Toplam " +
          3 * n +
          " bardak oldu. Suyun meyve suyuna oranı " +
          2 * n +
          "/" +
          n +
          " = 2.",
        art: row(
          n,
          240 - 44 * (n - 1),
          0,
          88,
          (x) =>
            box(x - 38, 14, 76, 172, "none", 13, muted) +
            dots(3, (i) =>
              path(
                `M${x - 22} ${29 + 52 * i}h44l-6 37h-32Z`,
                ink,
                2,
                i === 2 ? gold : blue,
              ),
            ),
        ),
      }),
    },
    quiz: [
      "Aynı tarifte dört bardak meyve suyuna kaç bardak su eklenir?",
      "8",
      "6",
      "2",
      "Dört grubun her birinde iki bardak su bulunur. 4 × 2 = 8.",
    ],
    uses: "Bir resmi büyütürken enini ve boyunu aynı katla çarparsan resimdeki daireler yuvarlak kalır.",
    link: 411,
  },
  {
    ...nine,
    id: "yuzde",
    title: "Yüzde ve indirim",
    level: 2,
    history:
      "Dokuz Bölüm’ün tahıl ve değişim sorularında oranları kullanarak pay bulma örnekleri var. Bugün aynı düşünceyi yüz eş pay üzerinden ve % işaretiyle gösterebiliriz.",
    ask: "Seksen liralık bir kitap yüzde yirmi beş ucuzladı. Kaç lira ödersin?",
    idea: "Yüzde, yüz eş paydan kaçını aldığımızı söyler. %25, yüz payın yirmi beşidir. Yani 25/100 = 1/4. İndirim, ödeme sırasında toplamdan çıkarılan tutardır.",
    worked: [
      "Seksen lirayı dört eş paya böl. 80 ÷ 4 = 20 lira.",
      "Bir pay indirimdir. Yirmi lirayı fiyattan çıkar.",
      "80 − 20 = 60 lira ödersin. İndirimin kendisi 20 liradır.",
    ],
    lab: {
      knob: "İndirim yüzdesi",
      min: 0,
      max: 100,
      start: 25,
      try: "Önce yarı fiyatı, sonra hiç ücret alınmayan durumu bul.",
      run: (n) => ({
        result:
          "%" + n + " indirim → " + fmt(((100 - n) * 80) / 100, 2) + " lira",
        why:
          "Boyalı " +
          n +
          " payın değeri " +
          fmt((n * 80) / 100, 2) +
          " lira. Ödediğin kısım kalan " +
          (100 - n) +
          " pay.",
        art:
          dots(100, (i) =>
            box(
              32 + 18 * (i % 10),
              11 + 18 * Math.floor(i / 10),
              16,
              16,
              i < n ? teal : pale,
              2,
            ),
          ) +
          label(340, 61, "İndirim", teal, 20) +
          label(340, 96, "%" + n, ink, 28) +
          label(340, 149, "Kalan %" + (100 - n), muted, 20),
      }),
    },
    quiz: [
      "Kırk oyuncağın yüzde onu kırık. Kaç oyuncak kırık?",
      "4",
      "10",
      "36",
      "%10 = 10/100 = 1/10. Kırkı ona bölersen dört oyuncak bulursun.",
    ],
    uses: "Bir program yüz resmin ellisini doğru tanıdıysa doğruluk %50 olur. İki resimden birini doğru tanımak da %50 verir. Sonucu yorumlarken kaç resim denendiğini de sor.",
    link: 467,
  },
  {
    id: "tam-sayi",
    title: "Negatif tam sayılar · Borç ve varlık",
    level: 2,
    year: 628,
    when: "628 · Brahmagupta",
    history:
      "Brahmagupta, 628’de yazdığı eserde artı ve eksi miktarlarla işlemleri varlık ve borç üzerinden anlattı. Negatif sayılar daha önce Çin’de de kullanılmıştı.",
    ask: "Elinde iki lira, arkadaşına beş lira borcun var. Elindeki paranın hepsini verirsen ne durumda kalırsın?",
    idea: "Sıfırdan başlayıp birer adım sağa ya da sola giderek tam sayıları bulursun. Sağda pozitif sayılar, solda negatif sayılar var. Başındaki − işaretiyle −3, sıfırın üç adım solundadır. Sıfır iki tarafın sınırıdır.",
    worked: [
      "Elindeki iki lirayı +2, beş lira borcu −5 ile göster.",
      "Sıfırdan iki adım sağa git. Oradan beş adım sola dön.",
      "Sırayla 1, 0, −1, −2, −3. Sonuç 2 − 5 = −3. Üç lira borcun kaldı.",
    ],
    lab: {
      knob: "Elindeki lira",
      min: 0,
      max: 10,
      start: 2,
      try: "Borç beş lira. Önce borcu tam kapat, sonra bir lira daha kazan.",
      run: (n) => {
        const v = n - 5;
        const signed = (x: number) => String(x).replace("-", "−");
        return {
          result: n + " − 5 = " + signed(v),
          why:
            v === 0
              ? "Borç kadar paran var. Ödeyince geriye para veya borç kalmaz."
              : v > 0
                ? "Borcunu ödedikten sonra " + v + " liran kalır."
                : "Paranı verince hâlâ " + -v + " lira borcun olur.",
          art:
            label(109, 36, "Borç", red) +
            label(371, 36, "Artan para", teal) +
            line(26, 101, 454, 101, ink) +
            dots(
              11,
              (i) =>
                line(40 + 40 * i, 94, 40 + 40 * i, 110) +
                label(40 + i * 40, 142, signed(i - 5), ink, 21),
            ) +
            line(240, 61, 240, 113, ink) +
            circle(
              40 + n * 40,
              101,
              13,
              v < 0 ? red : v > 0 ? teal : gold,
              ink,
            ),
        };
      },
    },
    quiz: [
      "Dört liralık borcunun iki lirasını ödedin. Kalan borcu nasıl gösterirsin?",
      "−2",
      "+2",
      "−6",
      "Ödeme borcu azalttı. −4’ten iki adım sağa gelince −2’ye varırsın.",
    ],
    uses: "Bir oyunda kat numarasını böyle saklayabilirsin. Giriş katına 0 dersen bir kat aşağısı −1 olur.",
    sources: [bio("Brahmagupta"), china],
    link: 409,
  },

  {
    id: "asal",
    title: "Bölünebilme ve asal sayılar",
    level: 2,
    year: -300,
    when: "Yaklaşık MÖ 300 · Öklid",
    history:
      "İskenderiye’de çalışan Öklid, Elemanlar’ın dokuzuncu kitabında asal sayıların sonunun gelmediğini kanıtladı. Herhangi bir sonlu listeye sığmayacak bir asal bulabileceğini gösterdi.",
    ask: "On iki taşı ikişer ya da üçer dizebiliyorsun. On bir taşla, tek sıra yapmadan ve taş artırmadan, her sıraya birden fazla taş koyabilir misin?",
    idea: "Bir sayıyı kalansız bölen pozitif tam sayılara o sayının bölenleri diyoruz. 1’den büyük bir tam sayının sadece iki böleni varsa asaldır. Bunlar 1 ve kendisidir. Daha fazla böleni varsa bileşiktir. 1’in yalnız bir böleni vardır, bu yüzden ayrı durur.",
    worked: [
      "On iki taşı üç sıraya dörderli diz. 3 × 4 = 12. Demek ki 12 bileşik.",
      "On birde ikişer dizersen bir, üçer dizersen iki taş artar.",
      "Dört veya daha çok sıra yapsan her sıraya en çok iki taş sığar. İkişer dizmenin olmadığını zaten gördün.",
      "Geriye sadece 1 × 11 ve 11 × 1 kalır. 11 asaldır.",
    ],
    lab: {
      knob: "Taş sayısı",
      min: 1,
      max: 18,
      start: 11,
      try: "Bir taşı artır. Sonra on üç taş yap. Hangi dizilişlerde birden çok dolu sıra oluşuyor?",
      run: (n) => {
        const div = Array.from({ length: n }, (_, i) => i + 1).filter(
          (d) => n % d === 0,
        );
        const h = div.length > 2 ? div[1] : 1,
          w = n / h,
          gap = Math.min(43, 425 / w, 132 / h);
        return {
          result:
            n === 1 ? "1 ayrı bir durum" : n + (h > 1 ? " bileşik" : " asal"),
          why:
            "Pozitif bölenler " +
            div.join(", ") +
            ". " +
            (n === 1
              ? "Yalnız bir bölen var."
              : h === 1
                ? "Sadece bir sıraya ya da tek tek dizebilirsin."
                : h + " sıra yapınca her sıraya " + w + " taş düşer."),
          art:
            dots(n, (i) =>
              bead(
                240 + ((i % w) - (w - 1) / 2) * gap,
                82 + (Math.floor(i / w) - (h - 1) / 2) * gap,
                h > 1 ? teal : blue,
                gap * 0.38,
              ),
            ) + label(240, 182, h + " × " + w + " = " + n, ink, 24),
        };
      },
    },
    quiz: [
      "Aşağıdaki sayılardan hangisi asaldır?",
      "7",
      "9",
      "1",
      "Yediyi sadece 1 ve 7 kalansız böler. Dokuzu ayrıca 3 böler. Birin yalnız bir böleni vardır.",
    ],
    uses: "Bir program 35’i 2’den başlayarak böler. 5’i denediğinde 5 × 7 = 35 olduğunu görür. Artık 35’in bileşik olduğunu bilir ve aramayı bitirir.",
    sources: [
      primes,
      [
        "Clark Üniversitesi · Öklid IX.20",
        "https://mathcs.clarku.edu/~djoyce/java/elements/bookIX/propIX20.html",
      ],
    ],
    link: 404,
  },
  {
    id: "ebob-ekok",
    title: "EBOB ve EKOK · Eşit parçalar ve tekrar",
    level: 2,
    year: -300,
    when: "Yaklaşık MÖ 300 · Elemanlar VII",
    history:
      "Öklid, Elemanlar’ın yedinci kitabında iki sayının en büyük ortak bölenini ve en küçük ortak katını bulmayı anlattı. Bugün bir program da sayılar küçüldükçe aynı hesabı tekrarlayabilir.",
    ask: "Altı ve sekiz birimlik iki ip var. Artık bırakmadan ikisini de aynı boy parçalara kesmek istiyorsun. En uzun parça kaç birim? Peki bu ipleri uç uca tekrarlarsan uçlar ilk nerede buluşur?",
    idea: "İki sayıyı da kalansız bölen en büyük sayıya EBOB deriz. Bir sayıyı kendisine tekrar tekrar ekleyerek katlarını buluruz. İkisinin de katı olan en küçük pozitif sayıya EKOK deriz.",
    worked: [
      "6’nın bölenleri 1, 2, 3, 6. 8’in bölenleri 1, 2, 4, 8. Ortak olanlar 1 ve 2.",
      "En büyüğü 2. İpleri ikişer birim kesince birinden üç, öbüründen dört parça çıkar.",
      "6’nın katlarını sırala. 6, 12, 18, 24. Şimdi 8’in katlarını say. 8, 16, 24.",
      "İlk buluşma 24. Dört kısa ipi uç uca koy. Yanına da üç uzun ip diz. Aynı yerde biterler.",
    ],
    lab: {
      knob: "İkinci ipin boyu",
      min: 2,
      max: 12,
      start: 8,
      try: "İkinci ipi dokuz birim yap. Her iki rengin de parça boyuna bak. Sonra on iki birimi dene.",
      run: (n) => {
        const d = gcd(n, 6),
          m = (n * 6) / d;
        const rope = (len: number, y: number, c: string) =>
          label(35, y + 26, len) +
          dots(len / d, (i) =>
            box(65 + i * d * 32, y, d * 32 - 4, 38, c, 7, ink),
          ) +
          dots(len, (i) => circle(79 + i * 32, y + 19, 4, cream));
        return {
          result: "EBOB " + d + " · EKOK " + m,
          why:
            "Her parçada " +
            d +
            " nokta var. Uç uca tam iplerle ilk ortak uzunluk " +
            m / 6 +
            " × 6 = " +
            m / n +
            " × " +
            n +
            " = " +
            m +
            ".",
          art:
            rope(6, 24, teal) +
            rope(n, 86, blue) +
            label(240, 173, "Parça boyu " + d + " birim", ink, 22),
        };
      },
    },
    quiz: [
      "Dört ve altı için önce EBOB’u, sonra EKOK’u bul.",
      "2 ve 12",
      "12 ve 2",
      "2 ve 24",
      "Her ikisini de bölen en büyük sayı 2. Dördün katları 4, 8, 12 diye, altının katları 6, 12 diye gider. İlk ortak kat 12.",
    ],
    uses: "Bir program bir ışığı dört saniyede bir, diğerini altı saniyede bir yakıyor. Işıkları birlikte başlatırsan on iki saniye sonra yeniden birlikte yanarlar.",
    sources: [
      [
        "Clark Üniversitesi · Öklid VII.2",
        "https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII2.html",
      ],
      [
        "Clark Üniversitesi · Öklid VII.34",
        "https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII34.html",
      ],
    ],
    link: 404,
  },
  {
    id: "us",
    title: "Üs ve kuvvet · Her adımda iki kat",
    level: 2,
    year: -2000,
    when: "Yaklaşık MÖ 2000 · Mezopotamya",
    history:
      "Senkerah’tan kalan iki tablette sayıların kare ve küp değerlerini gösteren tablolar var. Bir sayıyı kendisiyle çarpma fikri, bugün kullandığımız küçük üst rakamdan çok daha eski.",
    ask: "Bir kâğıdın var. Her turda elindeki her kâğıdın bir kopyasını daha alıyorsun. Üç tur sonunda kaç kâğıdın olur?",
    idea: "2³, ikinin üçüncü kuvveti diye okunur. Büyük yazılan 2’ye taban, küçük yazılan 3’e üs denir. Üs burada kaç tane 2’yi yan yana çarpacağını söyler. İkinci kuvvete kare, üçüncüye küp de denir.",
    worked: [
      "Başlangıçta bir kâğıt var. Bir turda 1 × 2 = 2 olur.",
      "İkinci turda 2 × 2 = 4 kâğıdın olur.",
      "Üçüncü turda 4 × 2 = 8. Kısaca 2³ = 2 × 2 × 2 = 8.",
      "Bir tur geri gitmek ikiye bölmek demektir. 2¹ = 2’den bir tur geri git. 2⁰ = 1.",
    ],
    lab: {
      knob: "İkiye katlama turu",
      min: 0,
      max: 6,
      start: 2,
      try: "Sıfır turdan başla. Her turdan önce bir sonraki kâğıt sayısını tahmin et.",
      run: (n) => {
        const count = 2 ** n,
          w = Math.min(count, 8),
          h = count / w;
        return {
          result: "2" + "⁰¹²³⁴⁵⁶"[n] + " = " + count,
          why: n
            ? "Önceden " +
              count / 2 +
              " kâğıt vardı. Bir o kadar daha ekledin. " +
              count / 2 +
              " × 2 = " +
              count +
              "."
            : "Tek bir kâğıtla başladın. Henüz kopya almadığın için hâlâ bir tane var.",
          art: dots(count, (i) =>
            box(
              221 + ((i % w) - (w - 1) / 2) * 48,
              91 + (Math.floor(i / w) - (h - 1) / 2) * 23,
              38,
              18,
              i < count / 2 ? teal : gold,
              2,
              ink,
            ),
          ),
        };
      },
    },
    quiz: [
      "Bir noktayla başla. Her adımda nokta sayısını üç katına çıkar. İki adım sonunda kaç nokta var?",
      "9",
      "6",
      "8",
      "İlk adımda 3, ikinci adımda 3 × 3 = 9 nokta olur. 3² = 9.",
    ],
    uses: "Bir düğme açık veya kapalı olabilir. Her yeni düğme önceki bütün ayarların sayısını iki katına çıkarır. Üç bağımsız düğmenin 2³ = 8 ayarı vardır.",
    sources: [babylon],
    link: 401,
  },
  {
    id: "karekok",
    title: "Karekök · Alandan kenara dön",
    level: 2,
    year: -1900,
    when: "Yaklaşık MÖ 1900–1600 · Babil",
    history:
      "YBC 7289 adlı kil tablette bir karenin karşılıklı köşelerini birleştiren çizgiler bulunur. Bu çizgilere köşegen denir. Tablette köşegen boyunun kenara oranı olan √2 için çok yakın bir değer yazılıdır.",
    ask: "On altı küçük kareyi, boşluk ve çıkıntı kalmadan büyük bir kare yapacak şekilde nasıl dizersin? Bir kenara kaç küçük kare gelir?",
    idea: "Karenin alanı kenar uzunluğunun kendisiyle çarpımıdır. Tersine, alanı biliyorsak kenarı karekökle buluruz. √16, on altının karekökü diye okunur. Karekök işareti sıfır ya da daha büyük bir sayı verir. Bir kenarın boyu eksi olamaz.",
    worked: [
      "Üçerli üç sıra yap. 3² = 9. Kalan yedi kareyi de kullanmalısın.",
      "Dörderli dört sıra dene. 4² = 16. Tüm kareler yerleşti. √16 = 4.",
      "Eğer 17 birim karelik bir bahçe isteseydin kenarın 4’ten uzun, 5’ten kısa olması gerekirdi. Çünkü 16 < 17 < 25.",
    ],
    lab: {
      knob: "Birim kare sayısı",
      min: 1,
      max: 36,
      start: 15,
      try: "On beşten on altıya geç. Sonra bir kare daha ekle. Hangi sayılarda hiç parça artmıyor?",
      run: (n) => {
        const side = Math.floor(Math.sqrt(n)),
          extra = n - side ** 2;
        return {
          result: extra
            ? side + " < √" + n + " < " + (side + 1)
            : "√" + n + " = " + side,
          why: extra
            ? side +
              " × " +
              side +
              " kare dizince " +
              extra +
              " parça artar. Sonraki kare için " +
              ((side + 1) ** 2 - n) +
              " parça daha gerek."
            : "Bütün parçalar kullanıldı. " +
              side +
              " × " +
              side +
              " = " +
              n +
              ". Böyle sayılara tam kare denir.",
          art:
            dots(side ** 2, (i) =>
              box(
                133 - (side * 25) / 2 + (i % side) * 25,
                100 - (side * 25) / 2 + Math.floor(i / side) * 25,
                25,
                25,
                teal,
                0,
                cream,
              ),
            ) +
            label(361, 47, "Artan " + extra, ink, 21) +
            dots(extra, (i) =>
              box(
                289 + (i % 5) * 30,
                74 + Math.floor(i / 5) * 32,
                26,
                26,
                gold,
                2,
                ink,
              ),
            ),
        };
      },
    },
    quiz: [
      "Alanı 20 birim kare olan bir karenin kenar uzunluğu hangi iki sayı arasındadır?",
      "4 ile 5",
      "3 ile 4",
      "5 ile 6",
      "Dördün karesi 16, beşin karesi 25. 20 arada kaldığı için 4 < √20 < 5.",
    ],
    uses: "Bir çizim programında alanı verilen kare bir resmi oluşturmak için önce kenar uzunluğunu bulursun. Alan tam kare değilse noktaları tam sayıyla yerleştirmek için bir yuvarlama kuralı gerekir.",
    sources: [
      history("Babylonian_Pythagoras", "Babil’de kare köşegeni"),
      babylon,
    ],
    link: 401,
  },
];
