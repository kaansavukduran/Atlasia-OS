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
                " sayısı asal. Her kutu bir böleni, altındaki nokta bölümden kalanı gösteriyor.",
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
    quiz: [
      "2, 3, 5 ve 7 ile hangi sayı bölününce hep 1 kalır?",
      "211",
      "210",
      "212",
      "2 × 3 × 5 × 7 = 210 her birine tam bölünür. Bir eklemek kalanları 1 yapar.",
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
    quiz: [
      "Bir ayrıtın ortasına tek köşe koydun. χ nasıl değişir?",
      "Değişmez",
      "1 artar",
      "1 azalır",
      "Köşe ve ayrıt sayısı birlikte artar. Formülde biri artı, diğeri eksi işaretlidir.",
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
    quiz: [
      "Merkezdeki açı 9° ve kentler arası 1.000 km ise çevre tahmini nedir?",
      "40.000 km",
      "9.000 km",
      "360.000 km",
      "360 ÷ 9 = 40. Tam çemberde bin kilometrelik kırk yay var.",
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
      try: "Bir satır ekle. Turuncu bitlerin altında terslerini oku. Yeni sıra hangi satırla aynı olabilir?",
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
    quiz: [
      "Yeni dizi 7. satırdan nerede kesinlikle ayrılır?",
      "7. bitte",
      "Her bitte",
      "Yalnızca son bitte",
      "7. satırın 7. bitini ters çevirdik. Başka yerlerde de ayrılabilirler.",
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
      try: "Turuncu L biçimli sırayı say. Bir sonraki kareye geçmek için kaç nokta gerekiyor?",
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
    quiz: [
      "5 × 5 kareyi 6 × 6 yapmak için kaç nokta eklenir?",
      "11",
      "10",
      "12",
      "5 + 5 + 1 = 11. Köşeyi tam bir kez saymalısın.",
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
          ? "Turuncu yol iki yöndeki adımları ayrı ayrı topluyor. Mavi doğru ikisini birden aşıyor."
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
    quiz: [
      "Yatayda 6, dikeyde 8 adım var. Sokak uzaklığı kaç?",
      "14",
      "10",
      "48",
      "Sokaklarda 6 + 8 adım gerekir. Doğrudan uçuşun uzunluğu 10 birim olur.",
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
    quiz: [
      "İki kısıtı toplayınca 3x + 2y için hangi üst sınır çıkar?",
      "14",
      "8",
      "6",
      "Sağ tarafları da toplarsın. 6 + 8 = 14. Üstelik iki rafla dört kutu buna ulaşır.",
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
      try: "Önce yüzde 50, sonra yüzde 100 yap. Bir sonucun kesin olması bilgiyi nasıl etkiliyor?",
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
    quiz: [
      "Adil bir paranın bir atışındaki entropi kaç bittir?",
      "1",
      "0",
      "2",
      "İki sonuç için de −log₂(1/2) = 1 bit. Ağırlıklı ortalama da 1 bittir.",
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
      try: "Tepeyi oynat. Turuncu doğru ile taban hep paralel. Üstteki üç açının toplamı değişir mi?",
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
    quiz: [
      "Çizilen doğrunun işe yaradığını hangi adım güvenceye alır?",
      "Açı eşitliklerini kurallardan çıkarmak",
      "Modelin öneriyi sık tekrarlaması",
      "Bir üçgenin resmini ölçmek",
      "Paralellerdeki açı eşitlikleri her uygun üçgende geçerlidir. Bir çizim ölçüm hatası içerebilir.",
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
    quiz: [
      "Her doğal sayı için öne sürülen bir iddiayı ne çürütür?",
      "İddiaya uymayan tek bir doğal sayı",
      "Kanıtın henüz bulunmaması",
      "Programın zaman aşımına uğraması",
      "Karşı örnek iddianın yanlışlığını gösterir. Çözüm bulamamak iddianın doğruluğunu belirlemez.",
    ],
    uses: "First Proof’ta uzmanların zaten bir çözümü vardı. Bu deneydeki başarı, Riemann hipotezi veya P ile NP gibi açık bir problemin çözüldüğünü göstermez.",
    events: [
      ["5 Şubat 2026", "İlk on soru araştırma ön baskısında duyuruldu."],
      [
        "14 Ekim 2026",
        "Üçüncü turun sonuçları açıklandı. En yüksek sonuç bu on sorunun dokuzunda başarılıydı. Bu oran yalnızca o soru kümesine aittir.",
      ],
    ],
    sources: [
      ["First Proof · İlk çalışma", "https://arxiv.org/abs/2602.05192"],
      [
        "First Proof · Üçüncü turun yöntemi",
        "https://1stproof.org/third-batch.html",
      ],
      [
        "First Proof · Ekim sonuçları",
        "https://1stproof.org/third-batch-press-release.html",
      ],
    ],
  },
];
