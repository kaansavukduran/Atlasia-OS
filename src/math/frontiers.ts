import {
  box,
  circle,
  dots,
  fmt,
  gold,
  ink,
  label,
  line,
  pale,
  path,
  red,
  teal,
  blue,
  cream,
} from "./draw";
import type { Topic, Source } from "./model";
const mac = (page: string, name: string): Source => [
  "St Andrews · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + page + "/",
];
const history: Source = [
  "St Andrews · Topolojinin tarihi",
  "https://mathshistory.st-andrews.ac.uk/HistTopics/Topology_in_mathematics/",
];
const topology: Source = [
  "MIT 18.901 · Topoloji",
  "https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/",
];
const lean: Source = [
  "Mathematics in Lean · Sayılar teorisi",
  "https://leanprover-community.github.io/mathematics_in_lean/C05_Elementary_Number_Theory.html",
];
const primes = [2, 3, 5, 7, 11, 13];
const entropy: Source = [
  "Shannon · 1948 tarihli makale, Harvard arşivi",
  "https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf",
];
export const frontiers: Topic[] = [
  {
    id: "asal-ispati",
    title: "Asal sayılar neden bitmez?",
    year: -300,
    when: "Yaklaşık MÖ 300",
    level: 2,
    history:
      "Öklid, Elemanlar’ın dokuzuncu kitabında verilen herhangi bir asal sayı listesinden daha çok asal olduğunu gösterdi. Bugünkü çarpım anlatımı onun ortak kat fikrini kullanır.",
    ask: "Bütün asal sayıları bir deftere yazdığını düşün. Defterin eksik olduğunu bütün sayıları saymadan gösterebilir misin?",
    idea: "Bir sayı diğerini kalansız bölerse ona bölen deriz. Listendeki sayıların hepsini çarp. Çarpıma bir eklersen listedeki her sayıya bölündüğünde bir artar.",
    worked: [
      "Listen 2, 3 ve 5 olsun. Hepsinin katı olan 2 × 3 × 5 = 30 sayısını kur.",
      "Bir ekle. 31 sayısı 2, 3 ve 5 ile bölündüğünde hep 1 kalır.",
      "31 burada asaldır. Genel durumda sayı bileşik de olabilir. Birden büyük her tam sayının en az bir asal böleni vardır. Bunu bir böleni küçülte küçülte buluruz.",
      "Yeni sayının asal bölenlerinden hiçbiri listede olamaz. Aynı adımlar her sonlu listede çalışır. Demek ki son asal yoktur.",
    ],
    lab: {
      knob: "Listedeki asal sayısı",
      min: 1,
      max: 6,
      start: 3,
      try: "Altı asalı çarpıp bir ekle. Yeni sayının kendisi daima asal mı?",
      run: (n) => {
        const p = primes.slice(0, n),
          k = p.reduce((a, b) => a * b, 1) + 1;
        return {
          result: p.join(" × ") + " + 1 = " + k,
          why:
            n === 6
              ? "30031 = 59 × 509. Sonuç bileşik, ama iki asal bölen de listenin dışında."
              : k +
                " sayısı asal. Kutudaki sayıya bölünce 1 kalıyor. Sarı nokta bu kalanı gösteriyor.",
          art:
            dots(n, (i) => {
              const x = 240 + (i - (n - 1) / 2) * 73;
              return (
                box(x - 30, 23, 60, 58, teal, 12) +
                label(x, 61, p[i], cream, 24) +
                line(x, 84, x, 109, ink, 2) +
                circle(x, 123, 10, gold, ink)
              );
            }) + label(240, 176, "Her bölmede 1 kaldı", ink, 22),
        };
      },
    },
    explore: [
      [
        1,
        "Kutudaki tek asal 2. Bir ekleyince 3 olur. Üç taşı ikişer ayırınca artan tek taşı alttaki sarı nokta gösterir.",
      ],
      [
        3,
        "2 × 3 × 5 = 30 sayısı üç kutudaki sayılara da tam bölünür. 31’de her kutunun altında bir nokta var, çünkü 1 ekledik.",
      ],
      [
        6,
        "Bu kez 30031 = 59 × 509. Altı sarı nokta da yerinde. Listedekilerin hiçbiri 30031’i tam bölmediği için iki asal bölen de yeni.",
      ],
    ],
    terms: [
      [
        "Asal sayı",
        "Yalnızca 1’e ve kendisine tam bölünen, 1’den büyük pozitif tam sayı.",
        "prime number",
      ],
      [
        "Çarpım",
        "Sayıları çarpınca çıkan sonuç. Örneğin 2 × 3 × 5 = 30.",
        "product",
      ],
      [
        "Bölen",
        "Bir sayıyı hiç artan bırakmadan bölen sayı. 5, 30’un bir bölenidir.",
        "divisor",
      ],
      [
        "Bileşik sayı",
        "1 ve kendisi dışında da pozitif böleni olan, 1’den büyük tam sayı.",
        "composite number",
      ],
    ],
    uses: "Bilgisayar çok uzun bir listeyi tarayabilir. Bu ispat ise makinenin belleğine sığmayacak listeler için de geçerlidir.",
    sources: [
      [
        "Clark Üniversitesi · Elemanlar IX.20",
        "https://mathcs.clarku.edu/~djoyce/java/elements/bookIX/propIX20.html",
      ],
      lean,
    ],
  },
  {
    id: "yuzey",
    title: "Topoloji ve Euler’in sayısı",
    year: 1750,
    when: "1750 · Euler’in mektubu",
    level: 3,
    history:
      "Euler, Goldbach’a yazdığı mektupta çokyüzlülerin köşe, ayrıt ve yüz sayıları arasında bir ilişki anlattı. Poincaré 1895’te şekillerin bağlantılarını cebirle incelemeyi geliştirdi.",
    ask: "Küpün bir yüzüne köşegen çizmek, yüzeyi kaç parçaya ayırdığını değiştirir. Peki değişmeyen ne var?",
    idea: "Köşelerin sayısına K, köşeleri bağlayan ayrıtların sayısına A, yüz sayısına Y diyelim. Euler karakteristiği χ = K − A + Y. Topoloji, bir şekli kesmeden ve yapıştırmadan esnetirken korunan özellikleri inceler.",
    worked: [
      "Küpte 8 köşe, 12 ayrıt, 6 yüz say. 8 − 12 + 6 = 2.",
      "Bir yüzü köşegenle böl. Bir yeni ayrıt ve bir yeni yüz eklenir. 8 − 13 + 7 yine 2.",
      "Bir ayrıtın ortasına bir köşe koy. Bir ayrıt ikiye bölünür. K ve A birlikte bir artar. χ değişmez.",
      "Bağlantılı, kapalı, yönlendirilebilir bir yüzeyde g kulp varsa χ = 2 − 2g. Küre için 2, simit yüzeyi için 0 çıkar. İki yerel sayım bu genel teoremin yalnızca bir parçasıdır.",
    ],
    lab: {
      knob: "Çizilen köşegen",
      min: 0,
      max: 6,
      start: 1,
      try: "Açılmış küpün karelerini sırayla ikiye ayır. Sayımı kapalı küp üzerinde tut.",
      run: (n) => ({
        result: "8 − " + (12 + n) + " + " + (6 + n) + " = 2",
        why: "Küpü katlayınca dış kenarlar birleşir. Her çapraz çizgi bir yüz ve bir ayrıt ekler. Birbirini götüren iki değişiklik görüyorsun.",
        art: [
          [0, 1],
          [1, 0],
          [1, 1],
          [2, 1],
          [3, 1],
          [1, 2],
        ]
          .map(([i, j], k) => {
            const x = 120 + i * 60,
              y = 10 + j * 60;
            return (
              box(x, y, 60, 60, k < n ? "#b9dfcc" : pale, 0, ink) +
              (k < n ? line(x, y, x + 60, y + 60, red, 4) : "")
            );
          })
          .join(""),
      }),
    },
    explore: [
      [
        0,
        "Altı kareyi katlayıp küp yap. Kenarlar birleşince 8 köşe, 12 ayrıt ve 6 yüz sayarsın. 8’den 12’yi çıkarıp 6 ekleyince 2 kalır.",
      ],
      [
        1,
        "Soldaki kareye kırmızı çizgi geldi. Tek yüz iki üçgen oldu. Yeni ayrıt için 1 çıkar, yeni yüz için 1 ekle. Sonuç yine 2.",
      ],
      [
        6,
        "Her kare iki üçgene ayrıldı. 12 yüz ve 18 ayrıt var. Köşeler aynı kaldığı için 8 − 18 + 12 hesabı yine 2 verir.",
      ],
    ],
    terms: [
      [
        "Yüz",
        "Küpün dışındaki her parça. Bir kareyi çapraz bölersen iki üçgen yüz oluşur.",
        "face",
      ],
      ["Ayrıt", "Yan yana iki yüzün buluştuğu çizgi parçası.", "edge"],
      [
        "Köşegen",
        "Burada bir karenin karşılıklı iki köşesini birleştiren çizgi.",
        "diagonal",
      ],
      [
        "χ",
        "Köşe sayısından ayrıt sayısını çıkarıp yüz sayısını ekleyince bulduğun değer. Adı Euler karakteristiği.",
        "Euler characteristic",
      ],
    ],
    uses: "Üç boyutlu bir yüzey ağını işlerken bu toplamı izleyebilirsin. Beklenmeyen değişim bir boşluğu veya yeni bağlantıyı araştırmak için ipucudur.",
    sources: [
      history,
      topology,
      [
        "MathWorld · Euler karakteristiği",
        "https://mathworld.wolfram.com/EulerCharacteristic.html",
      ],
    ],
  },
  {
    id: "dunya",
    title: "İki gölgeyle Dünya’yı ölçmek",
    year: -240,
    when: "MÖ 3. yüzyıl · Eratosthenes",
    level: 2,
    history:
      "Eratosthenes, Syene ile İskenderiye’de yaz gündönümünde öğle vakti Güneş’in konumu ile iki kent arasındaki uzaklığı ilişkilendirdi. Eseri kayıp. Anlatım daha sonraki aktarımlara dayanır. Eski uzunluk birimi stadionun değeri konusunda belirsizlik var.",
    ask: "Dünya’nın çevresini baştan sona dolaşmadan bir yolun uzunluğuyla hesaplayabilir misin?",
    idea: "Dünya’yı tam bir küre, iki kenti aynı boylamda ve Güneş ışınlarını birbirine paralel kabul et. Bir kentte dik çubuğun gölgesi yoksa öteki kentte çubukla ışın arasındaki açı, merkezden iki kente çizilen doğruların açısına eşittir.",
    worked: [
      "Tam dönüş 360°. İki kent arasındaki açıyı 7,2° al. 360 ÷ 7,2 = 50. Bu yol bir turun ellide biri.",
      "Aradaki yolu 5.000 stadion olarak al. Aynı uzunlukta 50 yol birleştir. 50 × 5.000 = 250.000 stadion.",
      "Bugünkü birimle başka bir örnek yap. İki ölçüm noktası arası 800 km olsaydı aynı açıdan 50 × 800 = 40.000 km bulurdun. Bu işlem birim dönüşümü değildir.",
    ],
    lab: {
      knob: "Açı (derecenin onda biri)",
      min: 40,
      max: 100,
      start: 72,
      try: "Yol uzunluğunu 800 km olarak sabitle. Ölçtüğün açı biraz büyürse çevre tahmini büyür mü?",
      run: (n) => {
        const a = n / 10,
          rad = (a * Math.PI) / 180;
        return {
          result: "Çevre ≈ " + fmt((800 * 360) / a, 0) + " km",
          why:
            "Daire üzerindeki iki nokta, iki kenti gösteriyor. Açı " +
            fmt(a) +
            "° olursa yoldan yaklaşık " +
            fmt(360 / a, 2) +
            " tane gerekir. Küçük bir açı hatası bütün hesapta büyür.",
          art:
            circle(121, 101, 86, "#b9dfcc", ink) +
            line(121, 101, 121, 15, blue, 2) +
            line(
              121,
              101,
              121 + 86 * Math.sin(rad),
              101 - 86 * Math.cos(rad),
              red,
              2,
            ) +
            circle(121, 15, 3, blue) +
            circle(121 + 86 * Math.sin(rad), 101 - 86 * Math.cos(rad), 3, red) +
            circle(121, 101, 4, ink) +
            label(340, 82, fmt(a) + "°", ink, 30) +
            label(340, 127, "Yay 800 km", teal, 21),
        };
      },
    },
    explore: [
      [
        60,
        "Merkezdeki mavi ve kırmızı çizgiler arasında 6° var. Bir tur 360° olduğu için 800 km’lik yol 60 kere sığar. Çevre 48.000 km.",
      ],
      [
        72,
        "Açı şimdi 7,2°. Aynı 800 km’lik yol bir turun daha büyük parçasını kaplar. 360 ÷ 7,2 = 50 yol, yani 40.000 km yeter.",
      ],
      [
        90,
        "Açı 9° olunca bir turda 40 yol kalır. 40 × 800 = 32.000 km. Yol aynıyken ölçtüğün açıyı büyütmek çevre tahminini küçültür.",
      ],
    ],
    terms: [
      [
        "°",
        "Derece işareti. Tam bir dönüşü 360 eşit parçaya ayırırsan her biri bir derecedir.",
        "degree sign",
      ],
      [
        "Yay",
        "Çember üzerinde iki noktayı birleştiren eğri yol. Burada uzunluğu 800 kilometre.",
        "arc",
      ],
      [
        "Çevre",
        "Çember boyunca bir kez dolaşıp başladığın yere dönene kadar gittiğin yol.",
        "circumference",
      ],
    ],
    uses: "Tek bir ölçümden genel bir sonuca geçerken hangi varsayımları yaptığını yaz. Elde ettiğin sonucu ne kadar hassas bildiğini de ölçümün hatası belirler.",
    sources: [
      mac("Eratosthenes", "Eratosthenes"),
      [
        "MathWorld · Küre üzerindeki uzaklık",
        "https://mathworld.wolfram.com/GreatCircleDistance.html",
      ],
    ],
  },
  {
    id: "sonsuz",
    title: "Sonsuzlukları eşlemek",
    year: 1874,
    when: "1874 · Cantor",
    level: 3,
    history:
      "Cantor 1874’te gerçek sayıların doğal sayılar gibi listelenemeyeceğini gösterdi. Aşağıdaki köşegen fikri daha sonraki çalışmasına dayanır.",
    ask: "İlk dersteki kâselerin sonu gelmeseydi her kâseye yine bir taş verebilir miydin?",
    idea: "İki kümenin her öğesini ötekinden tam bir öğeyle, tekrarsız ve açıkta kalan olmadan eşleştirebilirsen büyüklükleri aynıdır. Tüm pozitif tam sayıları yalnız çiftlerle eşleyebilirsin. n numaralı sayı 2n ile eşleşir.",
    worked: [
      "Sonsuz uzunlukta sıfır ve bir dizilerinin tümünü birinci, ikinci, üçüncü diye listeleyebildiğimizi varsay.",
      "Birinci satırın ilk bitini, ikinci satırın ikinci bitini ve böyle devam ederek her satırın kendi sırasındaki biti ters çevir.",
      "Oluşan yeni dizi, listedeki her satırdan en az bir yerde ayrılır. n’inci satırla n’inci bitinde uyuşmaz.",
      "Yeni dizi listede olamaz. Bu bir çelişki. Öyleyse tüm bu dizileri içeren sayılabilir bir liste yoktur.",
    ],
    lab: {
      knob: "Görünen satırlar",
      min: 2,
      max: 6,
      start: 4,
      try: "Bir satır ekle. Sarı kutulardaki bitlerin altında terslerini oku. Yeni sıra hangi satırla aynı olabilir?",
      run: (n) => {
        const bits = (i: number, j: number) => ((i * 5 + 3) >> (j % 4)) & 1;
        return {
          result: "Yeni başlangıç · " + dots(n, (i) => String(1 - bits(i, i))),
          why: "Vurgulanan her bit altta tersine döndü. Alttaki sıra görünen satırların her birinden ayrılıyor. Kanıt aynı işi bütün satırlar için tanımlıyor.",
          art:
            dots(n, (i) =>
              dots(n, (j) => {
                const x = 240 + (j - (n - 1) / 2) * 44,
                  y = 17 + i * 23;
                return (
                  (i === j ? box(x - 17, y - 14, 34, 21, gold) : "") +
                  label(x, y + 3, bits(i, j))
                );
              }),
            ) +
            line(86, 155, 394, 155, ink, 2) +
            dots(n, (j) =>
              label(
                240 + (j - (n - 1) / 2) * 44,
                184,
                1 - bits(j, j),
                teal,
                24,
              ),
            ),
        };
      },
    },
    explore: [
      [
        2,
        "İlk sarı kutuda 1, ikincide 0 var. Altlarına terslerini yazınca 01 oluşur. Bu sıra ilk satırdan daha ilk kutuda ayrılır.",
      ],
      [
        3,
        "Üçüncü satırın üçüncü kutusunda 1 var. Alta 0 ekle. Yeni 010 sırası artık üçüncü satırla da aynı olamaz.",
      ],
      [
        6,
        "Altta 010101 oluştu. Altıncı kutudaki 1, altıncı satırın 0’ından farklı. Listeyi ne kadar uzatsan da bu kuralı sürdürebilirsin.",
      ],
    ],
    terms: [
      ["Bit", "Yalnızca 0 veya 1 olabilen tek bir işaret.", "bit"],
      [
        "Dizi",
        "İşaretlerin belli bir sırayla yan yana gelmesi. 01 ile 10 farklı dizilerdir.",
        "sequence",
      ],
      [
        "Köşegen",
        "İlk satırdaki ilk kutudan başlayıp her satırda bir sağa geçerek seçtiğimiz kutular.",
        "main diagonal",
      ],
      [
        "Ters çevirmek",
        "Burada yalnız seçilen biti değiştirmek. 0 yerine 1, 1 yerine 0 yazıyoruz.",
        "flip a bit",
      ],
    ],
    uses: "Her sonlu programı uzunluk ve sözlük sırasıyla listeleyebilirsin. Sonsuz ikili dizilerin tümünü hesaplayan böyle bir program listesi yoktur.",
    sources: [
      mac("Cantor", "Cantor"),
      [
        "Stanford Encyclopedia of Philosophy · Kümeler",
        "https://plato.stanford.edu/entries/settheory-early/",
      ],
    ],
    link: 433,
  },
  {
    id: "tumevarim",
    title: "Bir adım bütün sayılara nasıl yeter?",
    year: 1889,
    when: "1889 · Peano aksiyomları",
    level: 2,
    history:
      "Peano 1889’da doğal sayıların kurallarını yazdı. Çok önceden kullanılan tümevarım düşüncesi sistemin parçalarından biriydi.",
    ask: "Bir sıra taşın ardından gelen her taş, kendinden önceki devrilince devriliyor. Başlamak için ne eksik?",
    idea: "Önce ilk taş düşmeli. Tümevarımda önce bir başlangıç durumunu kanıtlar, ardından herhangi bir k için doğruysa k + 1 için de doğru olduğunu gösterirsin. Şimdi tek sayıları toplayarak kare yap.",
    worked: [
      "1 = 1². Bir nokta bir kenarı bir birim olan kare kurar.",
      "İlk k tek sayının toplamının k² olduğunu varsay. Bir sonraki tek sayı 2k + 1 olur.",
      "Kareye k noktalı bir sıra, k noktalı bir sütun ve köşeye bir nokta ekle. k² + 2k + 1 = (k + 1)².",
      "Başlangıç ve geçiş kanıtlandığı için bu eşitlik her pozitif doğal sayı için geçerlidir.",
    ],
    lab: {
      knob: "Karenin eski kenarı",
      min: 1,
      max: 9,
      start: 3,
      try: "Kırmızı L biçimli sırayı say. Bir sonraki kareye geçmek için kaç nokta gerekiyor?",
      run: (n) => {
        const a = 165 / (n + 1);
        return {
          result: n + "² + " + (2 * n + 1) + " = " + (n + 1) + "²",
          why:
            "Sağda " +
            n +
            ", altta " +
            n +
            " yeni nokta var. Ortak köşe için bir tane daha koyduk.",
          art: dots(n + 1, (i) =>
            dots(n + 1, (j) =>
              circle(
                157 + (i + 0.5) * a,
                17 + (j + 0.5) * a,
                a * 0.38,
                i === n || j === n ? red : teal,
              ),
            ),
          ),
        };
      },
    },
    explore: [
      [
        1,
        "Bir yeşil noktanın sağına, altına ve sağ alt köşesine birer nokta ekle. 3 yeni noktayla 2 sıra ve her sırada 2 nokta oluşur.",
      ],
      [
        2,
        "Şimdi 4 yeşil nokta var. Sağa 2, alta 2 ve köşeye 1 nokta geliyor. 5 yeni nokta ile 3 × 3 = 9’a ulaştın.",
      ],
      [
        3,
        "9 noktadan 16’ya geçmek için 3 + 3 + 1 = 7 nokta ekledik. Eklenen sayılar 3, 5, 7 diye gider. İki eşit kola bir köşe eklenir.",
      ],
    ],
    terms: [
      [
        "n²",
        "Bir kenarında n nokta olan karenin toplam nokta sayısı. n × n diye hesaplanır.",
        "n squared",
      ],
      [
        "Tek sayı",
        "Noktaları ikişer eşleyince bir noktanın arttığı sayı.",
        "odd number",
      ],
      [
        "Tümevarım",
        "İlk durumun doğru olduğunu ve her doğru adımdan sonrakine geçilebildiğini gösteren kanıt yöntemi.",
        "mathematical induction",
      ],
    ],
    uses: "Bir döngüde başlangıç koşulu ile her adımda korunan özelliği göstermek benzer bir akıl yürütmedir. Döngünün duracağını da ayrıca göstermek gerekir.",
    sources: [
      mac("Peano", "Peano"),
      lean,
      [
        "MIT 6.042J · İspat ve ayrık matematik",
        "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
      ],
    ],
  },
  {
    id: "metrik",
    title: "Metrik uzay ve uzaklık",
    year: 1906,
    when: "1906 · Fréchet’in tezi",
    level: 3,
    ask: "Dümdüz uçan kuşla yalnız sokaklarda yürüyen biri aynı iki yer arasını kaç adımda geçer?",
    history:
      "Fréchet, noktaların sayı ya da çizim olması gerekmeyen soyut uzaylarda uzaklık kavramını inceledi. Böylece fonksiyonların birbirine yaklaşmasını da tartışmak mümkün oldu.",
    idea: "Metrik, iki öğeye bir uzaklık veren kuraldır. Uzaklık negatif olamaz. Yalnız aynı öğeler arasında sıfırdır. Gidişle dönüş aynıdır. Üçgen eşitsizliği, araya bir durak koymanın doğrudan uzaklıktan kısa bir toplam veremeyeceğini söyler.",
    worked: [
      "A’dan B’ye yatayda 4, dikeyde 3 birim ilerle. Sokaklarda uzaklık 4 + 3 = 7.",
      "Kuşun yolu dik üçgende en uzun kenar olur. Karesi 4² + 3² = 25. Uzunluğu 5.",
      "Sokak kuralını her çifte uygula. Her eksende doğrudan farkın büyüklüğü, ara durakla oluşan iki farkın büyüklükleri toplamını aşamaz.",
      "Yatay ve dikey için bulduğun iki eşitsizliği topla. Sokak uzaklığı için üçgen eşitsizliğini kanıtladın.",
    ],
    lab: {
      knob: "Yatay adım",
      min: 0,
      max: 8,
      start: 4,
      try: "Yatay adımı sıfırla. Hangi durumda iki yolun uzunluğu aynı?",
      run: (n) => ({
        result: "Sokak " + (n + 3) + " · Kuş " + fmt(Math.hypot(n, 3), 2),
        why: n
          ? "Kırmızı yol iki yöndeki adımları ayrı ayrı topluyor. Mavi doğru ikisini birden aşıyor."
          : "A ve B aynı dikey çizgide. Kuşun ve yayanın yolu üst üste geldi.",
        art:
          dots(9, (i) => line(72 + i * 42, 37, 72 + i * 42, 163, pale, 2)) +
          dots(4, (i) => line(72, 37 + i * 42, 408, 37 + i * 42, pale, 2)) +
          path("M72 163 h" + 42 * n + " v-126", red, 8) +
          line(72, 163, 72 + 42 * n, 37, blue, 4) +
          circle(72, 163, 6, ink) +
          circle(72 + 42 * n, 37, 6, ink) +
          label(48, 170, "A") +
          label(96 + 42 * n, 43, "B"),
      }),
    },
    explore: [
      [
        0,
        "B tam A’nın üstünde. Yatayda hiç yol yok. İki renk üst üste geldi çünkü hem yaya hem kuş yalnız 3 birim yukarı gidiyor.",
      ],
      [
        4,
        "Yaya 4 sağa, 3 yukarı yürüyüp 7 birim gider. Kuşun mavi yolu köşeyi keser. 4² + 3² = 25 olduğu için uzunluğu 5 birimdir.",
      ],
      [
        8,
        "Yatay yol 8’e çıktı. Yaya toplam 11 birim gider. Kuş için 8² + 3² = 73, yani doğrudan yol yaklaşık 8,54 birimdir.",
      ],
    ],
    terms: [
      [
        "Birim",
        "Izgarada yan yana iki çizginin arasındaki uzaklık.",
        "unit of length",
      ],
      [
        "Metrik",
        "İki yer arasındaki uzaklığı ölçmek için seçilen ve belirli kurallara uyan yöntem.",
        "metric",
      ],
      [
        "Sokak uzaklığı",
        "Yatay ve dikey adımların toplamıyla ölçülen en kısa yol.",
        "Manhattan distance",
      ],
      [
        "Öklid uzaklığı",
        "İki noktayı birleştiren düz çizginin uzunluğu. Burada kuşun aldığı yol.",
        "Euclidean distance",
      ],
    ],
    uses: "Bir arama programı en yakın örneği seçerken kullandığı uzaklık tanımına göre başka bir komşu bulabilir.",
    sources: [
      mac("Frechet", "Fréchet"),
      [
        "MathWorld · Metrik uzay",
        "https://mathworld.wolfram.com/MetricSpace.html",
      ],
    ],
  },
  {
    id: "dogrusal-programlama",
    title: "Doğrusal programlama ve en iyi seçim",
    year: 1947,
    when: "1947 · Simpleks yöntemi",
    level: 3,
    ask: "Altı saat ve sekiz tahta var. Bir saatte ya bir raf ya da bir kutu yapabilirsin. Nasıl en çok gelir elde edersin?",
    history:
      "George Dantzig 1947’de doğrusal kısıtlarla planlama için simpleks yöntemini geliştirdi. Yöntem, izin verilen bölgenin köşeleri arasında hareket eder.",
    idea: "x tane raf ve y tane kutu yap. Raf iki tahta, kutu bir tahta ister. Süre x + y ≤ 6, malzeme 2x + y ≤ 8. Sayılar negatif olamaz. Raf 3, kutu 2 lira getiriyorsa 3x + 2y toplamını büyütmek istiyoruz.",
    worked: [
      "İki sınırı da tam kullanmayı dene. 2x + y = 8 eşitliğinden x + y = 6 eşitliğini çıkar. x = 2 kalır.",
      "İki rafla dört kutu yapabilirsin. Gelir 3 × 2 + 2 × 4 = 14.",
      "Daha iyisi mümkün mü? İki eşitsizliği topla. 3x + 2y ≤ 14. Hiçbir plan bu sınırı aşamaz.",
      "Hem sınırı buldun hem o sınıra ulaşan bir plan gösterdin. Kesirli miktarlara izin verilse bile bu plan en iyidir.",
    ],
    lab: {
      knob: "Raf sayısı",
      min: 0,
      max: 4,
      start: 1,
      try: "Kutuları kalan süre ve tahtayla doldurduk. Yeşil çubuğu en uzun yapan raf sayısını bul.",
      run: (n) => {
        const y = Math.min(6 - n, 8 - 2 * n),
          g = 3 * n + 2 * y;
        return {
          result: n + " raf + " + y + " kutu → " + g + " lira",
          why:
            n === 2
              ? "İki kaynağın da tamamı kullanıldı ve 14 lira sınırına ulaştın."
              : "Artan süre " +
                (6 - y - n) +
                " saat. Kullanılmayan tahta sayısı " +
                (8 - y - 2 * n) +
                ".",
          art: ["Saat", "Tahta", "Gelir"]
            .map((name, i) => {
              const max = [6, 8, 14][i],
                used = [n + y, 2 * n + y, g][i],
                v = 30 + i * 65;
              return (
                label(92, v + 10, name, ink, 18, "end") +
                box(109, v - 10, 276, 26, pale) +
                box(109, v - 10, (276 * used) / max, 26, [blue, red, teal][i]) +
                label(434, v + 10, used + "/" + max, ink, 18)
              );
            })
            .join(""),
        };
      },
    },
    explore: [
      [
        0,
        "Yalnız kutu yapınca 6 saat doluyor. 8 tahtadan 6’sını kullandın. Kalan 2 tahtayla devam edecek zaman yok. Gelir 12 lira.",
      ],
      [
        2,
        "2 kutu yerine 2 raf yapınca aynı sürede 2 tahta daha kullandın. Saat ve tahta çubukları doldu. Gelir 14 liraya çıktı.",
      ],
      [
        3,
        "3 raf için 6 tahta gerekiyor. Kalan 2 tahtayla yalnız 2 kutu yapılır. Bir saat boşta kaldı, gelir 13 liraya düştü.",
      ],
    ],
    terms: [
      [
        "Kısıt",
        "Aşamayacağın sınır. Burada en çok 6 saat ve 8 tahta kullanabilirsin.",
        "constraint",
      ],
      [
        "≤",
        "Soldaki miktar sağdakinden küçük ya da ona eşit olabilir.",
        "less than or equal to",
      ],
      [
        "Gelir",
        "Burada her raftan gelen 3 lira ile her kutudan gelen 2 liranın toplamı.",
        "revenue",
      ],
      [
        "En iyi plan",
        "Sınırların içinde kalıp en çok gelir getiren raf ve kutu seçimi.",
        "optimal plan",
      ],
    ],
    uses: "Bir veri merkezindeki işleri bilgisayarlara dağıtırken zaman ve enerji sınırları kullanılabilir. Bölünemeyen işler için ayrıca tam sayı koşulları gerekebilir.",
    sources: [
      mac("Dantzig_George", "Dantzig"),
      [
        "Stanford · Boyd ve Vandenberghe, Convex Optimization",
        "https://web.stanford.edu/~boyd/cvxbook/",
      ],
    ],
  },
  {
    id: "entropi",
    title: "Shannon entropisi ve bilgi miktarı",
    year: 1948,
    when: "1948 · Bilgi kuramı",
    level: 3,
    history:
      "Claude Shannon bir haber kaynağının belirsizliğini ölçerek iletim ve sıkıştırmanın matematiksel sınırlarını inceledi. İki tabanında logaritma ile bilgi birimi bit olur.",
    ask: "Her gün aynı işareti gönderen biriyle her gün rastgele iki işaretten birini seçen biri aynı miktarda haber verir mi?",
    idea: "Bir sonucun olasılığı p ise o sonucu öğrenmenin sürprizini −log₂ p ile ölçeriz. Entropi, sürprizlerin olasılıklarıyla ağırlıklı ortalamasıdır. İki sonuç için H = −p log₂ p − (1−p) log₂(1−p). Hiç gelmeyen sonuç ortalamaya sıfır katar.",
    worked: [
      "İlk işaret 1/4 olasılıkla çıkıyor. 2⁻² = 1/4 olduğundan sürprizi 2 bittir.",
      "Öteki işaret 3/4 olasılıkla gelir. Sürprizi yaklaşık 0,415 bittir.",
      "Ortalama 0,25 × 2 + 0,75 × 0,415 ≈ 0,811 bit olur. Bu değer uzun bir dizide işaret başına beklenen bilgiyi anlatır.",
    ],
    lab: {
      knob: "İlk işaretin yüzdesi",
      min: 0,
      max: 100,
      start: 25,
      try: "Yüzde 100’den başla. Önce yüzde 75’e, ardından yüzde 50’ye in. Noktanın yüksekliği bilgi miktarını gösterir.",
      run: (n) => {
        const f = (p: number) => (p === 0 ? 0 : -p * Math.log2(p)),
          h = (i: number) => f(i / 100) + f(1 - i / 100);
        return {
          result: "H = " + fmt(h(n)) + " bit",
          why:
            n === 50
              ? "İki sonuç da aynı olasılıkla geliyor. Belirsizlik en yüksek."
              : h(n) === 0
                ? "Gelecek işareti önceden biliyorsun. Yeni bilgi yok."
                : "Az görülen işaret daha şaşırtıcıdır. Ama ortalamada daha az yer tutar.",
          art:
            line(40, 155, 440, 155) +
            line(40, 155, 40, 22) +
            path(
              "M" +
                dots(101, (i) => 40 + 4 * i + " " + (155 - h(i) * 125) + " "),
              teal,
              4,
            ) +
            line(40 + 4 * n, 155, 40 + 4 * n, 155 - h(n) * 125, red, 2) +
            circle(40 + 4 * n, 155 - h(n) * 125, 7, red) +
            label(20, 36, "1") +
            [0, 50, 100]
              .map((i) => label(40 + 4 * i, 182, "%" + i, ink, 16))
              .join(""),
        };
      },
    },
    explore: [
      [
        100,
        "İlk işaret her seferinde geliyor. Ne geleceğini zaten bildiğin için sağ uçtaki kırmızı nokta yerde. Yeni bilgi 0 bit.",
      ],
      [
        75,
        "İlk işaretin şansı dörtte üç. Öteki işaret de gelebilir. Belirsizlik arttığı için nokta yaklaşık 0,811 bite yükseldi.",
      ],
      [
        50,
        "İki işaretin şansı eşit olunca birini ötekinden daha iyi tahmin edemezsin. Eğrinin en yüksek yerinde ortalama bilgi 1 bit.",
      ],
    ],
    terms: [
      [
        "Olasılık",
        "Bir sonucun gerçekleşme şansı. %50, iki eşit şanstan biri demektir.",
        "probability",
      ],
      [
        "Bit",
        "İki eşit olasılıktan hangisinin gerçekleştiğini öğrenince aldığın bilgi miktarı.",
        "bit",
      ],
      [
        "Entropi",
        "Sonucu öğrenince almayı beklediğin ortalama bilgi. Çizimde kırmızı noktanın yüksekliği.",
        "entropy",
      ],
      [
        "log₂",
        "2’nin hangi kuvvetinin verilen sayıyı ürettiğini söyler. Örneğin 2³ = 8 olduğu için log₂ 8 = 3.",
        "base-2 logarithm",
      ],
    ],
    uses: "Bağımsız, aynı dağılımlı işaretlerde kayıpsız kodlamanın ortalama uzunluğu entropinin altına inemez. Uzun blokları birlikte kodlamak bu sınıra yaklaşmayı sağlar.",
    sources: [
      entropy,
      [
        "Stanford · EE376A, Bilgi kuramı",
        "https://web.stanford.edu/class/ee376a/",
      ],
    ],
  },
  {
    id: "yapay-geometri",
    title: "Geometride yardımcı çizgi ve yapay zekâ",
    year: 2024,
    when: "2024 · AlphaGeometry",
    level: 4,
    history:
      "AlphaGeometry, insan eliyle yazılmış olimpiyat çözümleri yerine üretilmiş geometri örnekleriyle eğitildi. 2024’te yayımlanan çalışmada seçilen 30 olimpiyat geometri sorusundan 25’ini çözdü.",
    ask: "Bir üçgenin iç açılarını toplamak için verilmemiş bir doğru çizmek neden işe yarar?",
    idea: "Bir sistem, mevcut bilgilerden kurallarla yeni sonuçlar çıkarır. Yol tıkanınca eğitilmiş bir model yeni bir nokta ya da çizgi önerebilir. Önerinin işe yarayıp yaramadığı kurallarla denetlenir. Şimdi bu yöntemin basit bir örneğini kendin yap.",
    worked: [
      "Düzlemde ABC üçgeninin tepe noktası C olsun. C’den taban AB’ye paralel bir doğru çiz.",
      "AC iki paraleli keser. A’daki iç açı, C’de solda oluşan iç ters açıya eşittir.",
      "BC için aynı kuralı uygula. B açısı da C’de sağda oluşan açıya eşittir.",
      "C’de yan yana gelen üç açı bir doğru açı kurar. Toplamları 180° olur. Bu adım düzlemin paralellik özelliğini kullanır.",
    ],
    lab: {
      knob: "Tepe noktasının yatay yeri",
      min: 1,
      max: 9,
      start: 4,
      try: "Tepeyi oynat. Kırmızı doğru ile taban hep paralel. Üstteki üç açının toplamı değişir mi?",
      run: (n) => {
        const x = 60 + 36 * n,
          a = (Math.atan2(118, x - 60) * 180) / Math.PI,
          b = (Math.atan2(118, 420 - x) * 180) / Math.PI;
        return {
          result:
            fmt(a, 1) +
            "° + " +
            fmt(180 - a - b, 1) +
            "° + " +
            fmt(b, 1) +
            "° ≈ 180°",
          why: "Açıların ölçüleri yuvarlandı. Her üçgeni kapsayan açıklama, paralel doğruların açı ilişkisine dayanıyor.",
          art:
            path("M60 158 L" + x + " 40 L420 158Z", teal, 4, "#b9dfcc") +
            line(18, 40, 462, 40, red, 4) +
            circle(x, 40, 6, ink) +
            label(x, 25, "C") +
            label(60, 186, "A") +
            label(420, 186, "B"),
        };
      },
    },
    explore: [
      [
        1,
        "C solda, A’ya yakın. A’daki açı yaklaşık 73°, B’deki 20°. Üstteki çizgi tabana paralel olduğu için bu açıları C’ye taşıyabilirsin.",
      ],
      [
        5,
        "C ortada. İki yan kenar aynı uzunlukta olduğu için A ve B’deki açılar eşit, yaklaşık 33,2° oldu. Aralarında C açısı var.",
      ],
      [
        9,
        "C sağa geçince 20° ile 73° yer değiştirdi. C’de yan yana görülen üç açı yine üstteki düz çizgiyi doldurur. Toplam tam 180°.",
      ],
    ],
    terms: [
      [
        "Açı",
        "Aynı noktadan çıkan iki çizgi arasındaki açıklık. Tam bir dönüş 360° eder.",
        "angle",
      ],
      [
        "Paralel",
        "Düzlemde ne kadar uzatırsan uzat birbirine kavuşmayan iki farklı doğru.",
        "parallel lines",
      ],
      [
        "Yardımcı çizgi",
        "Sorudaki ilişkileri görmeyi kolaylaştırmak için eklediğimiz çizgi. Burada C’den geçen yatay doğru.",
        "auxiliary line",
      ],
      [
        "Doğru açı",
        "Yarım dönüş kadar açıklık. Düz bir çizgi boyunca ölçülür ve 180° eder.",
        "straight angle",
      ],
    ],
    uses: "Bu deney bir yapay zekâ çalıştırmaz. Öneri üretmeyle ispat denetimini neden ayrı işler olarak ele aldığımızı gösterir.",
    sources: [
      [
        "Nature · AlphaGeometry araştırması",
        "https://www.nature.com/articles/s41586-023-06747-5",
      ],
      [
        "Google DeepMind · Sistem ve değerlendirme",
        "https://deepmind.google/blog/alphageometry-an-olympiad-level-ai-system-for-geometry/",
      ],
    ],
  },
  {
    id: "first-proof",
    title: "Yapay zekânın ispatı nasıl sınanır?",
    year: 2026,
    when: "2026 · First Proof",
    level: 4,
    history:
      "First Proof ekibi Şubat 2026’da insan matematikçilerin çözdüğü, o sırada çözümleri yayımlanmamış on araştırma sorusunu bir sınama olarak sundu. Sonraki turlarda uzmanlar üretilen çözümleri değerlendirdi.",
    ask: "Bir program kırk kez doğru sonuç buldu. Kırk birinci sonuç için ona güvenebilir misin?",
    idea: "“Her n için” sözünü çürütmeye tek karşı örnek yeter. Bunu araştırma sorularından ayrı, küçük bir örnekle dene. Bir model, n sıfır veya pozitif bir tam sayı olduğunda n² + n + 41 ifadesinin her zaman asal olduğunu iddia etsin.",
    worked: [
      "n = 0 için 41 ve n = 1 için 43 asaldır. Bu başarı iddianın tamamını kanıtlamaz.",
      "41’in katına ulaşmayı dene. n² + n = n × (n + 1). n = 40 seçersen ikinci çarpan 41 olur.",
      "40 × 41 + 41 = 41 × 41 = 1681. Sayı 1 ve kendisi dışında 41’e de bölünür. İddia çürüdü.",
      "İddianın hangi adımda başarısız olduğunu yaz. Hesabı başkasının yeniden yapabileceği biçimde göster. Sonuç ile gerekçeyi ayrı ayrı denetle.",
    ],
    lab: {
      knob: "Denenen n",
      min: 0,
      max: 41,
      start: 0,
      try: "n değerini 39’dan 40’a ilerlet. İşaretler 0’dan seçtiğin sayıya kadarki sonuçları gösteriyor.",
      run: (n) => {
        const value = (k: number) => k * k + k + 41,
          k = value(n);
        const factor = (v: number) => {
          for (let d = 2; d * d <= v; d++) if (v % d === 0) return d;
          return 0;
        };
        const d = factor(k);
        return {
          result: n + "² + " + n + " + 41 = " + k,
          why: d
            ? k +
              " = " +
              d +
              " × " +
              k / d +
              ". Bu tek örnek bütün sayılar için söylenen iddiayı çürütür."
            : "Sonuç asal. Kareköküne kadar 1 dışında bir pozitif tam sayı bölen bulamadık. Sonraki değer için aynı sonuca henüz varamayız.",
          art:
            dots(42, (i) => {
              const x = 45 + (i % 14) * 30,
                y = 36 + Math.floor(i / 14) * 46;
              return (
                circle(
                  x,
                  y,
                  12,
                  i > n ? pale : factor(value(i)) ? red : teal,
                  i === n ? ink : "none",
                  3,
                ) +
                (i <= n && factor(value(i))
                  ? label(x, y + 6, "×", cream, 18)
                  : "")
              );
            }) + label(240, 179, "Dolu nokta · Asal      × · Bileşik", ink, 17),
        };
      },
    },
    explore: [
      [
        0,
        "İlk nokta yeşil. n yerine 0 yazınca ilk iki terim sıfır olur. Geriye yalnız 1’e ve kendisine tam bölünen 41 kalır.",
      ],
      [
        39,
        "0’dan 39’a kadar 40 yeşil nokta var. Sonuncusu 1601’in de asal olduğunu gösterir. Henüz sağdaki iki yeri denemedik.",
      ],
      [
        40,
        "İlk çarpı belirdi. 40 × 41’e bir 41 daha ekleyince 41 × 41 = 1681 olur. Bu tek örnek, sonucun hep asal olacağı iddiasını çürütür.",
      ],
    ],
    terms: [
      [
        "n",
        "Formülde denemek için seçtiğin tam sayı. Saymaya burada 0’dan başlıyoruz.",
        "input integer",
      ],
      [
        "Asal sayı",
        "1’den büyük olup yalnız 1’e ve kendisine tam bölünen pozitif tam sayı.",
        "prime number",
      ],
      [
        "Bileşik sayı",
        "1 ve kendisi dışında da pozitif böleni olan, 1’den büyük tam sayı.",
        "composite number",
      ],
      [
        "Karşı örnek",
        "Her durumda doğru olduğu söylenen bir kuralın işlemediği tek bir durum.",
        "counterexample",
      ],
    ],
    uses: "First Proof’ta uzmanların zaten bir çözümü vardı. Bu deneydeki başarı, Riemann hipotezi veya P ile NP gibi açık bir problemin çözüldüğünü göstermez.",
    events: [
      ["5 Şubat 2026", "İlk on soru araştırma ön baskısında duyuruldu."],
      ["13 Şubat 2026", "İlk turdaki soruların çözümleri yayımlandı."],
      ["10 Haziran 2026", "İkinci turun sonuçları açıklandı."],
      [
        "14 Ekim 2026",
        "Üçüncü turda en başarılı sistem on sorudan dokuzunu çözdü. Otuz uzman çözümlerin doğruluğunu, anlatımını ve kaynak kullanımını ayrı ayrı inceledi.",
      ],
      [
        "1 Aralık 2026",
        "Dördüncü tur duyuruldu. Ekip, çözümü henüz yayımlanmamış on yeni soruyla sistemleri Ocak 2027’de sınamayı planlıyor.",
      ],
    ],
    sources: [
      ["First Proof · Duyurular", "https://1stproof.org/"],
      ["First Proof · İlk çalışma", "https://arxiv.org/abs/2602.05192"],
      [
        "First Proof · Üçüncü turun yöntemi",
        "https://1stproof.org/third-batch.html",
      ],
      [
        "First Proof · Ekim sonuçları",
        "https://1stproof.org/third-batch-press-release.html",
      ],
      [
        "First Proof · Dördüncü tur takvimi",
        "https://1stproof.org/fourth-batch.html",
      ],
    ],
  },
];
