import type { Topic, Source } from "./model";
import {
  box,
  circle,
  dots,
  line,
  path,
  label,
  fmt,
  ink,
  teal,
  red,
  blue,
  gold,
  cream,
  pale,
  muted,
} from "./draw";

const mw = (page: string): Source => [
  "Wolfram MathWorld",
  "https://mathworld.wolfram.com/" + page + ".html",
];
const history = (title: string, page: string): Source => [
  "St Andrews · " + title,
  "https://mathshistory.st-andrews.ac.uk/" + page + "/",
];
const paper = (title: string, id: string): Source => [
  title,
  "https://arxiv.org/abs/" + id,
];
const clay = (slug: string, pdf: string, author: string): Source[] => [
  [
    "Clay Matematik Enstitüsü · Güncel durum",
    "https://www.claymath.org/millennium/" + slug + "/",
  ],
  [
    author + " · Resmî problem metni",
    "https://www.claymath.org/wp-content/uploads/2022/" + pdf + ".pdf",
  ],
];

function prime(n: number) {
  if (n < 2) return false;
  for (let k = 2; k * k <= n; k++) if (n % k === 0) return false;
  return true;
}

export const problems: Topic[] = [
  {
    id: "konigsberg",
    title: "Königsberg’in yedi köprüsü",
    year: 1735,
    when: "1735 · Euler’in çalışması",
    level: 2,
    status: "Çözüldü",
    link: 420,
    ask: "Bir yürüyüşte her köprüden tam bir kez geçebilir misin? Başladığın yere dönmen gerekmiyor.",
    history:
      "Königsberg’de nehir dört kara parçasını ayırıyordu. Euler, uzaklıkları ve sokakları bir yana bırakıp hangi kıyının hangisine kaç köprüyle bağlı olduğunu inceledi.",
    events: [
      ["1735", "Euler Arşivi’nin metin için verdiği yazım yılı."],
      ["1736", "Çözüm bu yılla anılan dergi cildinde yer aldı."],
      ["1741", "Euler Arşivi’ne göre cilt bu yıl basıldı."],
    ],
    idea: "Bir kara parçasını bir noktayla, köprüyü bir çizgiyle göster. Bu resme çizge denir. Bir noktadaki çizgi uçlarının sayısı onun derecesidir.",
    worked: [
      "Bir kıyıya gelip ayrılırsan iki köprü kullanırsın. Yolun ortasındaki her uğrayış böyle bir çift oluşturur.",
      "Yalnız başlangıç ve bitişte birer köprü eşsiz kalabilir. Tek dereceli nokta sayısı en çok ikidir.",
      "Königsberg’de dereceler 5, 3, 3 ve 3. Dördü de tek. Böyle bir yürüyüş imkânsız.",
    ],
    lab: {
      knob: "Ek köprü",
      min: 0,
      max: 2,
      start: 0,
      try: "Önce A ile D’yi, sonra B ile C’yi bağlayan birer köprü ekle. Uçlardaki sayılara bak.",
      run: (n) => {
        const deg = [5, 3, 3, 3];
        if (n) {
          deg[0]++;
          deg[3]++;
        }
        if (n === 2) {
          deg[1]++;
          deg[2]++;
        }
        const points = [
          [112, 100],
          [247, 40],
          [247, 160],
          [388, 100],
        ];
        const links =
          "M112 100Q142 0 247 40M112 100Q177 63 247 40M112 100Q142 200 247 160M112 100Q177 137 247 160M112 100H388M247 40L388 100M247 160L388 100";
        const art =
          path(links, muted, 4) +
          (n ? path("M112 100Q252 59 388 100", teal, 5) : "") +
          (n === 2 ? line(247, 40, 247, 160, teal, 5) : "") +
          dots(
            4,
            (i) =>
              circle(points[i][0], points[i][1], 27, deg[i] % 2 ? red : teal) +
              label(
                points[i][0],
                points[i][1] + 6,
                "ABCD"[i] + "·" + deg[i],
                cream,
                18,
              ),
          );
        return {
          result:
            4 -
            2 * n +
            " tek derece · " +
            ["Yol yok", "B’den C’ye yol var", "Kapalı tur var"][n],
          why: [
            "Her köprüden tam bir kez geçen bir yol için dört ayrı uç gerekir. Tek bir yürüyüşün en çok iki ucu olabilir.",
            "B → A → B → D → A → C → A → D → C bir örnektir. Aynı yerleri bağlayan çizgiler ayrı köprülerdir.",
            "Önceki yolun sonuna C → B ekle. Her köprü bir kez kullanılır.",
          ][n],
          art,
        };
      },
    },
    explore: [
      [
        0,
        "A’daki 5 köprüyü geliş ve gidiş diye ikişer eşle. Biri artar. Dört kıyıda da artan var ama yürüyüşün yalnız iki ucu var.",
      ],
      [
        1,
        "Yeni köprü A’daki sayıyı 6’ya, D’dekini 4’e çıkarır. Artık yalnız B ve C kırmızı. Yola B’de başlayıp C’de bitebilirsin.",
      ],
      [
        2,
        "C’den B’ye eklenen köprüyle son iki sayı da çift oldu. Bu köprüyü sona saklarsan başladığın yere dönersin.",
      ],
    ],
    terms: [
      [
        "Çizge",
        "Yerleri noktalarla, aralarındaki bağlantıları çizgilerle gösteren şekil.",
        "graph",
      ],
      [
        "Derece",
        "Bir noktaya değen çizgi uçlarının sayısı.",
        "degree of a vertex",
      ],
      [
        "Tek ve çift",
        "İkişer ayırınca bir tane artıyorsa sayı tek, hiç artmıyorsa çifttir.",
        "odd and even",
      ],
      [
        "Kapalı tur",
        "Başladığın yere döndüğün yürüyüş. Bu deneyde her köprüyü tam bir kez geçiyorsun.",
        "Eulerian circuit",
      ],
    ],
    uses: "Her bağlantıyı tam bir kez işleyen bir çizim makinesinde kalemi kaldırmadan tek geçişin mümkün olup olmadığını böyle sınarsın.",
    sources: [
      [
        "Euler Arşivi · E53",
        "https://scholarlycommons.pacific.edu/euler-works/53/",
      ],
      mw("KoenigsbergBridgeProblem"),
    ],
  },
  {
    id: "dort-renk",
    title: "Dört renk teoremi",
    year: 1852,
    when: "1852 · Harita sorusu",
    level: 2,
    status: "Çözüldü",
    link: 420,
    ask: "Komşu ülkeler farklı renkte olacaksa her düz haritaya dört boya yeter mi?",
    history:
      "Francis Guthrie, İngiltere’nin bölgelerini boyarken bu soruyu sordu. Appel ile Haken, olası en küçük karşı örneğin içinde mutlaka çıkacak desenler belirledi. Bilgisayar yardımıyla bu desenlerin hiçbirinin böyle bir örnekte bulunamayacağını gösterdiler.",
    events: [
      [
        "1852",
        "Guthrie’nin sorusu kardeşi aracılığıyla Augustus De Morgan’a ulaştı.",
      ],
      [
        "1879 ve 1890",
        "Kempe bir kanıt sundu. Heawood, kanıttaki hatayı buldu.",
      ],
      ["1976", "Kenneth Appel ve Wolfgang Haken çözümü duyurdu."],
      [
        "1977",
        "İki bölümlük kanıt yayımlandı. İkinci bölümün ortak yazarlarından biri John Koch’tu.",
      ],
    ],
    idea: "Her bölge tek parça olsun. Bir sınır boyunca yan yana gelen bölgeler komşudur. Yalnız bir noktada değmeleri yetmez. Teorem, haritayı boyamak için en fazla dört renk gerektiğini söyler.",
    worked: [
      "Dıştaki üç bölgenin her biri diğer ikisine komşu. Bu yüzden üç farklı renk kullan.",
      "Ortadaki üçgen üç bölgeyle de komşu. Önceki üç renkten hangisini alsa bir komşusuyla aynı olur.",
      "Dördüncü renk burada gerekli. Her haritaya yeterli olduğunu göstermek için genel kanıt gerekir.",
    ],
    lab: {
      knob: "Orta bölgenin renk numarası",
      min: 1,
      max: 4,
      start: 2,
      try: "Renkleri sırayla dene. Hangi seçimde aynı numaralı iki bölge ortak sınır paylaşmıyor?",
      run: (n) => {
        const colors = [blue, red, teal, gold];
        return {
          result:
            n === 4
              ? "Dört bölge, dört ayrı renk"
              : "Orta bölge " + n + " ile çakışıyor",
          why:
            n === 4
              ? "Ortadaki 4 ile dıştaki 1, 2 ve 3 birbirinden farklı."
              : "Orta üçgen ile dıştaki " +
                n +
                " numaralı bölge aynı rengi taşıyor.",
          art:
            path("M30 12H240V50L130 148L30 188Z", ink, 3, colors[0]) +
            path("M240 12H450V188L350 148L240 50Z", ink, 3, colors[1]) +
            path("M30 188L130 148H350L450 188Z", ink, 3, colors[2]) +
            path("M130 148L240 50L350 148Z", ink, 3, colors[n - 1]) +
            label(105, 78, 1, cream, 27) +
            label(375, 78, 2, cream, 27) +
            label(240, 178, 3, cream, 25) +
            label(240, 123, n, n === 4 ? ink : cream, 30),
        };
      },
    },
    explore: [
      [
        1,
        "Ortadaki üçgenin sol kenarını izle. Kenarın iki yanında da mavi 1 var. Bu iki bölge aynı sınırı paylaşıyor.",
      ],
      [
        3,
        "Üçgen şimdi soldan farklı. Alt kenarın iki yanında da yeşil 3 var. Çakışma bu kez alta taşındı.",
      ],
      [
        4,
        "Üçgenin kenarlarının dışında 1, 2 ve 3 var. Sarı 4 hiçbirinde yok. Bu yüzden üç kenarda da renkler artık farklı.",
      ],
    ],
    terms: [
      ["Bölge", "Haritada tek renkle boyadığımız bir parça.", "region"],
      [
        "Komşu",
        "Bir sınır boyunca yan yana duran iki bölgenin birbirine göre durumu. Tek noktada değmek yetmez.",
        "adjacent",
      ],
      [
        "Teorem",
        "Doğru olduğu bir kanıtla gösterilmiş matematik cümlesi.",
        "theorem",
      ],
    ],
    uses: "Bilgisayar destekli kanıtta, incelenen sonlu listenin neden tüm olasılıkları kapsadığı da kanıtlanır. Çok sayıda rastgele harita boyamak bu adımın yerini tutamaz.",
    sources: [
      [
        "Georgia Tech · Dört renk ve kanıtın yapısı",
        "https://thomas.math.gatech.edu/FC/fourcolor.html",
      ],
      history("Dört renk", "HistTopics/The_four_colour_theorem"),
    ],
  },
  {
    id: "collatz",
    title: "Collatz sorusu · Her yol bire varır mı?",
    year: 1937,
    when: "1937 · Collatz’a atfedilen soru",
    level: 2,
    status: "Açık",
    link: 438,
    ask: "Bir sayı seç. İki basit kuralı tekrar tekrar uygularsan mutlaka 1’e gelir misin?",
    history:
      "Lothar Collatz, bir sayının başka bir sayıya gönderilmesiyle oluşan yolları inceliyordu. Sorunun kökeni 1930’lara uzanır. İlk anlatım tarihi konusunda kaynaklar farklı ayrıntılar verir.",
    events: [
      ["1937", "St Andrews biyografisi bu yılı öneri tarihi olarak verir."],
      [
        "2019",
        "Terence Tao, logaritmik yoğunluk denen özel bir ölçüye göre neredeyse tüm başlangıçlar için güçlü bir küçülme sonucu sundu.",
      ],
      ["2026", "Her pozitif tam sayı için 1’e varış henüz kanıtlanmadı."],
    ],
    idea: "Pozitif bir tam sayıyla başla. Çiftse ikiye böl. Tekse üçle çarpıp bir ekle. Çıkan sayıyla yeniden başla. 1’e ilk gelişinde dur.",
    worked: [
      "6 çift. Yarısı 3.",
      "3 tek. Üç tane 3 ve bir fazlası 10.",
      "10 → 5 → 16 → 8 → 4 → 2 → 1. 6’dan 1’e sekiz adımda geldik.",
      "Sayı bazen büyüyor. Her adımda küçüldüğü için biter diyemeyiz.",
    ],
    lab: {
      knob: "Başlangıç sayısı",
      min: 1,
      max: 30,
      start: 6,
      try: "6 yerine 7’yi, sonra 27’yi seç. Bir fazlası bile yolun uzunluğunu değiştirebilir.",
      run: (n) => {
        const a = [n];
        let x = n;
        for (let i = 0; x !== 1 && i < 150; i++) {
          x = x % 2 ? 3 * x + 1 : x / 2;
          a.push(x);
        }
        const high = Math.max(...a),
          xx = (i: number) => 40 + (400 * i) / Math.max(1, a.length - 1),
          yy = (v: number) => 152 - (102 * (v - 1)) / Math.max(1, high - 1);
        return {
          result: a.length - 1 + " adım · En büyük değer " + fmt(high),
          why:
            n === 1
              ? "Başlangıç zaten 1. Adım gerekmiyor."
              : "İlk geçiş " +
                a.slice(0, 2).join(" → ") +
                ". Sağdaki son nokta 1. Bu yol yalnız seçtiğin sayıyı sınar.",
          art:
            label(240, 27, "Adım ilerledikçe sayının değeri", ink, 19) +
            line(40, 152, 440, 152, muted, 2) +
            path(
              a.map((v, i) => (i ? "L" : "M") + xx(i) + " " + yy(v)).join(" "),
              teal,
              3,
            ) +
            circle(40, yy(n), 6, blue) +
            circle(xx(a.length - 1), yy(1), 5, red) +
            label(40, 184, n, blue) +
            label(440, 184, "Son · 1", red, 18, "end"),
        };
      },
    },
    explore: [
      [
        6,
        "6 çift, yarısı 3. 3 tek, üç katına 1 ekleyince 10 olur. Çizgi 16’ya kadar çıkıp 8 adımda sağdaki kırmızı noktaya iner.",
      ],
      [
        7,
        "7 tek olduğu için ilk adımda 7 × 3 + 1 = 22’ye çıkarsın. Başlangıç yalnız 1 arttı ama bu yol 16 adım sürdü.",
      ],
      [
        27,
        "27’den başlayınca tepe 9.232’ye çıkar. Çizgi yine 1’e iner ama bu kez 111 adımda. Çizimin ölçeği yeni tepeye göre değişti.",
      ],
    ],
    terms: [
      [
        "Tek sayı",
        "İkiye bölünce 1 artan tam sayı. Örneğin 7, üç çift ve bir artan eder.",
        "odd number",
      ],
      [
        "Çift sayı",
        "İkiye kalansız bölünen tam sayı. Örneğin 6, üç çift eder.",
        "even number",
      ],
      [
        "Adım",
        "O anki sayıya kuralı bir kez uygulayıp yeni sayı elde etmek.",
        "step",
      ],
      [
        "Varsayım",
        "Burada, her pozitif tam sayıdan başlayınca sonunda 1’e varılacağına dair henüz kanıtlanmamış iddia.",
        "conjecture",
      ],
    ],
    uses: "Bir programın döngüden çıkıp çıkmayacağını araştırıyorsun. Genel bir çözüm için başka bir döngüye düşme ve sınırsız büyüme olasılıklarını birlikte ele almak gerekir.",
    sources: [
      history("Collatz", "Biographies/Collatz"),
      paper("Tao · Yörüngeler", "1909.03562"),
      mw("CollatzConjecture"),
    ],
  },
  {
    id: "goldbach",
    title: "Goldbach · Bir çifti iki asala ayırmak",
    year: 1742,
    when: "1742 · Goldbach ve Euler",
    level: 2,
    status: "Açık",
    link: 433,
    ask: "4’ten başlayarak her çift sayıyı iki asal sayının toplamı olarak yazabilir misin?",
    history:
      "Goldbach’ın Euler’e mektubunda 1 de asal sayılıyordu. Bugün güçlü Goldbach varsayımı denen soruyu Euler’in iki sayılı biçimiyle inceliyoruz.",
    events: [
      [
        "1742",
        "Goldbach ile Euler’in mektupları sorunun farklı biçimlerini içerdi.",
      ],
      [
        "2013",
        "Harald Helfgott zayıf biçimi kanıtladı. 5’ten büyük her tek sayı üç asalın toplamıdır.",
      ],
      ["2026", "İki asalla ilgili güçlü biçim hâlâ açık."],
    ],
    idea: "Asal sayı 1’den büyük bir tam sayıdır. Pozitif bölenleri yalnız 1 ve kendisidir. Aynı asalı iki kez kullanabilirsin. 2’den büyük her çift sayı için bir uygun asal çifti bulmak yeterli.",
    worked: [
      "12 için önce 2’yi dene. Geriye 10 kalır. 10, 2 ile 5’in çarpımı olduğu için asal olamaz.",
      "3’ü denersen kalan 9 olur. 9 da 3’e bölünür.",
      "5’i seçersen 7 kalır. 5 ve 7 asal. Böylece 12 için bir örnek buldun.",
    ],
    lab: {
      knob: "Çift sayının yarısı",
      min: 2,
      max: 25,
      start: 12,
      try: "Yarıyı 5 yap. Toplamı 10 olan hangi iki farklı ayrılışı görüyorsun?",
      run: (n) => {
        const a = Array.from({ length: n - 1 }, (_, i) => i + 2).filter(
          (p) => prime(p) && prime(2 * n - p),
        );
        const h = 152 / a.length;
        return {
          result: 2 * n + " için " + a.length + " asal çifti",
          why: "Önce küçük asalı seçtik. Kalanın da asal olduğu her durumda bir satır çizdik. Yer değişimini yeniden saymadık.",
          art:
            label(240, 26, "Toplam " + 2 * n) +
            dots(a.length, (i) => {
              const p = a[i],
                y = 45 + i * h;
              return (
                box(22, y, (215 * p) / n, h - 9, blue, 3) +
                box(
                  22 + (215 * p) / n,
                  y,
                  (215 * (2 * n - p)) / n,
                  h - 9,
                  teal,
                  3,
                ) +
                label(240, y + h / 2 + 2, p + " + " + (2 * n - p), cream, 19)
              );
            }),
        };
      },
    },
    explore: [
      [
        2,
        "Yarıyı 2 seçince hedef 4 olur. Mavi ve yeşil parçalar eşit. Aynı asalı iki kez kullanabilirsin, 2 + 2 = 4.",
      ],
      [
        5,
        "İki çubuk da 10’a ulaşıyor. Üstte mavi 3’ü yeşil 7 tamamlıyor. Altta iki eşit parça var, 5 + 5 = 10.",
      ],
      [
        6,
        "Hedef 12’ye çıkınca yalnız 5 + 7 kalır. Örneğin 3’ü tamamlarken 9 gerekir ama 9, 3’e de bölündüğü için asal sayılmaz.",
      ],
    ],
    terms: [
      [
        "Asal sayı",
        "Yalnız 1’e ve kendisine kalansız bölünen, 1’den büyük pozitif tam sayı.",
        "prime number",
      ],
      [
        "Yarı",
        "Bir bütünü iki eşit parçaya ayırdığında aldığın bir parça.",
        "half",
      ],
      [
        "Asal çifti",
        "Toplamı hedefi veren iki asal. Bu tabloda 3 + 7 ile 7 + 3 aynı çifti gösterir.",
        "pair of primes",
      ],
    ],
    uses: "Bir sınırın altındaki asalları önceden işaretleyen bir programla çok sayıda çifti tarayabilirsin. Sonlu bir tablo, ondan daha büyük tüm sayıları kapsamaz.",
    sources: [
      mw("GoldbachConjecture"),
      paper("Helfgott · Üçlü Goldbach", "1312.7748"),
    ],
  },
  {
    id: "ikiz-asallar",
    title: "İkiz asallar · İki adımlık aralık",
    year: 1849,
    when: "1849 · De Polignac’ın genel sorusu",
    level: 2,
    status: "Açık",
    link: 433,
    ask: "Sayı doğrusu boyunca ne kadar uzağa gitsen de aralarında yalnız 2 fark bulunan iki asal daha bulabilir misin?",
    history:
      "Alphonse de Polignac, ardışık asalların arasındaki her pozitif çift farkın sonsuz kez görülmesini öngördü. İkiz asallar bu geniş sorunun farkı 2 olan örneği.",
    events: [
      ["1849", "De Polignac genel varsayımını yayımladı."],
      [
        "2013 ve 2014",
        "Yitang Zhang sabit bir sınırın altında sonsuz kez asal aralığı bulunduğunu kanıtladı. Çalışması 2013’te kabul edildi, 2014’te basıldı.",
      ],
      ["2014", "Polymath ekibi koşulsuz üst sınırı 246’ya indirdi."],
      ["2026", "Tam 2 farkı için sonsuzluk açık."],
    ],
    idea: "3 ile 5 ve 5 ile 7 ikiz asal çiftleridir. İkiz olan iki asalın arasında yalnızca bir tam sayı vardır. Çok büyük bir örnek bulmakla sonsuz sayıda örnek olduğunu kanıtlamak farklı işlerdir.",
    worked: [
      "11 ve 13 asaldır. 13 − 11 = 2, yani ikizdirler.",
      "13’ten sonraki asal 17. 17 − 13 = 4. Bu ikisi ardışık olsa da ikiz sayılmaz.",
      "17 ve 19 ise yine ikizdir.",
    ],
    lab: {
      knob: "Sıradaki onlu grup",
      min: 0,
      max: 12,
      start: 1,
      try: "Grubu bir artır. Bir grubun içinde ikiz göremeyince sonraki gruba da bak.",
      run: (n) => {
        const b = 10 * n,
          pairs = Array.from({ length: 9 }, (_, i) => i + b).filter(
            (p) => prime(p) && prime(p + 2),
          );
        return {
          result:
            b + " ile " + (b + 10) + " arasında " + pairs.length + " çift",
          why: "Dolu noktalar asalları gösterir. Yaylar bu aralığın içinde kalan ikizleri bağlıyor. Bu aralıkta çift bulmak, sonsuz sayıda çift olduğunu kanıtlamaz.",
          art:
            line(30, 114, 450, 114, muted, 2) +
            dots(
              11,
              (i) =>
                circle(
                  30 + i * 42,
                  114,
                  10,
                  prime(i + b) ? blue : cream,
                  ink,
                  2,
                ) + label(30 + i * 42, 156, b + i, ink, 17),
            ) +
            pairs
              .map((p) =>
                path("M" + (30 + 42 * (p - b)) + " 101q42 -110 84 0", red, 4),
              )
              .join(""),
        };
      },
    },
    explore: [
      [
        1,
        "11’den 13’e iki adım var. İki uç da mavi, yani asal. Üstlerindeki yay onları eşler. Aynı fark 17 ile 19’da da var.",
      ],
      [
        2,
        "Bu kez yalnız 23 ve 29 mavi. Aralarında 6 adım olduğu için onları birleştiren bir yay yok.",
      ],
      [
        4,
        "41 ile 43 arasında yine bir yay var. 47 de mavi ama yanına 45 ya da 49 gerekirdi. Biri 5’e, diğeri 7’ye bölünür.",
      ],
    ],
    terms: [
      [
        "Asal",
        "1’den büyük olup yalnız 1’e ve kendisine tam bölünen pozitif tam sayı.",
        "prime",
      ],
      [
        "Fark",
        "Büyük sayıdan küçüğü çıkarınca kalan adım sayısı.",
        "difference",
      ],
      [
        "İkiz asallar",
        "Aralarında tam iki adım bulunan iki asal sayı.",
        "twin primes",
      ],
    ],
    uses: "Eleme algoritmasıyla asalları bulup bir önceki asalla farklarını kaydedebilirsin. Bilgisayardaki sınırlı aralıkla sonsuz bir dizi arasındaki ayrım burada belirleyici.",
    sources: [
      mw("TwinPrimeConjecture"),
      mw("dePolignacsConjecture"),
      [
        "Zhang · Annals of Mathematics",
        "https://annals.math.princeton.edu/2014/179-3/p07",
      ],
      paper("Polymath · 246 sınırı", "1407.4897"),
    ],
  },
  {
    id: "fermat",
    title: "Fermat’nın son teoremi",
    year: 1630,
    when: "1630’lar · Kitap kenarındaki not",
    level: 3,
    status: "Çözüldü",
    link: 433,
    ask: "3² + 4² = 5². Kareler yerine küpler kullanırsan böyle tam bir eşitlik kurabilir misin?",
    history:
      "Pierre de Fermat, Diophantos’un kitabının kenarına bir iddia yazdı. Andrew Wiles’ın çözümü, sayılar arasındaki bu soruyu farklı bir alana, eğrilerle özel simetrilere sahip fonksiyonlar arasındaki ilişkiye taşıdı.",
    events: [
      ["1630’lar", "Fermat’nın notunun tarihi yaklaşık biliniyor."],
      [
        "1980’ler",
        "Frey ve Serre’nin fikirlerini izleyen Ribet, varsayımsal karşı örnekle modülerlik arasındaki bağı kanıtladı.",
      ],
      ["1993", "Wiles çözümünü anlattı. Denetim sırasında bir boşluk bulundu."],
      [
        "1994 ve 1995",
        "Wiles, Richard Taylor ile çalışarak eksik adımı onardı. Wiles’ın makalesi ve Taylor ile birlikte yazdığı tamamlayıcı makale 1995’te basıldı.",
      ],
    ],
    idea: "aⁿ işareti, a sayısını n kez çarpan olarak kullan demektir. Teorem, n ikiden büyük bir tam sayıysa aⁿ + bⁿ = cⁿ eşitliğinin pozitif tam sayı çözümü olmadığını söyler.",
    worked: [
      "n = 2 için 3 × 3 = 9 ve 4 × 4 = 16. Toplam 25, yani 5 × 5.",
      "n = 3 için 27 + 64 = 91. Bu sayı 4³ = 64 ile 5³ = 125 arasındadır.",
      "Bu örnekte hiçbir pozitif tam sayı c işe yaramaz. Başka a ve b değerleri için genel kanıt gerekir.",
    ],
    lab: {
      knob: "Üs",
      min: 2,
      max: 7,
      start: 2,
      try: "Üssü artır. Toplamın 5’in aynı kuvvetine göre nasıl değiştiğine bak.",
      run: (n) => {
        const a = 3 ** n,
          b = 4 ** n,
          c = 5 ** n;
        return {
          result: fmt(a + b) + (a + b === c ? " = " : " < ") + fmt(c),
          why:
            "İlk çubukta 3 ve 4’ün kuvvetleri yan yana. Alt çubukta 5’in kuvveti var. Aradaki fark " +
            fmt(c - a - b) +
            ".",
          art:
            label(24, 35, "3 ve 4’ün kuvvetleri", ink, 19, "start") +
            box(24, 48, (432 * a) / c, 40, teal, 0) +
            box(24 + (432 * a) / c, 48, (432 * b) / c, 40, blue, 0) +
            label(24, 127, "5’in kuvveti", ink, 19, "start") +
            box(24, 140, 432, 40, red, 0),
        };
      },
    },
    explore: [
      [
        2,
        "Üstteki parçaların uzunlukları 3 × 3 = 9 ve 4 × 4 = 16. Birlikte 25 ederler, tam alttaki 5 × 5 kadar.",
      ],
      [
        3,
        "Her sayıyı bir kez daha kendisiyle çarpınca üstte 27 + 64 = 91, altta 125 var. Kırmızı çubuk 34 birim daha uzun.",
      ],
      [
        4,
        "Üstte 81 + 256 = 337, altta 625 var. Fark 288’e çıktı. Yalnız 3, 4 ve 5’i izlemek başka sayıların durumunu belirlemez.",
      ],
    ],
    terms: [
      [
        "Üs",
        "Üste yazılan küçük sayı. Burada aynı sayıyı kaç kez çarpan olarak kullandığını gösterir.",
        "exponent",
      ],
      [
        "Kare",
        "Bir sayıyı kendisiyle çarptığında çıkan sonuç. 3² = 3 × 3.",
        "square",
      ],
      [
        "Küp",
        "Aynı sayının üç kopyasını çarpınca çıkan sonuç. 3³ = 3 × 3 × 3.",
        "cube",
      ],
      ["<", "Soldaki sayı sağdakinden küçüktür.", "less than"],
    ],
    uses: "Kanıtın iskeleti bir çelişkidir. Karşı örnekten kurulacak özel eliptik eğri Ribet’in sonucuna göre modüler olamazdı. Wiles’ın kanıtı bu tür her eğrinin bir modüler formla eşleştiğini gösterdi.",
    sources: [
      history("Fermat", "HistTopics/Fermat%27s_last_theorem"),
      ["Wiles · 1995", "https://annals.math.princeton.edu/1995/141-3/p01"],
      [
        "Taylor ve Wiles · 1995",
        "https://annals.math.princeton.edu/1995/141-3/p02",
      ],
    ],
  },
  {
    id: "durma",
    title: "Bir program hep çalışır mı?",
    year: 1936,
    when: "1936 · Karar probleminin sınırları",
    level: 3,
    status: "Çözüldü",
    link: 438,
    ask: "Herhangi bir programın kodu ve girdisi verilse o programın bir gün durup durmayacağını hep doğru söyleyen bir program yazabilir misin?",
    history:
      "Hilbert ve Ackermann, birinci dereceden mantıkta verilen bir cümlenin tüm yorumlarda doğru olup olmadığını belirleyecek bir yöntem arıyordu. Church ve Turing ayrı yollardan olumsuz yanıt verdi. Burada yakın akrabası olan modern durma problemini inceliyoruz.",
    events: [
      ["1928", "Hilbert ve Ackermann genel karar sorusunu formüle ettiler."],
      [
        "1936",
        "Church kendi yöntemiyle, Turing ise makinelerle hesaplamanın aşamayacağı sınırı gösterdi.",
      ],
      [
        "1936 ve 1937",
        "Turing’in makalesi bu yıllara ait ciltte basıldı. Modern durma probleminin yanıtı kesin. Tüm program ve girdilerde doğru yanıt verip duran tek algoritma yok.",
      ],
    ],
    idea: "Bir programın metnini de girdi olarak verebiliriz. Her program ve girdi için bir gün durur mu sorusunu yanıtlayan, kendisi hep duran bir H programı olduğunu varsayalım.",
    worked: [
      "T adlı bir tersleyici yaz. Kod olarak x alınca H’ye, x programının girdi olarak yine x verilince durup durmadığını sorsun.",
      "H durur derse T sonsuza kadar dönsün. H durmaz derse T dursun.",
      "T’ye kendi metnini ver. H hangi yanıtı üretirse üretsin T tam tersini yapar.",
      "Bu bir çelişki. Böyle bir H olamaz.",
    ],
    lab: {
      knob: "Gözlenen adım sayısı",
      min: 0,
      max: 9,
      start: 4,
      try: "Sayaç 6’dan başlıyor. Sıfıra gelince duran ve sıfırdan sonra bekleyen iki programın izlerini karşılaştır.",
      run: (n) => {
        const v = Math.max(6 - n, 0),
          done = n >= 6;
        return {
          result: done ? "A durdu · B bekliyor" : "A ve B aynı · Sayaç " + v,
          why: done
            ? "B’nin sıfırda hep beklediğini kuralından biliyoruz. Sırf uzun sürdüğü için böyle diyemezdik."
            : "Henüz iki iz de aynı. Eşit bir başlangıç, programların hep aynı davranacağını göstermez.",
          art:
            label(240, 28, "Gözlenen sayaç değerleri") +
            dots(
              2,
              (j) =>
                label(23, 83 + j * 65, j ? "B" : "A") +
                dots(10, (i) => {
                  const x = 62 + i * 43,
                    y = 76 + 65 * j,
                    on = i <= n && (j || i <= 6);
                  return (
                    circle(x, y, 18, on ? (j ? blue : teal) : pale) +
                    (on ? label(x, y + 6, Math.max(6 - i, 0), cream, 18) : "")
                  );
                }),
            ),
        };
      },
    },
    explore: [
      [
        0,
        "Her satırda yalnız ilk 6 görünüyor. Başlangıçta iki programın sayacı aynı. Henüz bir komut çalışmadı.",
      ],
      [
        5,
        "Her adımda 1 çıktığı için iki sıra da 6’dan 1’e geldi. Bu beş adımda A ile B’yi ayırt edecek bir fark yok.",
      ],
      [
        9,
        "A’da 0’dan sonra boş yerler var. B’de üç yeni 0 görüyorsun. A sıfırda bitti, B ise bekleme adımını tekrarlıyor.",
      ],
    ],
    terms: [
      [
        "Program",
        "Bilgisayarın hangi işlemleri hangi sırayla yapacağını söyleyen komutlar.",
        "program",
      ],
      [
        "Sayaç",
        "Bu deneyde 6’dan başlayıp her adımda bir azalan ve sıfırın altına inmeyen sayı.",
        "counter",
      ],
      [
        "Döngü",
        "Aynı komutlara geri dönüp onları yeniden çalıştırmak.",
        "loop",
      ],
      [
        "Durmak",
        "Programın çalışmasını bitirmesi. Ekrandaki sayının değişmemesi tek başına bunu göstermez.",
        "halt",
      ],
    ],
    uses: "Bir doğrulama aracı bazı programların durduğunu gösterebilir. Her keyfî program için daima kesin bir yanıt verme şartı kaldırılırsa yararlı yöntemler vardır.",
    sources: [
      [
        "Stanford · Turing makineleri",
        "https://plato.stanford.edu/entries/turing-machine/",
      ],
      [
        "Stanford · Hesaplanabilirlik",
        "https://plato.stanford.edu/entries/computability/",
      ],
    ],
  },
  {
    id: "hilbert-on",
    title: "Hilbert’in onuncu problemi",
    year: 1900,
    when: "1900 · Paris’teki problemler",
    level: 3,
    status: "Çözüldü",
    link: 438,
    ask: "Sana tam sayılarla kurulmuş bir denklem vereyim. Tam sayı çözümü var mı diye her defasında karar verebilir misin?",
    history:
      "David Hilbert, katsayıları tam sayı olan her polinom denklemi için çalışan bir yöntem istedi. Olumsuz sonuç için önce hesaplama problemlerinin sayı denklemleriyle nasıl anlatılabileceği gösterildi.",
    events: [
      ["1900", "Hilbert’in 23 sorusu arasında yer aldı."],
      [
        "1961",
        "Davis, Putnam ve Robinson üs almaya da izin verilen denklemlerle önemli bir ara sonuç elde etti.",
      ],
      [
        "1970",
        "Yuri Matiyaseviç, Fibonacci sayılarıyla eksik bağı kurdu. Dört matematikçinin sonucu genel bir yöntemin olamayacağını gösterdi.",
      ],
    ],
    idea: "Bir polinom, sayıları ve bilinmeyenleri toplama, çıkarma ve çarpmayla birleştirir. x² + y² = 3 böyle bir sorudur. Her iki bilinmeyene de negatif, pozitif veya sıfır tam sayı koyabilirsin.",
    worked: [
      "Bir çift sayının karesini 4’e bölersen kalan 0. Çünkü (2k)² = 4k².",
      "Tek sayıda kalan 1. Çünkü (2k + 1)² = 4k² + 4k + 1.",
      "İki kare toplanınca kalan yalnızca 0, 1 veya 2 olabilir.",
      "3 kalanı çıkmaz. Böylece x² + y² = 3 için tüm tam sayıları kapsayan bir kanıt bulduk.",
    ],
    lab: {
      knob: "İki karenin hedef toplamı",
      min: 1,
      max: 25,
      start: 3,
      try: "5, 3 ve 6’yı dene. Kalan testi ile doğrudan aramayı karşılaştır.",
      run: (n) => {
        const a: number[][] = [];
        const art =
          dots(6, (x) =>
            dots(6, (y) => {
              const ok = x * x + y * y === n;
              if (ok) a.push([x, y]);
              return circle(
                65 + 27 * x,
                157 - 27 * y,
                ok ? 10 : 5,
                ok ? teal : muted,
              );
            }),
          ) +
          dots(
            6,
            (i) =>
              label(65 + 27 * i, 188, i, ink, 16) +
              label(37, 163 - 27 * i, i, ink, 16),
          ) +
          label(342, 73, "x² + y² = " + n) +
          label(342, 118, "4’e bölümden", muted, 17) +
          label(342, 145, "kalan " + (n % 4), red);
        return {
          result: a.length
            ? a[0][0] + "² + " + a[0][1] + "² = " + n
            : "Tam sayı çözümü yok",
          why:
            "Yatayda x, dikeyde y var. İşaret değişince kare değişmez. Hedef en çok 25 olduğu için 0 ile 5 arasını taramak yeterli. " +
            (n % 4 === 3
              ? "Kalan 3 de imkânsızlığı gösterir."
              : "Kalan testi tek başına karar vermez."),
          art,
        };
      },
    },
    explore: [
      [
        5,
        "Yatayda 1, dikeyde 2 olan yeşil noktayı bul. 1 × 1 + 2 × 2 = 5. Sayıları yer değiştirince ikinci yeşil noktayı bulursun.",
      ],
      [
        3,
        "Yeşil nokta yok. Bir kareyi 4’e bölersen 0 ya da 1 kalır. İki karenin kalanlarını toplasan bile 3’e ulaşamazsın.",
      ],
      [
        6,
        "6’yı 4’e bölünce 2 kalır. Bu kez kalan kuralı engel koymuyor. Tabloda yine yeşil nokta yok. Hiçbir kare çifti 6 etmiyor.",
      ],
    ],
    terms: [
      [
        "x ve y",
        "Bir noktayı bulmak için önce alttan okuduğun yatay sayı, sonra soldan okuduğun dikey sayı.",
        "x and y coordinates",
      ],
      ["Kare", "Bir sayının kendisiyle çarpımı. Örneğin 2² = 4.", "square"],
      [
        "Kalan",
        "Eşit gruplar kurunca dışarıda artan sayı. 6’dan bir tane 4’lü grup çıkarsa 2 kalır.",
        "remainder",
      ],
      [
        "Çözüm",
        "Yerlerine yazdığında eşitliği doğru yapan x ve y sayıları.",
        "solution",
      ],
    ],
    uses: "Genel durumda denklemle bir programın durmasını kodlayabilirsin. Tüm denklemler için karar veren bir algoritma, durma problemini de çözerdi. Bu deneyde aramaya üst sınır koymak özel denklemin özelliği.",
    sources: [
      mw("HilbertsTenthProblem"),
      [
        "Stanford · Hesaplanabilirlik",
        "https://plato.stanford.edu/entries/computability/",
      ],
    ],
  },
  {
    id: "p-np",
    title: "P ile NP eşit mi?",
    year: 1971,
    when: "1971 · Cook’un çalışması",
    level: 3,
    status: "Açık",
    link: 454,
    ask: "Bir kutudaki taşlardan bazılarını seçerek tam 13 gram elde edebilir misin? Biri doğru seçimi gösterirse tartıp kontrol edersin. Taş sayısı artınca uygun bir seçim olup olmadığını da hızlıca belirleyebilir misin?",
    history:
      "Araştırmacılar, girdi uzadıkça işlem sayısının nasıl arttığına baktı. Stephen Cook, doğru veya yanlış değerler alan bir mantık ifadesini doğru yapacak bir seçim var mı sorusunun bütün NP problemlerini temsil edebildiğini gösterdi.",
    events: [
      [
        "1960’lar",
        "Cobham ve Edmonds, çokterimli sürede hesaplamayı ele aldı.",
      ],
      [
        "1971",
        "Cook, mantıksal sağlanabilirlik probleminin merkezî rolünü kanıtladı.",
      ],
      [
        "1972 ve 1973",
        "Karp çok sayıda probleme bağlantı kurdu. Levin’in bağımsız çalışması yayımlandı.",
      ],
      [
        "2000 ve 2026",
        "Clay’in 2000’de seçtiği yedi problemden biri. Eşitlik veya eşitsizlik için kabul edilmiş bir kanıt yok.",
      ],
    ],
    idea: "Bilgisayara taşların ağırlıklarını ve hedefi ver. Bunları yazmak için kullandığın sıfır ve birlerin toplam adedine L de. Her girdide en çok C × Lᵏ adım yetiyorsa süre çokterimlidir. C ve k sabittir. P, bu sürede çözülen evet-hayır sorularıdır. NP’de her evet yanıtı, uzunluğu çokterimli bir belgeyle bu sürede doğrulanabilir. Hayır durumunda doğrulayıcı hiçbir belgeyi kabul etmez.",
    worked: [
      "Taşlar 2, 3, 5 ve 8 gram. Her taşı en çok bir kez kullan. Hedef 13 gram.",
      "Bir arkadaşın 5 ve 8’i işaretledi. Listedeler, farklı konumlardalar ve 5 + 8 = 13. Bu bir evet kanıtı.",
      "Her öğede seç veya bırak olasılığı var. Dört öğede 2 × 2 × 2 × 2 = 16 seçim bulunur.",
      "n öğenin tüm alt kümelerini tek tek denemek 2ⁿ aday üretir. Verilen seçimi denetlemek için listedeki işaretli sayıları toplamak yeterlidir.",
      "P, NP’nin içindedir. Çokterimli sürede çözebildiğin soruyu ek belgeyi göz ardı ederek de denetleyebilirsin. NP’deki her soru P’de midir? Bu hâlâ bilinmiyor.",
    ],
    lab: {
      knob: "Seçim numarası",
      min: 0,
      max: 15,
      start: 9,
      try: "9, 11 ve 12 numaralı seçimleri karşılaştır. Üstteki küçük sayılar seçim numarasını, kutuların içindekiler taşların ağırlığını verir.",
      run: (n) => {
        const values = [2, 3, 5, 8],
          picked = values.filter((_, i) => n & (1 << i)),
          sum = picked.reduce((a, b) => a + b, 0);
        const art =
          dots(4, (i) => {
            const x = 72 + i * 112,
              on = n & (1 << i);
            return (
              label(x, 32, "+" + (1 << i), muted, 17) +
              box(x - 45, 44, 90, 80, on ? teal : pale, 16, on ? teal : muted) +
              label(x, 94, values[i], on ? cream : ink, 32) +
              label(x, 151, on ? "Seçili" : "Dışarıda", on ? teal : muted, 16)
            );
          }) +
          label(
            240,
            187,
            "Hedef 13   ·   Toplam " + sum,
            sum === 13 ? teal : red,
          );
        return {
          result:
            (picked.join(" + ") || "0") +
            " = " +
            sum +
            (sum === 13 ? " · Evet" : " · Bu seçim olmadı"),
          why:
            "Seçili taşların üstündeki küçük sayıları toplarsan seçim numarasını, kutudaki sayıları toplarsan gramları bulursun. " +
            (sum === 13
              ? "Bu seçim yeterli. Başka aday aramana gerek kalmadı."
              : "Tek bir yanlış aday diğer adayları elemez."),
          art,
        };
      },
    },
    explore: [
      [
        9,
        "Üstteki 1 ile 8’i topla, seçim numarası 9. Seçili kutuların içindeki 2 ile 8 ise 10 gram eder. Hedefe 3 gram eksik.",
      ],
      [
        11,
        "Üstünde +2 yazan kutu da seçildi. Bu kutu 3 gram getirdi. Artık 2 + 3 + 8 = 13, yani bu seçim hedefe ulaşıyor.",
      ],
      [
        12,
        "Bu kez yalnız 5 ve 8 seçili. İki sayıyı toplayıp 13’ü doğrulayabilirsin. Geri kalan seçimleri incelemen gerekmiyor.",
      ],
    ],
    terms: [
      [
        "Çokterimli süre",
        "İşlem sayısını girdi uzunluğunun sabit bir kuvvetinin sabit bir katıyla sınırlayabilmek. Örneğin L bit için en çok 3 × L² adım.",
        "polynomial time",
      ],
      [
        "Doğrulama",
        "Verilen taşların gerçekten 13 gram ettiğini kontrol etmek.",
        "verification",
      ],
      [
        "P",
        "Bilgisayarın evet ya da hayır yanıtını çokterimli sürede bulabildiği sorular.",
        "deterministic polynomial time",
      ],
      [
        "NP",
        "Evet yanıtı kısa bir kanıtla gösterilebilen ve bu kanıtı çokterimli sürede denetlenebilen sorular.",
        "nondeterministic polynomial time",
      ],
    ],
    uses: "NP’deki her soru çokterimli sürede belirli bir NP sorusuna çevrilebiliyorsa o soruya NP-tam denir. İkili sistemde yazılmış tam sayılarla alt küme toplamı böyle bir sorudur. Buna çokterimli bir algoritma bulunursa P = NP olur.",
    sources: [
      ...clay("p-vs-np", "06/pvsnp", "Stephen Cook"),
      [
        "Stanford · Karmaşıklık",
        "https://plato.stanford.edu/entries/computability/",
      ],
    ],
  },
  {
    id: "sureklilik-hipotezi",
    title: "Süreklilik hipotezi · İki sonsuzluk arası",
    year: 1878,
    when: "1878 · Cantor’un sorusu",
    level: 4,
    status: "Bağımsız",
    link: 436,
    ask: "Sayma sayılarından daha çok, sayı doğrusundaki noktalardan daha az öğesi olan sonsuz bir küme var mı?",
    history:
      "Georg Cantor, sonsuz kümelerin büyüklüklerini karşılaştırmak için karşılıklı eşlemeler kullandı. Bu sorunun yanıtının, kullandığımız başlangıç kurallarına bağlı olduğu anlaşıldı.",
    events: [
      [
        "1874 ve 1878",
        "Cantor, gerçek sayıların sayılamadığını yayımladı ve arada büyüklük olup olmadığını araştırdı.",
      ],
      [
        "1938",
        "Gödel, standart küme kuralları çelişkisizse hipotezi ekleyince de çelişki doğmayacağını gösterdi.",
      ],
      [
        "1963",
        "Cohen, zorlama yöntemiyle hipotezin tersini eklemenin de aynı koşulla çelişki yaratmadığını gösterdi.",
      ],
    ],
    idea: "İki kümenin tüm üyelerini artıksız bire bir eşleyebiliyorsan büyüklükleri aynıdır. Sonsuz bir kümenin elemanlarını 1, 2, 3 diye listeleyebiliyorsan sayılabilir. Süreklilik hipotezi sayma sayılarıyla gerçek sayılar arasında üçüncü bir büyüklük olmadığını söyler.",
    worked: [
      "Tüm sonsuz sıfır-bir dizilerini listelediğini varsay.",
      "İlk dizinin ilk basamağını değiştir. İkincinin ikinci basamağını değiştir. Her satır için aynı işi yap.",
      "Yeni dizi listedeki her satırdan en az bir yerde farklıdır. Liste tüm dizileri içeremez.",
      "Bu dizilerin kümesi sayı doğrusu kadar büyüktür. Köşegen yöntemi iki büyüklüğü ayırır, aradaki soruyu karara bağlamaz.",
    ],
    lab: {
      knob: "Görünen satır sayısı",
      min: 2,
      max: 6,
      start: 4,
      try: "Sarı köşegendeki her basamağı en alttaki yeni satırla karşılaştır.",
      run: (n) => {
        const bit = (i: number, j: number) =>
          ((i * 7 + j * 5 + i * j) % 11) % 2;
        const cell = (x: number, y: number, v: number, c: string) =>
          box(x - 16, y - 16, 32, 21, c, 3) + label(x, y, v, ink, 16);
        return {
          result: "Yeni parça · " + dots(n, (i) => String(1 - bit(i, i))),
          why:
            "Yeni satır görünen " +
            n +
            " satırın her birinden ayrılır. Sonsuz liste kanıtında bu kuralı her doğal sayı için tanımlarız.",
          art:
            dots(n, (i) =>
              dots(n, (j) =>
                cell(
                  212 + 40 * j,
                  26 + 24 * i,
                  bit(i, j),
                  i === j ? gold : pale,
                ),
              ),
            ) +
            dots(n, (j) => cell(212 + 40 * j, 185, 1 - bit(j, j), "#91dabf")) +
            label(98, 65, "Eski satırlar", ink, 18) +
            label(98, 185, "Yeni satır", teal, 18),
        };
      },
    },
    explore: [
      [
        2,
        "Sarı kutuların ikisinde de 0 var. İkisini de 1’e çevir. Alttaki 11, ilk satırdan ilk yerde, ikinciden ikinci yerde ayrılır.",
      ],
      [
        4,
        "Dördüncü sarı kutuda 1 var. Altına 0 koyunca 1110 oluşur. Artık dördüncü satır da yeni satırla aynı olamaz.",
      ],
      [
        6,
        "Yeni satır 111001 oldu. Son iki kutu beşinci ve altıncı satırı da eler. Bu kural her satırda bir fark bulur.",
      ],
    ],
    terms: [
      [
        "Köşegen",
        "İlk satırın ilk, ikinci satırın ikinci kutusundan başlayıp sağa ve aşağı ilerleyen sıra.",
        "main diagonal",
      ],
      [
        "Sayılabilir sonsuzluk",
        "Her öğeye 1’den başlayarak atlamadan, tekrar etmeden bir sıra numarası verebildiğin sonsuzluk.",
        "countable infinity",
      ],
      [
        "Süreklilik hipotezi",
        "Sayma sayılarıyla sayı doğrusunun noktaları arasında başka bir sonsuz büyüklük bulunmadığı iddiası.",
        "continuum hypothesis",
      ],
      [
        "Bağımsız",
        "Standart küme kuralları çelişkisizse bu kurallarla iddiayı da tersini de kanıtlayamıyoruz.",
        "independent",
      ],
    ],
    uses: "Programlar sonlu yazılarla kodlanıp listelenebilir. Sonsuz bit dizileri listelenemez. Dolayısıyla her sonsuz diziyi üreten bir program bulunamaz. Bu sonuç için süreklilik hipotezini seçmek gerekmez.",
    sources: [
      [
        "Stanford · Süreklilik hipotezi",
        "https://plato.stanford.edu/entries/continuum-hypothesis/",
      ],
      history("Cantor", "Biographies/Cantor"),
    ],
  },
  {
    id: "riemann",
    title: "Riemann hipotezi · Asalların izi",
    year: 1859,
    when: "1859 · Riemann’ın makalesi",
    level: 4,
    status: "Açık",
    link: 433,
    ask: "Birden başlayıp ilerlerken kaç asal sayıya rastlarsın? Bir tahmin yaptığında hatanın ne kadar büyüyebileceğini bilmek isterdin. Bunun bir çizgiyle ne ilgisi var?",
    history:
      "Riemann, asal sayıların sayısını anlatan bir formülde zeta adlı fonksiyonun sıfırlarını kullandı. Sıfır, fonksiyona verdiğinde sonucun sıfır çıktığı girdidir. Bu girdilerin konumları, asal sayımındaki dalgalanmaları etkiler.",
    events: [
      [
        "1859",
        "Riemann, negatif çift sayılar dışındaki sıfırların aynı doğru üzerinde olduğunu öne sürdü.",
      ],
      [
        "1914",
        "Hardy, doğru üzerinde sonsuz sayıda sıfır olduğunu kanıtladı. Başka yerlerde de sıfır olabilir mi sorusu kaldı.",
      ],
      [
        "2020",
        "Platt ve Trudgian, sanal kısmı 0 ile 3 trilyon arasındaki sıfırları hata sınırlarıyla doğruladıklarını duyurdu.",
      ],
      ["2026", "Bütün yükseklikleri kapsayan sonuç hâlâ açık."],
    ],
    idea: "i² = −1 olsun. s = a + bi noktasının yatay konumu a, yüksekliği b’dir. a > 1 için ζ(s) = 1 + 1/2ˢ + 1/3ˢ + … toplamını alırız. Analitik devam denen yöntemle aynı fonksiyon s = 1 dışında düzleme uzatılır. Negatif çift sayılardaki sıfırlar dışında tüm sıfırlar 0 < a < 1 şeridindedir. Hipoteze göre hepsinde a = 1/2 olur.",
    worked: [
      "Asallarla bağı görmek için s = 2 seç. ζ(2) her pozitif tam sayının karesinin tersini bir kez toplar.",
      "Her asal için bir toplam yaz. 2 için 1 + 1/4 + 1/16 + …, 3 için 1 + 1/9 + 1/81 + … elde edersin.",
      "Bu toplamları çarpınca 1/4 × 1/9 = 1/36 terimi çıkar. Diğer asal toplamlarından 1 seçtik.",
      "6’nın asal çarpanları yalnızca 2 ile 3 olduğu için 1/36 tam bir kez gelir. Her sayı için aynı kural işler. Böylece ζ(2), bütün bu asal toplamlarının çarpımıdır.",
    ],
    lab: {
      knob: "Yukarı doğru kaçıncı sıfır?",
      min: 1,
      max: 5,
      start: 1,
      try: "İlk beş kayıttan birini seç. Yükseklik değişirken yatay konumu izle.",
      run: (n) => {
        const h = [
          14.13472514, 21.02203964, 25.01085758, 30.42487613, 32.93506159,
        ];
        return {
          result: "s ≈ 0,5 + " + fmt(h[n - 1], 6) + "i",
          why:
            "LMFDB tablosundaki pozitif yükseklikleri sıraya koyup " +
            n +
            ". değeri yuvarladık. İşaretli nokta orta doğru üzerinde. Sonlu bir tablo daha yukarıda çizgiden sapan bir nokta bulunmadığını kanıtlamaz.",
          art:
            box(46, 11, 172, 153, pale, 0) +
            line(46, 11, 46, 164) +
            line(218, 11, 218, 164) +
            line(132, 11, 132, 164, teal, 2) +
            line(46, 164, 218, 164) +
            dots(4, (i) => label(30, 169 - 42 * i, 10 * i, muted, 15)) +
            label(46, 188, 0) +
            label(132, 188, "½", teal) +
            label(218, 188, 1) +
            dots(h.length, (i) => circle(132, 164 - 4.2 * h[i], 4, ink)) +
            circle(132, 164 - 4.2 * h[n - 1], 6, red, cream, 1) +
            label(348, 42, "Yatay konum", muted, 18) +
            label(348, 77, "a = 1/2", teal, 26) +
            label(348, 119, "Yükseklik", muted, 18) +
            label(348, 154, "b ≈ " + fmt(h[n - 1], 4), red, 23),
        };
      },
    },
    explore: [
      [
        1,
        "Kırmızı noktanın altından ½’yi oku. Yüksekliği yaklaşık 14,13. Bu iki sayı birlikte zeta fonksiyonunun sıfır verdiği yeri gösterir.",
      ],
      [
        2,
        "Nokta 21,02 yüksekliğine çıktı. Yatay konumu hâlâ ½. İki ayrı girdide de zeta aynı sonucu, sıfırı veriyor.",
      ],
      [
        5,
        "Beşinci nokta yaklaşık 32,94 yüksekliğinde ve aynı çizgide. Bu beş noktayı görmek, daha yukarıdakilerin yerini kanıtlamaz.",
      ],
    ],
    terms: [
      [
        "ζ",
        "Zeta diye okunur. Girdi olarak bir sayı alıp ona bir sonuç veren matematik kuralının adı.",
        "Riemann zeta function",
      ],
      [
        "Sıfır",
        "Burada ζ’nin sonucunu 0 yapan girdi. Noktanın yüksekliği 0 olmak zorunda değil.",
        "zero of a function",
      ],
      [
        "a ve b",
        "a soldan sağa konum, b yükseklik. a + bi bu iki bilgiyi tek bir karmaşık sayıda birleştirir.",
        "real and imaginary parts",
      ],
      [
        "≈",
        "Yaklaşık olarak eşit. Örneğin 14,1347’yi iki ondalık basamağa yuvarlarsan 14,13 olur.",
        "approximately equal to",
      ],
    ],
    uses: "Asal sayıları sayan bilgisayar programlarının sonuçlarını kestirimlerle karşılaştırabiliriz. Hipotez doğruysa, sayım ile logaritmik integral denen kestirim arasındaki mutlak hata yeterince büyük x için sabit × √x × ln(x) ile sınırlıdır.",
    sources: [
      ...clay("riemann-hypothesis", "05/riemann", "Enrico Bombieri"),
      ["NIST · Zeta sıfırları", "https://dlmf.nist.gov/25.10"],
      [
        "LMFDB · İlk beş sıfır",
        "https://www.lmfdb.org/zeros/zeta/list?limit=5",
      ],
      paper("Platt ve Trudgian · Sonlu doğrulama", "2004.09765"),
    ],
  },
  {
    id: "poincare",
    title: "Poincaré · Bir halkayı büzmek",
    year: 1904,
    when: "1904 · Poincaré’nin sorusu",
    level: 4,
    status: "Çözüldü",
    ask: "Bir topun yüzeyine lastik halka geçir. Halkanın topa değen her noktasını yüzeyde tutarak onu bir noktaya kadar küçültebilir misin? Peki ya bir simidin deliğinden geçen halkayı?",
    history:
      "Poincaré bu deneyi, içinde üç bağımsız yönde ilerlenebilen eğri uzaylar için düşündü. Yüzeyler bize daha kolay canlandırabileceğimiz bir örnek sunuyor.",
    events: [
      ["1904", "Poincaré soruyu yayımladı."],
      [
        "1982",
        "Hamilton, eğriliğe göre geometrinin değiştiği Ricci akışını başlattı.",
      ],
      [
        "2002 ve 2003",
        "Perelman üç ön baskıda akışı ve sorunlu bölgeleri kesip onarma yöntemini denetim altına aldı.",
      ],
      ["2006", "Morgan ve Tian ayrıntılı kanıtı yazdı."],
      [
        "2010",
        "Clay Enstitüsü çözümü resmen ödüllendirdi. Perelman ödülü kabul etmedi.",
      ],
    ],
    idea: "Her noktasının yakınında sıradan üç boyutlu uzay gibi görünen bir yere üç boyutlu manifold denir. Teorem, kompakt, kenarsız ve basit bağlantılı her böyle uzayın S³’e homeomorf olduğunu söyler. Basit bağlantılı olmak, tek parçada her kapalı yolu bir noktaya büzebilmektir. Homeomorf, iki yönde de sürekli bir bire bir eşleme bulunmasıdır.",
    worked: [
      "S², üç koordinatla x² + y² + z² = 1 diye yazılan top yüzeyidir. z yüksekliğinde halkanın yarıçapı √(1 − z²) olur.",
      "z = 0 iken yarıçap 1 olur. z = 3/5 yapınca √(16/25) = 4/5 kalır. z = 1 olunca halka bir noktaya büzülür.",
      "S³ için dört koordinatın kareleri toplamı 1 olur. Perelman’ın kanıtı üç boyutlu uzayları akışla sadeleştirir. Yüzeydeki tek halka hesabı bu teoremi ispatlamaz.",
    ],
    lab: {
      knob: "Yükseklik · onda birim",
      min: 0,
      max: 10,
      start: 6,
      try: "Halkayı yukarı taşı. Tepeden görünen çember ne zaman noktaya dönüyor?",
      run: (n) => {
        const z = n / 10,
          r = Math.sqrt(1 - z * z),
          Y = 90 - z * 74,
          R = r * 74;
        return {
          result: "z = " + fmt(z) + "   ·   yarıçap ≈ " + fmt(r),
          why:
            n === 10
              ? "Kuzey kutbunda enine genişlik sıfır oldu."
              : "Solda halka yandan bir çizgi gibi görünür. Sağda aynı halkayı yukarıdan görüyorsun.",
          art:
            circle(120, 90, 74, pale, ink) +
            circle(355, 90, 74, pale, ink) +
            line(120 - R, Y, 120 + R, Y, red, 5) +
            (R ? circle(355, 90, R, "none", red, 5) : circle(355, 90, 4, red)) +
            label(120, 190, "Yandan") +
            label(355, 190, "Tepeden"),
        };
      },
    },
    explore: [
      [
        0,
        "Solda kırmızı çizgi topun ortasından geçiyor. Sağda aynı halkayı tepeden görüyorsun. En geniş yerinde yarıçapı 1.",
      ],
      [
        6,
        "Halka 0,6 yüksekliğine gelince top daralır. Soldaki çizgi kısalır, sağdaki çemberin yarıçapı 0,8’e iner.",
      ],
      [
        10,
        "Yükseklik 1 olunca tepede tek nokta kalır. Sağdaki kırmızı nokta, halkayı yüzeyden kaldırmadan sıfıra kadar küçülttüğümüzü gösterir.",
      ],
    ],
    terms: [
      [
        "Yüzey",
        "Topun dışını kaplayan, üzerinde parmağını gezdirebildiğin kısım.",
        "surface",
      ],
      [
        "Yarıçap",
        "Çemberin merkezinden üzerindeki bir noktaya kadar olan uzaklık.",
        "radius",
      ],
      ["z", "Topun ortasından yukarı doğru ölçtüğümüz yükseklik.", "height"],
      [
        "Büzmek",
        "Bir halkayı kesmeden ve yüzeyden ayırmadan adım adım bir noktaya küçültmek.",
        "contract a loop",
      ],
    ],
    uses: "Üç boyutlu taramada yüzey ağını düzleştirirken bir deliği yanlışlıkla kapatıp kapatmadığını topolojiyle denetleyebilirsin. Kompaktlık, sonsuza kaçmayı engelleyen bir koşuldur. Öklid uzayında kapalı ve sınırlı olmakla eşdeğerdir.",
    sources: [
      ...clay("poincare-conjecture", "06/poincare", "John Milnor"),
      paper("Perelman · Ricci akışı", "math/0211159"),
      paper("Perelman · Cerrahi", "math/0303109"),
      paper("Perelman · Sonlu sürede sönme", "math/0307245"),
      paper("Morgan ve Tian · Kanıt", "math/0607607"),
    ],
  },
  {
    id: "birch-swinnerton-dyer",
    title: "Birch ve Swinnerton-Dyer varsayımı",
    year: 1962,
    when: "1962 · İlk araştırma notu",
    level: 4,
    status: "Açık",
    ask: "Bir denklem için bütün kesirli çözümleri bulmak zor. Yalnızca bölme işleminden kalan sayıları saymak bize bu sonsuz arama hakkında bilgi verir mi?",
    history:
      "Bryan Birch ve Peter Swinnerton-Dyer, Cambridge’de bilgisayarla eliptik eğriler üzerindeki noktaları birçok asal için saydı. Eğride çok sayıda bağımsız kesirli nokta varsa sayımların da bunu yansıttığını fark ettiler.",
    events: [
      [
        "1922",
        "Mordell, rasyonel noktaların sonlu bir listeden grup işlemiyle üretilebileceğini kanıtladı.",
      ],
      ["1962", "Birch ve Swinnerton-Dyer ilk araştırma notunu sundu."],
      ["1965", "İkinci makaleleri L fonksiyonuyla bağlantıyı ayrıntılandırdı."],
      ["2026", "Bazı özel durumlar çözüldü. Genel eşitlik açık."],
    ],
    idea: "Denklemin iki tarafını aynı asala bölüp kalanların eşit olduğu noktaları say. Bu sayımların, kesirlerle yazılabilen noktalara dair ne söylediğini araştırıyoruz. E, rasyonel sayılar üzerinde bir eliptik eğri olsun. Noktaları özel bir toplama kuralıyla birleştirebiliriz. Sonsuz mertebeli bağımsız üreteçlerin sayısına rütbe denir. Varsayıma göre E’nin rütbesi, asal sayımlarıyla kurulan L(E,s) fonksiyonunun s = 1’deki sıfır mertebesine eşittir. Bu, yerel açılımda s − 1 çarpanının kaç kez bulunduğudur.",
    worked: [
      "Eğrimiz y² = x³ − x. Önce 3’e bölümden kalan 0, 1 ve 2 değerleriyle çalış.",
      "x yerine sırayla bu sayıları koy. Sağ taraf 0, 0 ve 6 çıkar. Hepsinin 3’e bölümünden kalan 0.",
      "y² için 0, 1 ve 4 elde edilir. Yalnız y = 0 işe yarar. Böylece (0,0), (1,0) ve (2,0) noktalarını bulursun.",
      "Nokta toplamanın etkisiz elemanı olan sonsuzdaki özel noktayı ekle. Toplam 4. Bu asalın L fonksiyonuna kattığı katsayı 3 + 1 − 4 = 0.",
    ],
    lab: {
      knob: "Tek asallar listesinde sıra",
      min: 1,
      max: 5,
      start: 2,
      try: "İlk iki tek asalı karşılaştır. Her dikey sütunda kaç uygun y değeri buldun?",
      run: (n) => {
        const p = [3, 5, 7, 11, 13][n - 1],
          step = 144 / (p - 1);
        let count = 1;
        const grid = dots(p, (x) =>
          dots(p, (y) => {
            const hit = (y * y - x * x * x + x) % p === 0;
            if (hit) count++;
            return circle(
              42 + x * step,
              164 - y * step,
              hit ? Math.min(7, step * 0.38) : 2,
              hit ? teal : pale,
            );
          }),
        );
        return {
          result:
            "p = " +
            p +
            "  ·  Nokta sayısı " +
            count +
            "  ·  Katsayı " +
            (p + 1 - count),
          why: "Koyu noktalar iki tarafta da aynı kalanı veren çiftler. Sonsuzdaki noktayı ayrıca saydık. Tek asalın katsayısı, rütbeyi belirlemeye yetmez.",
          art:
            line(32, 12, 32, 174, muted, 2) +
            line(32, 174, 194, 174, muted, 2) +
            grid +
            label(42, 194, 0, ink, 16) +
            label(186, 194, p - 1, ink, 16) +
            label(115, 194, "x", ink, 16) +
            label(16, 26, p - 1, ink, 16) +
            label(16, 101, "y", ink, 16) +
            label(336, 36, "y² = x³ − x", ink, 24) +
            label(336, 80, count - 1 + " nokta", teal, 24) +
            label(336, 110, "+ sonsuzdaki 1", muted, 18) +
            label(
              336,
              160,
              p + " + 1 − " + count + " = " + (p + 1 - count),
              blue,
              21,
            ),
        };
      },
    },
    explore: [
      [
        1,
        "3’e bölümden kalanları karşılaştır. Altta 3 yeşil nokta var, hepsinde y = 0. Özel noktayı da sayınca toplam 4 olur.",
      ],
      [
        2,
        "5’e geçince x = 2 sütununda iki nokta var. 1² ile 4², 5’e bölününce 1 kalır. 2³ − 2 = 6 da aynı kalanı verir.",
      ],
      [
        3,
        "7’de yine 7 yeşil nokta ve 1 özel nokta var. Sayım aynı, bölen değişti. Bu yüzden katsayı artık 7 + 1 − 8 = 0.",
      ],
    ],
    terms: [
      [
        "p",
        "Bölme işlemi için seçtiğimiz asal sayı. Burada sırasıyla 3, 5, 7, 11 ve 13 kullanılıyor.",
        "prime modulus",
      ],
      [
        "Kalan",
        "Bir sayıyı p’ye böldüğünde artan miktar. Örneğin 6’yı 5’e bölünce 1 kalır.",
        "remainder",
      ],
      [
        "Sonsuzdaki nokta",
        "Bu eğrinin tablonun dışında kalan özel noktası. Eğrideki toplama işleminde sıfır gibi davranır.",
        "point at infinity",
      ],
      [
        "Katsayı",
        "Bu deneyde p’ye 1 ekleyip özel nokta dahil tüm noktaların sayısını çıkarınca elde ettiğimiz sayı.",
        "coefficient",
      ],
    ],
    uses: "Bir programda x ve y için tüm kalan çiftlerini denediğinde p² sınama gerekir. Önceden karelerin kalanlarını ve tekrar sayılarını kaydedersen her x için tek bir tablo sorgusuyla sayım yapabilirsin.",
    sources: [
      ...clay(
        "birch-and-swinnerton-dyer-conjecture",
        "05/birchswin",
        "Andrew Wiles",
      ),
      history("Birch", "Biographies/Birch"),
    ],
  },
  {
    id: "navier-stokes",
    title: "Navier ve Stokes · Akış hep düzgün mü?",
    year: 1822,
    when: "1822 · Navier’nin çalışması",
    level: 4,
    status: "Açık",
    ask: "Bir bardak suyu karıştırdığında girdaplar giderek küçülür. İdeal bir matematik modelinde hızın değişimi sonlu sürede sınırsız büyüyebilir mi?",
    history:
      "Navier ile Stokes, sıvının komşu katmanlarının birbirinin hareketini etkilemesini denklemlere kattı. Bu iç sürtünmeye viskozite denir. Girdapların incelmesi ile sürtünmenin yumuşatıcı etkisi yarışır.",
    events: [
      ["1822", "Navier viskoz akış için bir denklem sundu."],
      [
        "1845",
        "Stokes, akışkanın iç sürtünmesini sürekli ortam olarak ele aldı.",
      ],
      [
        "1934",
        "Leray, denklemleri ortalamalar üzerinden sağlayan zayıf çözümlerin varlığını gösterdi.",
      ],
      [
        "2000",
        "Clay, üç boyutta çözümün varlığı ve düzgünlüğünü ödüllü problem olarak seçti.",
      ],
      ["2026", "Genel üç boyutlu soru açık."],
    ],
    idea: "Suyun her noktasına akış yönünü ve süratini gösteren bir ok koy. Bu hız oklarını u ile göster. p basınç, ν pozitif viskozite, f dış kuvvet olsun. ∂ₜu + (u·∇)u = −∇p + νΔu + f ve ∇·u = 0. Son koşul, hacmin korunmasıdır. Üç boyutta düzgün ve hacmi koruyan başlangıç hızı, ya uzakta hızla sıfıra yaklaşsın ya da periyodik olsun. f = 0 iken her böyle başlangıç için tüm zamanlarda düzgün çözüm var mı? Tüm uzayda enerji sınırlı, periyodik durumda hız periyodik kalmalı. Clay’in olumsuz seçeneği uygun dış kuvvetle de bozulmaya izin verir.",
    worked: [
      "Periyodik bir akış seç. Yalnız yatay hız olsun ve yüksekliğe göre sinüs gibi değişsin. Başlangıçta u = (sin y, 0, 0).",
      "Yatay yönde giderken hız değişmez. Bu yüzden akışın kendi hareketini taşıyan terim sıfırdır. Hacim de korunur.",
      "Basıncı sabit, ν = 1 ve f = 0 al. sin y’nin ikinci türevi −sin y olur. Zaman türevi de aynı eksi işaretini vermeli.",
      "u = (e⁻ᵗ sin y, 0, 0) bunu sağlar. t = 1’de hız ilk değerinin yaklaşık %37’sine düşer.",
    ],
    lab: {
      knob: "Geçen zaman · onda birim",
      min: 0,
      max: 20,
      start: 5,
      try: "Ayarı 0’dan 10’a getir. Böylece bir zaman birimi geçer. Aynı yükseklikteki okun boyu nasıl değişiyor?",
      run: (n) => {
        const t = n / 10,
          a = Math.exp(-t);
        const arrows = dots(9, (i) => {
          const y = 20 + 20 * i,
            dx = Math.sin(((4 - i) * Math.PI) / 4),
            x = 151 + 120 * a * dx,
            d = Math.sign(dx);
          return Math.abs(dx) < 0.001
            ? circle(151, y, 4, muted)
            : line(151, y, x, y, teal, 4) +
                path(
                  "M" +
                    (x - 6 * d) +
                    " " +
                    (y - 5) +
                    "L" +
                    x +
                    " " +
                    y +
                    "L" +
                    (x - 6 * d) +
                    " " +
                    (y + 5),
                  teal,
                  3,
                );
        });
        return {
          result: "t = " + fmt(t) + "   ·   En yüksek sürat ≈ " + fmt(a),
          why: "Okların boyu hızın büyüklüğünü, uçları yönünü gösterir. Bu akışta katmanlar birbirine karışmıyor. Girdapların etkileştiği genel durumun düzgünlüğü buradan çıkmaz.",
          art:
            line(151, 16, 151, 184, pale, 3) +
            arrows +
            label(374, 57, "Kalan sürat", muted, 19) +
            label(374, 107, "%" + fmt(100 * a, 1), teal, 32) +
            label(374, 146, "t = " + fmt(t), ink, 19),
        };
      },
    },
    explore: [
      [
        0,
        "Başlangıçta en uzun oklar %100 sürati gösterir. Üst katmanlar sağa, alttakiler sola gidiyor. Ortadaki nokta yerinde duruyor.",
      ],
      [
        10,
        "Bir zaman birimi geçti. En uzun okun boyu ilk boyunun yaklaşık %36,8’i. Komşu katmanlar arasındaki sürtünme akışı yavaşlatıyor.",
      ],
      [
        20,
        "İkinci birim sonunda yaklaşık %13,5 kaldı. Her birimde o andaki süratin aynı oranı kalır. Oklar yön değiştirmeden kısalır.",
      ],
    ],
    terms: [
      [
        "t",
        "Başlangıçtan bu yana geçen zaman. Burada düğmedeki 10 adım bir zaman birimi eder.",
        "elapsed time",
      ],
      [
        "Sürat",
        "Hareketin ne kadar hızlı olduğu. Çizimde daha uzun ok daha fazla sürat gösterir.",
        "speed",
      ],
      [
        "Viskozite",
        "Akışkanın yan yana kayan katmanları arasındaki iç sürtünmeyi anlatan özellik.",
        "viscosity",
      ],
      [
        "%",
        "Yüzde. %100 başlangıçtaki süratin tamamı, %50 yarısı demektir.",
        "percent sign",
      ],
    ],
    uses: "Akış yazılımları uzayı küçük hücrelere, zamanı küçük adımlara böler. Bilinen bu çözümü yazılıma verip adımları küçülttükçe sayısal hatanın azalıp azalmadığını ölçebilirsin.",
    sources: [
      ...clay("navier-stokes-equation", "06/navierstokes", "Charles Fefferman"),
      history("Navier", "Biographies/Navier"),
    ],
  },
  {
    id: "yang-mills",
    title: "Yang–Mills teorisi ve kütle aralığı",
    year: 1954,
    when: "1954 · Yang ve Mills",
    level: 4,
    status: "Açık",
    ask: "Bir merdivenin zemininden yukarı çıkmak için en az ne kadar yükselmelisin? Basamaklar gittikçe sıklaşırsa ilk basamakla zemin arasında hep bir boşluk kalır mı?",
    history:
      "Chen Ning Yang ve Robert Mills, alanların yerel simetrilerle nasıl tanımlanabileceğini gösterdi. Kuantum kuramında en düşük enerjili duruma vakum denir. Deney ve hesaplar, vakumdan uyarılmış durumlara geçmenin belirli bir en az enerji gerektirdiğine işaret ediyor.",
    events: [
      [
        "1954",
        "Yang ve Mills, dönüşümlerin sırasının önemli olduğu klasik alan kuramını yayımladı.",
      ],
      [
        "2000",
        "Clay, kuantum kuramının inşasıyla kütle aralığını birlikte sordu. Jaffe ve Witten gereken koşulları açıkladı.",
      ],
      ["2026", "Dört boyuttaki genel problem için kabul edilmiş kanıt yok."],
    ],
    idea: "En düşük enerjiyi 0 kabul et. Enerji 0’dan büyükse en az ne kadar olması gerekir? Kütle aralığı demek, bir Δ > 0 seçip 0 ile Δ arasında hiçbir enerjiye izin verilmediğini gösterebilmek demektir. Clay’in sorusu her kompakt basit ayar grubu için dört boyutlu Öklid uzayında etkileşimli bir kuantum Yang–Mills kuramı kurmayı ve bu aralığın varlığını kanıtlamayı gerektirir.",
    worked: [
      "Basit bir modelde izin verilen enerjiler 0, 1/2, 2/2, 3/2, … olsun. İlk pozitif değer 1/2.",
      "Paydayı 4 yaparsan ilk pozitif değer 1/4 olur. 100 yaparsan 1/100 kalır.",
      "Her pozitif sınır için yeterince büyük n seçip 1/n değerini o sınırın altına indirebilirsin. Her modelin ayrı bir boşluğu olsa da hepsine uyan pozitif bir alt sınır bulamadık.",
    ],
    lab: {
      knob: "Bir enerji birimindeki adım sayısı",
      min: 1,
      max: 10,
      start: 3,
      try: "Basamak sayısını ikiye katla. İlk seviyeye ulaşmak için gereken enerjiye bak.",
      run: (n) => {
        const step = 150 / n;
        return {
          result: "İlk aralık = 1/" + n + " ≈ " + fmt(1 / n),
          why: "En alttaki koyu çizgi vakum, kırmızı çizgi ilk uyarım. Bu örnek enerji aralığının nasıl kapanabileceğini gösterir. Yang–Mills enerjilerini hesaplamıyor.",
          art:
            dots(n, (i) =>
              line(
                50,
                170 - (i + 1) * step,
                206,
                170 - (i + 1) * step,
                i ? teal : red,
                4,
              ),
            ) +
            line(50, 170, 206, 170, ink, 5) +
            line(224, 170, 224, 170 - step, red, 3) +
            label(27, 177, 0) +
            label(27, 27, 1) +
            label(351, 58, "Enerji farkı", muted, 18) +
            label(351, 105, "1/" + n, red, 31) +
            label(351, 170, "Vakum · 0", ink, 19),
        };
      },
    },
    explore: [
      [
        2,
        "0 ile 1 arasını iki eşit adıma böldük. Alttaki koyu çizgiden kırmızı çizgiye çıkmak için 1/2 birim enerji gerekir.",
      ],
      [
        4,
        "Aynı yüksekliğe dört basamak sığdı. Kırmızı çizgi yere yaklaştı. İlk basamak yarı yarıya küçülüp 1/4 oldu.",
      ],
      [
        10,
        "İlk aralık 1/10. On basamakta hâlâ boşluk var. Daha çok eşit basamağa izin verirsek ilk aralık dilediğimiz kadar küçülebilir.",
      ],
    ],
    terms: [
      [
        "Vakum",
        "Bu modelde en düşük enerjili durum. Onun enerjisini 0 kabul ediyoruz.",
        "vacuum state",
      ],
      [
        "Uyarım",
        "Sistemin en düşük durumundan daha yüksek enerjiye sahip bir duruma geçmesi.",
        "excitation",
      ],
      [
        "1/n",
        "Bir bütünü n eşit parçaya ayırınca elde edilen parçalardan biri.",
        "one over n",
      ],
      [
        "Kütle aralığı",
        "Vakumun hemen üzerinde hiçbir enerji düzeyinin bulunmadığı, genişliği sıfırdan büyük bir aralık.",
        "mass gap",
      ],
    ],
    uses: "Ayar grubu, gözlenebilir sonuçları koruyan yerel dönüşümleri anlatır. Bilgisayarlar uzayı bir ızgarayla örnekleyebilir. Izgara incelip bölge büyürken bir sınırın korunması ayrıca gösterilmelidir.",
    sources: [
      ...clay(
        "yang-mills-the-maths-gap",
        "06/yangmills",
        "Arthur Jaffe ve Edward Witten",
      ),
      [
        "Yang ve Mills · Physical Review",
        "https://journals.aps.org/pr/abstract/10.1103/PhysRev.96.191",
      ],
    ],
  },
  {
    id: "hodge",
    title: "Hodge varsayımı · Geometrinin izleri",
    year: 1950,
    when: "1950 · Hodge’un kongre konuşması",
    level: 4,
    status: "Açık",
    ask: "Bir şeklin içinden geçen bir çizginin bıraktığı izleri sayıyorsun. Bu tür sayılarla tarif edilen her uygun izi, denklemle çizilebilen parçaları birleştirerek elde edebilir misin?",
    history:
      "William Hodge, karmaşık geometrik uzayların biçimine ait bilgileri türlerine ayırdı. Bir denklemle tanımlanan parçanın hangi türde iz bırakacağını biliyoruz. Peki bu türdeki her izi üretebilir miyiz?",
    events: [
      [
        "1950 ve 1952",
        "Hodge, fikrini Uluslararası Matematikçiler Kongresi’nde anlattı. Bildiriler 1952’de basıldı.",
      ],
      [
        "1962",
        "Atiyah ve Hirzebruch, tam sayı katsayıları isteyen daha güçlü biçime karşı örnekler verdi.",
      ],
      [
        "2000 ve 2026",
        "Clay, kesirli katsayılara izin veren biçimi seçti. Bu biçim hâlâ açık.",
      ],
    ],
    idea: "Düzlemde kırmızı çizginin mavi çizgileri nerede kestiğine bak. Kesişim yerleri değişse bile sayıları aynı kalabilir. Kohomoloji, şeklin kalıcı özelliklerini sınıflarda toplar. Şimdi düzgün, projektif, karmaşık bir cebirsel çeşit düşün. Varsayıma göre (p,p) türündeki her rasyonel kohomoloji sınıfı, karmaşık boyutu uzayınkinden p eksik olan cebirsel alt çeşitlerin sınıflarının rasyonel katsayılı toplamıdır.",
    worked: [
      "Karmaşık projektif düzlemde bir doğrunun bıraktığı sınıfa H de. Bir başka doğru onu bir kez keser.",
      "Üç ayrı doğrunun sınıflarını topla. H + H + H = 3H. Üçünü de farklı yerlerde kesen bir test doğrusu üç kesişim verir.",
      "3H’yi 2’ye bölersen (3/2)H elde edersin. Bu sınıfı tam sayıda doğruyla temsil edemezsin. Kesirli katsayılara izin verdiğimizde bunu yapabiliriz.",
      "Bu düzlemde ilgili sınıfların tümü H’nin rasyonel katıdır. Yüksek boyutlarda böyle bir liste bulmak genel olarak açık.",
    ],
    lab: {
      knob: "Doğru sayısı",
      min: 1,
      max: 6,
      start: 3,
      try: "Bir doğru ekle. Kırmızı test doğrusu üzerinde oluşan yeni kesişimi bul.",
      run: (n) => {
        const art =
          dots(n, (i) => {
            const x = 22 + (260 * (i + 1)) / (n + 1);
            return line(x, 22, x, 178, blue, 4);
          }) +
          line(22, 165, 282, 35, red, 4) +
          dots(n, (i) =>
            circle(
              22 + (260 * (i + 1)) / (n + 1),
              165 - (130 * (i + 1)) / (n + 1),
              7,
              gold,
              ink,
            ),
          ) +
          label(384, 60, "Kesişim", muted, 18) +
          label(384, 102, n, red, 31) +
          label(384, 151, "Sınıf · " + (n === 1 ? "H" : n + "H"), blue, 21);
        return {
          result: n + " kesişim · " + (n === 1 ? "H" : n + "H"),
          why: "Çizim düzlemin görünen kesitidir. Paralel mavi doğruların sonsuzdaki ortak noktası kırmızı doğru üzerinde değil. Sayım yalnız bu örneğe ait, bütün çeşitleri kapsamaz.",
          art,
        };
      },
    },
    explore: [
      [
        1,
        "Kırmızı çizgiyi soldan sağa izle. Mavi doğruyu bir kez kestiği yerde sarı nokta var. Tek doğrunun izine H diyoruz.",
      ],
      [
        2,
        "İkinci mavi doğru da kırmızıyı bir kez keser. Sarı noktalar iki tane oldu. İki izi topladığımızda H + H = 2H yazarız.",
      ],
      [
        3,
        "Üç sarı nokta 3H’yi gösteriyor. Her doğruya yarım ağırlık verirsen noktalar yerinde kalır ama toplam ağırlık 3/2 olur.",
      ],
    ],
    terms: [
      ["Kesişim", "İki çizginin aynı noktadan geçtiği yer.", "intersection"],
      [
        "Test doğrusu",
        "Mavi doğruların izini saymak için hepsini kesen kırmızı çizgi.",
        "test line",
      ],
      [
        "H",
        "Bu düzlemde bir doğrunun bıraktığı izi anlatmak için seçtiğimiz harf.",
        "class of a line",
      ],
      [
        "Rasyonel katsayı",
        "Bir ize verdiğimiz ve iki tam sayının oranı olarak yazılabilen ağırlık. Örneğin 1/2.",
        "rational coefficient",
      ],
    ],
    uses: "Bilgisayar cebiriyle denklemlerin kesişimlerini bulabiliriz. Projektif uzay sonsuzdaki yönleri de nokta sayar. Hodge ayrışımındaki iki sayı, karmaşık koordinatlardan ve eşleniklerinden gelen dereceleri gösterir.",
    sources: clay("hodge-conjecture", "06/hodge", "Pierre Deligne"),
  },
];
