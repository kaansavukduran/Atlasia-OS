import type { Source, Topic } from "./model";
import {
  box,
  circle,
  dots,
  line,
  label,
  ink,
  teal,
  blue,
  red,
  pale,
  cream,
  gold,
  muted,
} from "./draw";

const bio = (name: string, slug = name): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + slug + "/",
];
const mw = (name: string, slug: string): Source => [
  "MathWorld · " + name,
  "https://mathworld.wolfram.com/" + slug + ".html",
];
function primes(input: number) {
  const parts: number[] = [];
  for (let divisor = 2; divisor <= input; divisor++) {
    while (input % divisor === 0) {
      parts.push(divisor);
      input /= divisor;
    }
  }
  return parts;
}

export const integers: Topic[] = [
  {
    id: "sayi-sifir",
    title: "Sıfır da bir sayıdır",
    level: 1,
    year: 628,
    when: "628",
    history:
      "Hindistan’da Brahmagupta, 628’de yazdığı eserinde sıfırla nasıl hesap yapılacağını anlattı. Boş basamağı gösteren işaretler daha önce de vardı. Onun sıfıra bölme önerisi bugün geçerli sayılmaz.",
    ask: "Tabakta dört erik var. Hepsini arkadaşlarına verirsen tabakta kaç erik kalır?",
    idea: "Bir tane bile kalmadığında sıfır deriz ve 0 yazarız. Tabakta kaç erik kaldığını artık biliyoruz. Bir sayının yanına hiç erik eklemezsen sayı değişmez.",
    worked: [
      "Dördün içinden önce üç erik al. Bir erik kaldı.",
      "Son eriği de ver. 4 − 4 = 0.",
      "Boş tabağa iki erik koy. 0 + 2 = 2. Sonra hiç ekleme. 2 + 0 = 2.",
    ],
    lab: {
      knob: "Verdiğin erik",
      min: 0,
      max: 4,
      start: 3,
      try: "Son eriği de ver. Boş tabaktaki sayı ne oldu? Sonra birini geri al.",
      run: (n) => ({
        result: `4 − ${n} = ${4 - n}`,
        why:
          n === 4
            ? "Tabak hâlâ burada. Üzerinde hiç erik yok. Sayısı sıfır."
            : `Dört eriğin ${n} tanesini verdin. Senin tabağında ${4 - n} erik kaldı.`,
        art: dots(
          2,
          (j) =>
            label(125 + 230 * j, 29, j ? "Verdiklerin" : "Tabağın", ink, 19) +
            circle(125 + j * 230, 112, 70, cream, muted, 4) +
            dots(j ? n : 4 - n, (i) =>
              circle(
                101 + 230 * j + 48 * (i % 2),
                88 + 48 * Math.floor(i / 2),
                19,
                j ? blue : teal,
                ink,
                1.5,
              ),
            ),
        ),
      }),
    },
    quiz: [
      "Boş bir kutuya hiç taş koymadın. İçinde kaç taş var?",
      "0",
      "1",
      "Bilmiyoruz",
      "Başta taş yoktu. Hiç eklemedin. 0 + 0 = 0.",
    ],
    uses: "Bir programda 0, sayımın bittiğini ve hiç kayıt bulunmadığını anlatabilir. Henüz sayılmayan kayıtlar için ayrı bir durum tutmak iyi olur.",
    sources: [
      bio("Brahmagupta"),
      [
        "MacTutor · Sıfırın tarihi",
        "https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/",
      ],
    ],
    link: 409,
  },
  {
    id: "sayi-irrasyonel",
    title: "İrrasyonel sayılar ve √2’nin ispatı",
    level: 2,
    year: -380,
    when: "MÖ 4. yüzyıl",
    history:
      "Theaitetos, Antik Yunan’da ortak bir birimle tam ölçülemeyen uzunlukları sınıflandırdı. Çalışmalarının izleri Öklid’in Elementler’inin onuncu kitabında görülür. √2’nin ilk ispatını kimin yaptığı kesin bilinmiyor.",
    ask: "Kenarı bir olan karenin köşegeni √2 birim. Çok ince bir cetvel kullanırsan uzunluğu tam bir kesir olarak yazabilir misin?",
    idea: "İki tam sayının oranı olarak yazılabilen sayıya rasyonel, yazılamayan gerçek sayıya irrasyonel deriz. Payda sıfır olamaz. √2 kesir olsaydı ne olurdu? Bir çelişki bulursak varsayımımız yanlıştır.",
    worked: [
      "√2 = a/b olsun. Kesri sonuna kadar sadeleştir. a ve b’nin ortak böleni olarak 1 dışında pozitif sayı kalmasın.",
      "İki tarafın karesini al ve b² ile çarp. a² = 2b², yani a² çift.",
      "Tek sayı kendisiyle çarpılınca tek olur. Öyleyse a çifttir. Bir tam sayı k için a = 2k yaz.",
      "Yerine koy. 4k² = 2b² olduğundan b² = 2k². Demek ki b de çift.",
      "İkisi de çiftse kesri ikiyle sadeleştirebilirdik. Bu çelişki, √2’nin tam bir kesir olamayacağını gösterir.",
    ],
    lab: {
      knob: "Cetvelin bölme sayısı",
      min: 1,
      max: 12,
      start: 5,
      try: "Paydayı 5, sonra 12 yap. En yakın kesrin karesi tam iki oluyor mu?",
      run: (n) => {
        const a = Math.round(n * Math.SQRT2),
          sq = a * a,
          t = 2 * n * n,
          w = 390 / Math.max(sq, t);
        return {
          result: `(${a}/${n})² = ${sq}/${n * n} ${sq < t ? "<" : ">"} 2`,
          why: `Üstte payın karesi ${sq}, altta paydanın karesinin iki katı ${t}. Fark ${Math.abs(sq - t)}. Deney yakınlığı gösterir. Tüm kesirleri eleyen adım ispattır.`,
          art:
            label(37, 33, `${a}² = ${sq}`, blue, 20, "start") +
            box(37, 46, sq * w, 38, blue) +
            label(37, 123, `2 × ${n}² = ${t}`, teal, 20, "start") +
            box(37, 135, t * w, 38, teal) +
            line(37 + t * w, 39, 37 + t * w, 180, red, 2),
        };
      },
    },
    quiz: [
      "√2 için çelişkiyi hangi bulgu verir?",
      "En sade kesrin payı ve paydası çift çıktı.",
      "Bir yaklaşımın son basamağı 4 çıktı.",
      "Bir kesrin payı paydasından büyük çıktı.",
      "Pay ve payda çiftse ikiye bölünebilir. Bu, seçtiğimiz kesrin en sade olmasıyla çelişir.",
    ],
    uses: "Bir program √2’yi sonlu ondalık basamakla yaklaşık saklar. Tam karşılaştırma gereken durumlarda iki pozitif uzunluğun karelerini karşılaştırabilirsin.",
    sources: [
      bio("Theaitetos", "Theaetetus"),
      mw("İkinin karekökü", "PythagorassConstant"),
      mw("İrrasyonel sayı", "IrrationalNumber"),
    ],
  },
  {
    id: "sayi-sonsuz-ondalik",
    title: "Devirli ondalık sayılar ve 0,999… = 1",
    level: 2,
    year: 1585,
    when: "1585 · ondalık kesirler",
    history:
      "Simon Stevin, 1585 tarihli kitabında ondalık kesirlerle hesap yapmayı geniş bir okur kitlesine anlattı. Bugünkü virgül ve üç noktayla yazacağımız örnek, bu basamak fikrini sonsuza götürüyor.",
    ask: "Her gün bir metreye kalan boşluğun onda dokuzunu dolduruyorsun. 0,9 ile 0,99 birden küçük. Peki sonu olmayan 0,999… ne kadar?",
    idea: "Virgülden sonra bir rakam ya da rakam grubu sürekli tekrarlıyorsa sayıya devirli ondalık deriz. Üç nokta aynı düzenin sürdüğünü gösterir. Sonsuz yazım, sonlu parçaların yaklaştığı değeri, yani limiti anlatır.",
    worked: [
      "1’i üçe böl. Her adımda kalan 1 olduğundan her yeni basamak 3 gelir. 1/3 = 0,333…",
      "Üçle çarpınca 3 × (1/3) = 1. Basamakların üç katı da 0,999… eder.",
      "Boşlukla kontrol et. 1 − 0,9 = 0,1. Ardından 1 − 0,99 = 0,01. Her yeni dokuz, boşluğu onda birine indirir.",
      "Kaç basamak yazarsan yaz sonlu kesitte boşluk var. Ama sabit bir pozitif boşluk seçersen yeterince basamakta ondan küçük kalırız. Limitte fark sıfırdır.",
    ],
    lab: {
      knob: "Yazılan dokuz sayısı",
      min: 1,
      max: 8,
      start: 2,
      try: "Her adımda sadece son boşluğu on eş parçaya ayır. Boş kalan parça nasıl küçülüyor?",
      run: (n) => {
        const diff = "0," + "0".repeat(n - 1) + "1";
        return {
          result: `1 − 0,${"9".repeat(n)} = ${diff}`,
          why: `Her satırda önceki boşluğa büyüteçle bakıyorsun. Dokuz parçayı doldurdun. Son boşluğun gerçek uzunluğu ${diff} metre.`,
          art: dots(n, (j) =>
            dots(10, (i) =>
              box(31 + 42 * i, 16 + 21 * j, 39, 17, i < 9 ? teal : gold, 2),
            ),
          ),
        };
      },
    },
    quiz: [
      "0,666… hangi kesre eşit?",
      "2/3",
      "66/100",
      "6/10",
      "1/3 = 0,333… olduğundan iki katı 0,666… olur. Diğer iki seçenek yalnızca ilk birkaç basamağı tutar.",
    ],
    uses: "Ekrandaki 0,999 ile sonsuz devirli 0,999… farklıdır. Yuvarlama ile sayının matematiksel değerini ayırmak, yazılımda eşitlik sınamalarını doğru kurmaya yardım eder.",
    sources: [
      bio("Simon Stevin", "Stevin"),
      mw("Devirli ondalıklar", "RepeatingDecimal"),
      mw("Ondalık açılım", "DecimalExpansion"),
    ],
    link: 413,
  },

  {
    id: "sayi-otuzalti",
    title: "36’yı asal çarpanlarına ayırmak",
    year: -300,
    when: "Yaklaşık MÖ 300",
    level: 2,
    history:
      "Öklid’in Elementler’inde VII. kitabın 30. önermesi, iki sayının çarpımını bölen bir asalın bu sayılardan en az birini böldüğünü söyler. Bu sonuç, asal çarpanların neden tek türlü belirlendiğini açıklar.",
    ask: "36 bilyeyi önce dört torbaya dokuzar, sonra altı torbaya altışar koy. Grupları daha küçük eş gruplara bölersen aynı sayılara varır mısın?",
    idea: "Birden büyük olup yalnızca 1’e ve kendisine tam bölünen sayılar asaldır. Çarpılınca ilk sayıyı veren asallara o sayının asal çarpanları deriz. Birden büyük her tam sayı, sıra dışında tek biçimde asal çarpanlarına ayrılır.",
    worked: [
      "36 = 4 × 9 yaz. 4 = 2 × 2 ve 9 = 3 × 3. Sonuç 2 × 2 × 3 × 3.",
      "Bu kez 36 = 6 × 6 ile başla. 6 = 2 × 3. Yine iki tane 2 ve iki tane 3 var.",
      "Bunu 2² × 3² diye kısalt. Üstteki sayı, çarpanın kaç kez kullanıldığını söyler.",
      "Başka bir asal çıkabilir miydi? Öklid’in önermesine göre o asal, bu dört çarpandan birini bölmeli. Bir asal başka bir asalı bölemez.",
    ],
    lab: {
      knob: "Bilye sayısı",
      min: 2,
      max: 60,
      start: 36,
      try: "36, 37 ve 38’i karşılaştır. Hangi sayıda tek asal çarpan kutusu kalıyor?",
      run: (n) => {
        const parts = primes(n),
          w = 420 / parts.length;
        let current = n;
        return {
          result:
            parts.length === 1 ? `${n} asaldır` : `${n} = ${parts.join(" × ")}`,
          why:
            parts.length === 1
              ? "Bu sayıdan daha küçük hiçbir asal sayı onu tam bölmüyor."
              : "Kutulardaki asallarla soldan sağa böl. Her kutunun altındaki sayı bölme sonucudur. Bir kalınca işin biter.",
          art:
            label(240, 35, `${n} ile başla`) +
            dots(parts.length, (i) => {
              const x = 30 + w * (i + 0.5),
                v = parts[i];
              current /= v;
              return (
                box(x - 34, 56, 68, 52, v === 2 ? teal : blue) +
                label(x, 90, `÷ ${v}`, cream, 20) +
                line(x, 110, x, 133, muted, 2) +
                label(x, 161, current, ink, 23)
              );
            }),
        };
      },
    },
    quiz: [
      "60’ın asal çarpanlarına tam ayrılmış biçimi hangisi?",
      "2 × 2 × 3 × 5",
      "4 × 3 × 5",
      "2 × 3 × 5",
      "4’ü tekrar 2 × 2 olarak açmalısın. 2 × 3 × 5 ise 30 eder.",
    ],
    uses: "Bir işi 36 eş parçaya bölen program 4 × 9 ya da 6 × 6 düzeni kurabilir. Asal çarpanları gruplamak bütün olası dikdörtgen düzenlerini bulmanı sağlar.",
    sources: [
      bio("Öklid", "Euclid"),
      [
        "Clark Üniversitesi · Elementler VII.30",
        "https://mathcs.clarku.edu/~djoyce/java/elements/bookVII/propVII30.html",
      ],
      mw("Aritmetiğin temel teoremi", "FundamentalTheoremofArithmetic"),
    ],
    link: 404,
  },
  {
    id: "sayi-kalan",
    title: "Çin kalan teoremi",
    year: 1247,
    when: "1247 · genel yöntem",
    level: 3,
    history:
      "Çin’de Sun Zi’ye atfedilen metindeki bir soru, üçer, beşer ve yedişer sayınca kalan nesnelerle ilgilidir. Metnin tarihi tartışmalıdır. Qin Jiushao 1247’de yayımlanan kitabında bu tür sorular için genel bir yöntem anlattı.",
    ask: "Bir avuç boncuğu üçer ayırınca iki, beşer ayırınca üç boncuk artıyor. On beşten az boncuk varsa kaç tane var?",
    idea: "Ortak pozitif böleni yalnızca 1 olan iki sayıya aralarında asal deriz. Böyle iki sayıya bölümden kalanları bilmek, sayıların çarpımı kadar ardışık tam sayı içinde tam bir çözüm belirler.",
    worked: [
      "Üçe bölümde kalanı iki olan adayları yaz. 2, 5, 8, 11, 14.",
      "Her birinin beşe bölümünden kalanlar sırasıyla 2, 0, 3, 1, 4. Aradığın üç, yalnız 8’in altında.",
      "15 = 3 × 5 olduğu için 8’e 15 eklediğinde iki kalan da aynı kalır. Sonraki çözüm 23.",
      "İki çözümün farkı hem 3’e hem 5’e bölünür. Bunlar aralarında asal olduğundan fark 15’e de bölünür. Birbirinden farklı çözümler en az 15 adım aralıktadır.",
    ],
    lab: {
      knob: "Beşe bölümden kalan",
      min: 0,
      max: 4,
      start: 3,
      try: "Üçe bölümden kalan iki kalsın. Diğer kalanı değiştir. Her seferinde kaç aday seçiliyor?",
      run: (n) => {
        const vals = [2, 5, 8, 11, 14],
          x = vals.find((v) => v % 5 === n)!;
        return {
          result: `Aranan sayı ${x}, sonraki çözüm ${x + 15}`,
          why: `${x} = 3 × ${Math.floor(x / 3)} + 2 ve ${x} = 5 × ${Math.floor(x / 5)} + ${n}. İki koşulu aynı sütun sağlıyor.`,
          art:
            label(240, 27, "Üçe bölünce iki kalanlar", ink, 19) +
            dots(5, (i) => {
              const a = vals[i],
                X = 64 + 88 * i,
                active = a === x;
              return (
                box(X - 35, 40, 70, 124, active ? teal : pale) +
                label(X, 81, a, active ? cream : ink, 23) +
                line(X - 21, 103, X + 21, 103, active ? cream : muted) +
                label(X, 149, a % 5, active ? cream : blue, 23)
              );
            }) +
            label(240, 191, "Beşe bölümden kalan", blue, 16),
        };
      },
    },
    quiz: [
      "İkiye bölünce bir, üçe bölünce iki kalan en küçük pozitif sayı ne?",
      "5",
      "2",
      "3",
      "Üçe göre kalanı iki olan 2 ile 5’i dene. 2 çift, 5 tek olduğu için yalnızca 5 uygundur.",
    ],
    uses: "Büyük tam sayılarla çalışırken bazı hesapları küçük ve aralarında asal modüllerde ayrı ayrı yapabilirsin. Sonucun hangi aralıkta olduğunu biliyorsan kalanlardan tek bir değer elde edebilirsin.",
    sources: [
      bio("Sun Zi", "Sun_Zi"),
      bio("Qin Jiushao", "Qin_Jiushao"),
      mw("Çin kalan teoremi", "ChineseRemainderTheorem"),
    ],
    link: 422,
  },

  {
    id: "sayi-egri",
    title: "Eliptik eğrilerde asal modülde nokta sayımı",
    level: 3,
    year: 1933,
    when: "1930’lar",
    history:
      "Helmut Hasse 1930’larda sonlu cisimlerde eliptik eğrilerin nokta sayısı için bir sınır kanıtladı. p asal olduğunda nokta sayısı, p + 1’den en çok 2√p kadar uzaklaşabilir.",
    ask: "Yedi satırlı, yedi sütunlu bir tabloda y² ile x³ + 2x + 3 aynı kalanı verdiğinde bir taş koy. Her sütunda taş çıkacak mı?",
    idea: "Burada x ve y, 0 ile 6 arasındaki kalanlardır. Her işlemden sonra 7’ye bölümden kalanı alırız. y² = x³ + 2x + 3 bu hesapta bir eliptik eğri örneğidir. Noktaları toplama kuralının birimi, tablonun dışında kalan sonsuzdaki noktadır.",
    worked: [
      "y yerine 0’dan 6’ya kadar her sayıyı koy. Karelerin kalanları 0, 1, 4, 2, 2, 4, 1.",
      "x = 2 için sağ taraf 8 + 4 + 3 = 15. Kalan 1. Bu kalanı y = 1 ve y = 6 verir. İki nokta bulduk.",
      "x = 0 için sağ taraf 3. Hiçbir kare 3 kalanı vermediğinden bu sütun boştur.",
      "Tüm sütunlardaki sayılar sırasıyla 0, 0, 2, 2, 0, 0, 1. Toplam beş noktaya sonsuzdaki bir noktayı ekleyince altı eder.",
      "Hasse sınırını denetle. 7 + 1 ile 6 arasında iki fark var. Bu, 2√7’den küçüktür.",
    ],
    lab: {
      knob: "Sütun x",
      min: 0,
      max: 6,
      start: 2,
      try: "2, 4 ve 6’yı dene. Bir sütunda iki, hiç veya tek nokta oluşmasının nedenini kareler listesinde bul.",
      run: (n) => {
        const residual = (x: number) => (x ** 3 + 2 * x + 3) % 7,
          r = residual(n),
          ys = [0, 1, 2, 3, 4, 5, 6].filter((y) => (y * y) % 7 === r);
        return {
          result: `x = ${n}   Sağ tarafın kalanı ${r}   ${ys.length} nokta`,
          why: ys.length
            ? `Karesi ${r} kalanını veren y değerleri bu sütunda işaretli. Çözüm kümesi { ${ys.join(", ")} }.`
            : `Karelerin kalanı yalnız 0, 1, 2 veya 4 olabilir. ${r} bu listede yok.`,
          art:
            box(37 + 24 * n, 8, 22, 164, pale) +
            dots(
              7,
              (i) =>
                label(48 + 24 * i, 192, i, ink, 16) +
                label(18, 167 - 24 * i, i, ink, 16) +
                dots(7, (j) => {
                  const hit = residual(i) === (j * j) % 7;
                  return circle(
                    48 + 24 * i,
                    161 - 24 * j,
                    hit ? 8 : 2,
                    hit ? (i === n ? red : teal) : muted,
                  );
                }),
            ) +
            label(349, 43, `x = ${n}`, ink, 22) +
            label(349, 88, `y² ≡ ${r} (mod 7)`, blue, 20) +
            label(
              349,
              130,
              ys.length ? "y = " + ys.join(" veya ") : "Çözüm yok",
              red,
              20,
            ) +
            label(349, 174, `${ys.length} nokta`, teal, 19),
        };
      },
    },
    quiz: [
      "Bu tabloda y² için gereken kalan sıfırsa sütunda kaç nokta olur?",
      "1",
      "2",
      "7",
      "Yalnız y = 0 karesi alındığında sıfır kalanını verir. Sonsuzdaki nokta hiçbir sütuna ait değildir.",
    ],
    uses: "Birch ve Swinnerton-Dyer varsayımına giden adımlardan biri, aynı eğriyi birçok uygun asal için saymaktır. Burada 7 + 1 − 6 = 2, eğrinin L fonksiyonuna giren bir katsayıdır. Tek başına rasyonel noktaların yapısını belirlemez.",
    sources: [
      bio("Helmut Hasse", "Hasse"),
      [
        "MIT 18.783 · Hasse teoremi ve sayım",
        "https://math.mit.edu/classes/18.783/2025/LectureNotes7.pdf",
      ],
      [
        "Clay · Birch ve Swinnerton-Dyer",
        "https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/",
      ],
    ],
  },
];
