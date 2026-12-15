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
    idea: "Bir tane bile kalmadığında sıfır deriz ve 0 yazarız. Tabakta kaç erik kaldığını artık biliyoruz. Bir tabağa hiç erik eklemezsen tabaktaki erik sayısı değişmez.",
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
    explore: [
      [
        0,
        "Soldaki yeşil erikleri parmağınla göstererek say. Bir, iki, üç, dört. Sağdaki tabağa hiç erik geçmedi. Orada sıfır erik var.",
      ],
      [
        3,
        "Soldan üç erik alıp sağa koyduk. Sağda üç mavi erik, solda bir yeşil erik var. İki tabakta birlikte hâlâ dört erik var.",
      ],
      [
        4,
        "Son yeşil eriği de verdik. Sağda dört erik oldu. Soldaki tabakta bir tane bile kalmadı. Bunu 0 diye yazıyoruz.",
      ],
    ],
    terms: [
      ["0", "“Sıfır” diye okunur. Boş bir tabaktaki erik sayısı.", "zero"],
      [
        "−",
        "“Eksi” diye okunur. Tabaktan kaç erik alacağını hemen sağındaki sayı söyler.",
        "minus sign",
      ],
      [
        "=",
        "“Eşittir” diye okunur. İşaretin iki yanında aynı miktarı iki farklı şekilde anlatırız.",
        "equals sign",
      ],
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
    explore: [
      [
        1,
        "Birer birer ölçünce √2’ye en yakın tam sayı 1. Karesi 1 ediyor. Mavi çubuk, 2’yi gösteren yeşil çubuğun yarısı kadar.",
      ],
      [
        5,
        "Birimi beşe böldük. Yedi küçük parça 7/5 eder. Karesi 49/25. Tam 2 olması için 50/25 gerekirdi. Mavi çubuk biraz kısa.",
      ],
      [
        12,
        "Şimdi 17/12’yi deniyoruz. Üstte 289, altta 288 var. Mavi çubuk çizgiyi azıcık geçti. Kesrin karesi 2’den 1/144 fazla.",
      ],
    ],
    terms: [
      [
        "√2",
        "“Karekök iki” diye okunur. Kendisiyle çarpılınca 2 eden pozitif sayıdır.",
        "square root of two",
      ],
      [
        "7/5",
        "Bir bütünü beş eş parçaya bölersen bu parçalardan yedi tanesi. Üstteki sayıya pay, alttakine payda deriz.",
        "seven fifths",
      ],
      [
        "İrrasyonel sayı",
        "İki tam sayının bölümü olarak tam yazılamayan gerçek sayı. Kesirlerle ona çok yaklaşabilirsin.",
        "irrational number",
      ],
      [
        "Çelişki",
        "İki sonucun aynı anda doğru olamaması. En sade kesrin hâlâ sadeleştirilebildiğini bulmak gibi.",
        "contradiction",
      ],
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
    explore: [
      [
        1,
        "Bir metreyi on eş parçaya ayırdık. Dokuz yeşil parça 0,9 metre ediyor. Sağdaki sarı parça 0,1 metre boşluk.",
      ],
      [
        2,
        "Alt sıra, üstteki tek sarı parçanın büyütülmüş hâli. Onun da onda dokuzunu doldurunca boşluk 0,01 metreye indi.",
      ],
      [
        3,
        "Üçüncü sırada da sarı yerin onda biri boş kaldı. Fark şimdi 0,001 metre. Her yeni 9, kalan aralığı on kat küçültüyor.",
      ],
    ],
    terms: [
      [
        "0,9",
        "“Sıfır virgül dokuz” diye okunur. Bir bütünün on eş parçasından dokuzu.",
        "zero point nine",
      ],
      [
        "…",
        "Burada üç nokta, 9 yazmaya son vermediğimizi gösterir. Son bir 9 yoktur.",
        "ellipsis",
      ],
      [
        "Limit",
        "Adım sayısını artırarak istediğin kadar yaklaşıp yakınında kalabildiğin değer. Bu örnekte 1.",
        "limit",
      ],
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
    idea: "Birden büyük olup yalnızca 1’e ve kendisine tam bölünen doğal sayılar asaldır. Çarpılınca ilk sayıyı veren asallara o sayının asal çarpanları deriz. Birden büyük her tam sayı, sıra dışında tek biçimde asal çarpanlarına ayrılır.",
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
    explore: [
      [
        6,
        "İlk kutuda 6’yı 2’ye bölünce 3 kalıyor. İkinci kutuda 3’ü 3’e böldük ve 1’e vardık. Kutulardaki sayıları çarp. 2 × 3 = 6.",
      ],
      [
        36,
        "İki yeşil kutunun altında 18 ve 9 var. İki kez 2’ye böldük. Kalan 9’u da iki kez 3’e bölünce 1’e geldik.",
      ],
      [
        37,
        "Şimdi tek bir kutu var. 37’yi daha küçük bir asal sayıya kalansız bölemiyoruz. Bu yüzden doğrudan 37’ye böldük.",
      ],
    ],
    terms: [
      [
        "÷",
        "“Bölü” diye okunur. 6 ÷ 2, altı bilyeyi iki eş gruba ayırınca her gruba kaç bilye düştüğünü söyler.",
        "division sign",
      ],
      [
        "Çarpan",
        "Bir sayıyı oluşturmak için birbiriyle çarptığımız sayılardan her biri. 2 × 3 = 6 olduğundan 2 ve 3, 6’nın çarpanıdır.",
        "factor",
      ],
      [
        "Asal",
        "1’den büyük ve yalnız 1’e ve kendine tam bölünen doğal sayı. Örneğin 2, 3 ve 5.",
        "prime number",
      ],
      [
        "2²",
        "2’yi kendisiyle çarp. İki tane ÷ 2 kutusu, başlangıçtaki sayıda en az iki tane 2 çarpanı olduğunu gösterir.",
        "two squared",
      ],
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
    explore: [
      [
        0,
        "Üst sıradaki her sayıdan üçerli gruplar yapınca iki boncuk artar. Beşerli gruplarda hiç artmayan tek aday 5. Altında 0 var.",
      ],
      [
        3,
        "Alt sırada 3’ü bul. Üstünde 8 yazıyor. Sekiz boncuktan bir beşlik grup yapınca üç, iki üçlük grup yapınca iki artar.",
      ],
      [
        4,
        "Yeşil sütun 14’e geçti. İki beşlikten sonra 4, dört üçlükten sonra 2 artar. Alttaki her sayı yalnız bir kez görünüyor.",
      ],
    ],
    terms: [
      [
        "Kalan",
        "Eşit büyüklükte yapabildiğin kadar çok grup yapınca artan miktar.",
        "remainder",
      ],
      [
        "Aday",
        "İlk koşula uyan ve ikinci koşulla da sınayacağımız sayı. Burada üçe bölünce iki artması gerekiyor.",
        "candidate",
      ],
      [
        "Aralarında asal",
        "İki sayıyı da kalansız bölen tek pozitif sayının 1 olması. Örneğin 3 ile 5.",
        "coprime",
      ],
      [
        "15 adım",
        "15 boncuk hem beş tane üçlü hem üç tane beşli yapar. O yüzden 15 boncuk eklediğinde iki kalan da değişmez.",
        "fifteen steps",
      ],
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
    explore: [
      [
        0,
        "İlk sütun boş. x yerine 0 yazınca sağda 3 kalıyor. Her satır numarasını kendisiyle çarp. Yediye böldüğünde hiç 3 kalmaz.",
      ],
      [
        2,
        "Bu sütunda sağ taraf 15. Yediye bölünce 1 artıyor. 1 × 1 = 1 ve 6 × 6 = 36 da aynı kalanı verir. İki kırmızı nokta var.",
      ],
      [
        6,
        "Son sütunda sağ taraf 231, yani 33 tane 7. Kalan sıfır. Satır numaralarından yalnızca 0’ın karesi bu kalanı verir.",
      ],
    ],
    terms: [
      [
        "x ve y",
        "x alttan okuduğun sütun numarası, y soldan okuduğun satır numarası. Her ikisi de 0’dan 6’ya kadar.",
        "coordinates x and y",
      ],
      [
        "y² ve x³",
        "y² için satır numarasını kendisiyle çarp. x³ için üç tane sütun numarasını çarp. Örneğin 2³ = 2 × 2 × 2 = 8.",
        "y squared and x cubed",
      ],
      [
        "≡ (mod 7)",
        "Eşleştirilen iki sayının 7’ye bölümünden kalan aynı olmalı. Örneğin 36 ile 1.",
        "congruent modulo seven",
      ],
      [
        "Sonsuzdaki nokta",
        "Noktaları toplama kuralında sıfır gibi davranan ek nokta. Tabloda yer almaz ama toplam nokta sayısına eklenir.",
        "point at infinity",
      ],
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
