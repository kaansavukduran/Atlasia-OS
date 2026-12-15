import type { Topic, Source } from "./model";
import {
  circle,
  line,
  box,
  label,
  path,
  dots,
  fmt,
  ink,
  teal,
  red,
  blue,
  muted,
  pale,
  cream,
} from "./draw";

const bio = (name: string): Source => [
  "MacTutor · " + name,
  "https://mathshistory.st-andrews.ac.uk/Biographies/" + name + "/",
];
const mit = (code: string, title: string): Source => [
  "MIT · " + title,
  "https://ocw.mit.edu/courses/" + code + "/",
];
const sobolevNotes: Source = [
  "UC Davis · Zayıf türevler ve Sobolev uzayları (PDF)",
  "https://www.math.ucdavis.edu/~hunter/pdes/ch3.pdf",
];

export const higher: Topic[] = [
  {
    id: "yuksek-borel",
    title: "Borel kümeleri ve sayılabilir birleşim",
    level: 4,
    year: 1898,
    when: "1898",
    history:
      "Émile Borel, fonksiyonlar kuramı üzerine 1898’de yayımladığı derslerinde nokta kümelerine uzunluk atama sorununu ele aldı. Bugün adını taşıyan kümeler ölçü kuramının temelindedir.",
    ask: "Kapısı her gün biraz daha geniş açılan bir geçit düşün. Günlerin hiçbirinde tam 1 metreye ulaşmıyorsa 1 metrelik bir yük geçebilir mi?",
    idea: "Açık aralık uçlarını dışarıda bırakır. Birleşim, kümelerden en az birine giren noktaları toplar. Bir listeye sığan sonlu veya sonsuz aileye sayılabilir deriz. Borel kümeleri, sayı doğrusundaki açık aralıkları içeren ve tümleyen alma ile sayılabilir birleşim altında kapalı en küçük ailedir.",
    worked: [
      "Tümleyen, bir kümenin dışında kalan bütün noktalardır. Kapalı olmak burada izin verilen işlemleri yapınca ailede kalmak demektir.",
      "n’inci gün 0’dan büyük, n/(n+1) metreden küçük genişlikler geçsin. İlk sınırlar 1/2, 2/3 ve 3/4.",
      "1’den küçük her pozitif genişlik bir gün geçer. Çünkü sınıra kalan 1/(n+1) payını istediğimiz kadar küçültebiliriz.",
      "1 hiçbir gün geçmez. Bütün günlerin birleşimi, uçları hariç 0 ile 1 arasıdır. Bu açık aralığı (0, 1) diye yazarız.",
    ],
    lab: {
      knob: "Gün sayısı",
      min: 1,
      max: 16,
      start: 3,
      try: "Son günü artır. Sınırdaki boş halkaya dikkat et.",
      run: (n) => {
        const x = 40 + (400 * n) / (n + 1);
        return {
          result: "Açık kalan fark 1/" + (n + 1),
          why:
            "Bugüne dek geçebilen genişlikler mavi çizgide. Sağ uç yaklaşık " +
            fmt(n / (n + 1)) +
            " metre ve bu değer de dışarıda.",
          art:
            line(40, 98, 440, 98, muted, 2) +
            line(40, 98, x, 98, blue, 7) +
            circle(40, 98, 7, cream, blue, 3) +
            circle(x, 98, 7, cream, blue, 3) +
            line(440, 72, 440, 124, red) +
            label(40, 152, 0) +
            label(440, 152, 1, red) +
            label(240, 48, "Sınır " + n + "/" + (n + 1), blue),
        };
      },
    },
    explore: [
      [
        1,
        "Mavi çizgi yarım metrede bitiyor. Boş halka sınırı dışarıda bırakır. Örneğin 0,4 metre geçer ama 0,5 metre geçemez.",
      ],
      [
        2,
        "Bugünün sınırı 2/3 metre. Dünkü 1/2 artık mavi çizginin içinde. Bir kez geçebilmesi birleşime girmesi için yeterli.",
      ],
      [
        9,
        "Sağ halka 9/10’a geldi. Kırmızı 1’e kadar hâlâ 1/10 var. Gün sayısını ne kadar artırırsan artır, kalan 1/(n+1) hep pozitif.",
      ],
    ],
    terms: [
      [
        "(0, 1)",
        "0’dan büyük ve 1’den küçük sayılar. Uçlar dışarıda kalır.",
        "open unit interval",
      ],
      [
        "Birleşim",
        "Burada günlerin en az birinde geçebilen bütün genişliklerin kümesi.",
        "union",
      ],
      [
        "Tümleyen",
        "Ele aldığımız kümenin dışında kalan bütün sayılar.",
        "complement",
      ],
      [
        "Sayılabilir",
        "Günler gibi sıraya konup tek tek numaralandırılabilir.",
        "countable",
      ],
    ],
    uses: "Bir sensörün en az bir ölçümde eşik aşması, ayrı ayrı eşik aşma olaylarının birleşimidir. Bu yapı olaylara olasılık atamayı sağlar.",
    sources: [
      bio("Borel"),
      mit("18-125-measure-and-integration-fall-2003", "Ölçü ve integral"),
    ],
  },
  {
    id: "yuksek-hilbert",
    title: "Hilbert uzayında dik izdüşüm",
    level: 4,
    year: 1907,
    when: "1907",
    history:
      "Frigyes Riesz ve Ernst Fischer, 1907’de kareleri integrallenebilen fonksiyonlarla sayı dizilerini ilişkilendiren sonuçlar yayımladı. Böylece geometrinin diklik fikri sinyallere de taşınabildi.",
    ask: "Bir mikrofon art arda 2 ve 6 değerlerini ölçtü. İki örneği tek bir sayıyla temsil etmek istersen hangi sayı en az kare hatayı verir?",
    idea: "Ölçüm çiftini bir ok gibi düşün. İki okun karşılıklı bileşenlerini çarpıp toplayınca iç çarpım bulunur. Sonuç sıfırsa oklar diktir. İç çarpımla uzaklık ölçebildiğimiz tam bir vektör uzayına Hilbert uzayı deriz. Tamlık, terimleri sonunda birbirine istenen kadar yaklaşan her dizinin içeride bir limiti olmasıdır.",
    worked: [
      "Sabit sinyallerin biçimi (c, c). En yakın sabit sinyale dik izdüşüm diyoruz.",
      "Hata oku (2 − c, 6 − c). Sabitlerin yönü (1, 1) ile iç çarpımı 8 − 2c.",
      "Diklik için 8 − 2c = 0. Demek ki c = 4.",
      "Toplam kare hatayı açarsan (2 − c)² + (6 − c)² = 8 + 2(c − 4)² bulursun. Son kare sıfırken hata en küçüktür.",
    ],
    lab: {
      knob: "Sabit tahmin c",
      min: 0,
      max: 8,
      start: 2,
      try: "Kırmızı hata çizgisini maviye dik getir. Hata kaç oldu?",
      run: (n) => {
        const a = 36 + 19 * n,
          b = 176 - 19 * n,
          heading = Math.atan2(62 - b, 74 - a);
        return {
          result: "Kare hata toplamı " + (8 + 2 * (n - 4) ** 2),
          why:
            n === 4
              ? "İç çarpım sıfır. Kırmızı çizgi en kısa hâlinde."
              : "İç çarpım " +
                (8 - 2 * n) +
                ". Tahmini birer adım değiştirip sıfıra yaklaştır.",
          art:
            line(36, 16, 36, 176, muted, 2) +
            line(36, 176, 196, 176, muted, 2) +
            line(36, 176, 188, 24, blue, 4) +
            line(74, 62, a, b, red, 4) +
            [-0.5, 0.5]
              .map((d) =>
                line(
                  74 - 6 * Math.cos(heading),
                  62 - 6 * Math.sin(heading),
                  74 - 16 * Math.cos(heading + d),
                  62 - 16 * Math.sin(heading + d),
                  red,
                  3,
                ),
              )
              .join("") +
            circle(74, 62, 6, ink) +
            circle(a, b, 6, blue) +
            label(340, 62, "Veri (2, 6)") +
            label(340, 103, "Tahmin (" + n + ", " + n + ")", blue) +
            label(340, 144, "Hata oku", red),
        };
      },
    },
    explore: [
      [
        2,
        "İki ölçüm için de 2’yi seç. İlk tahmin tam isabet, ikincisi 4 eksik. Kırmızı ok yukarı bakıyor. Hataların kareleri 0 ve 16.",
      ],
      [
        4,
        "İki ölçümün ortası 4. Şimdi biri 2 fazla, diğeri 2 eksik. Karelerin toplamı 4 + 4 = 8’e indi. Kırmızı ok mavi çizgiye dik.",
      ],
      [
        6,
        "Bu kez ikinci ölçümü tutturdun, ilkinde 4 fazla söyledin. Kırmızı ok yeniden uzadı. 4’ün iki yanında eşit uzaklık aynı hatayı verdi.",
      ],
    ],
    terms: [
      [
        "c",
        "Her iki ölçüm için de kullandığımız tek tahmin.",
        "constant estimate",
      ],
      [
        "Kare hata",
        "Tahminle ölçüm arasındaki farkı kendisiyle çarpınca çıkan sayı.",
        "squared error",
      ],
      [
        "İç çarpım",
        "İki okun yatay kısımlarını çarp, düşey kısımlarını çarp ve iki sonucu topla.",
        "inner product",
      ],
      [
        "Dik izdüşüm",
        "Burada siyah veri noktasına mavi doğru üzerinde en yakın olan nokta.",
        "orthogonal projection",
      ],
    ],
    uses: "Gürültülü kaydı daha basit bir sinyalle temsil etmek için uygun bir kapalı doğrusal alt uzaya izdüşüm alınır. En küçük kareler yöntemi bu fikri kullanır.",
    sources: [
      bio("Riesz"),
      mit(
        "18-102-introduction-to-functional-analysis-spring-2021",
        "Fonksiyonel analiz",
      ),
    ],
  },
  {
    id: "yuksek-dagilim",
    title: "Dağılımlar ve zayıf türev",
    level: 4,
    year: 1950,
    when: "1950–1951",
    history:
      "Laurent Schwartz, Dağılımlar Kuramı adlı iki ciltlik çalışmasını yayımladı. Daha önceki genelleştirilmiş türev fikirlerini ortak bir kuramda geliştirdi.",
    ask: "Bir anahtarı açınca sinyal 0’dan 1’e sıçrıyor. Öncesinde ve sonrasında eğim sıfır. Türev bu sıçramayı nasıl kaydeder?",
    idea: "Test fonksiyonu φ, her mertebeden türevi olan ve belli bir aralığın dışında sıfır kalan bir ölçüm penceresidir. Dağılım, bu pencerelere doğrusal ve sürekli biçimde sayı atar. Türev almayı pencereye aktarır, sonucun işaretini değiştiririz.",
    worked: [
      "H sinyali 0’ın solunda 0, sağında 1 olsun. H’nin dağılımsal türevinin φ üzerindeki değeri, H ile φ’nin türevinin çarpımının integralinin eksisidir.",
      "Sol taraf katkı vermez. Sağda φ’nin türevini 0’dan pencerenin bittiği yere kadar topla. Sonuç 0 − φ(0).",
      "İşareti çevirince φ(0) kalır. Sadece 0’daki değeri okuyan bu dağılıma Dirac deltası denir.",
      "Dağılımsal türevi yerel olarak integrallenebilir bir fonksiyon temsil ederse o fonksiyona zayıf türev denir. Bu sıçramada böyle bir fonksiyon yoktur.",
    ],
    lab: {
      knob: "Sıkıştırma katsayısı",
      min: 1,
      max: 9,
      start: 3,
      try: "Birim alanlı bir darbeyi daralt. Yükseklik nasıl değişiyor?",
      run: (n) => {
        const w = 190 / n,
          h = n * 16;
        return {
          result: "Alan = " + n + " × 1/" + n + " = 1",
          why: "Darbe daralırken alan korunur. Test penceresiyle çarpılıp toplanan değer, pencerenin 0’daki değerine yaklaşır. Çizim sonlu bir yaklaşım.",
          art:
            line(18, 171, 252, 171, ink, 2) +
            box(135 - w / 2, 171 - h, w, h, teal, 0) +
            line(135, 171, 135, 176, ink, 2) +
            label(135, 193, 0, ink, 17) +
            label(362, 86, "Yükseklik " + n, teal) +
            label(362, 128, "Genişlik 1/" + n),
        };
      },
    },
    explore: [
      [
        1,
        "Yeşil dikdörtgen 0’ın iki yanına eşit yayılıyor. Genişliği 1, yüksekliği 1. İkisini çarpınca alanı 1 buluyoruz.",
      ],
      [
        2,
        "Genişliği yarıya indirince yüksekliği ikiye katladık. Darbe daha kısa sürüyor ama toplam etki yine 2 × 1/2 = 1.",
      ],
      [
        8,
        "Genişlik 1/8. Darbe yalnızca 0’a yakın yerleri yokluyor. Alanı 1 tutup daralttıkça sonuç pencerenin 0’daki değerine yaklaşır.",
      ],
    ],
    terms: [
      [
        "Darbe",
        "Kısa süre etkili bir sinyal. Şekilde yeşil dikdörtgen.",
        "pulse",
      ],
      [
        "φ",
        "Fi diye okunur. Her noktaya ne kadar ağırlık vereceğimizi belirleyen ölçüm penceresi.",
        "test function",
      ],
      [
        "φ(0)",
        "Pencerenin tam 0 noktasına verdiği ağırlık.",
        "value of phi at zero",
      ],
      [
        "Dirac deltası",
        "Her ölçüm penceresinin yalnızca 0’daki değerini okuyan ideal birim darbe.",
        "Dirac delta",
      ],
    ],
    uses: "Bir ses sistemine çok kısa bir darbe vererek tepkisini ölçebilirsin. İdeal birim darbenin matematiksel modeli Dirac deltasıdır.",
    sources: [bio("Schwartz"), sobolevNotes],
  },
  {
    id: "yuksek-sobolev",
    title: "Sobolev uzayı ve eğim enerjisi",
    level: 4,
    year: 1950,
    when: "1950",
    history:
      "Sergey Sobolev, fonksiyonel analizin matematiksel fiziğe uygulamalarını 1950’de bir kitapta topladı. Zayıf türevlerle çalışmak, köşeleri olan şekilleri de enerji hesabına katmayı sağladı.",
    ask: "İki ucu yere bağlı bir ipi ortasından yukarı çek. Tepesi sivri diye ipin gerilmesini anlatan hesabı bırakmak gerekir mi?",
    idea: "İpin yüksekliğine u, yatay konuma x diyelim. Zayıf türev, düzgün ölçüm pencereleriyle sınanan eğimdir. H¹ denen Sobolev uzayında hem u’nun hem zayıf türevinin karelerinin integralleri sonludur. Burada enerjiyi bulmak için eğimin karesini x boyunca toplarız. Bu, küçük eğimlerdeki gerilimi incelemek için basitleştirilmiş bir modeldir.",
    worked: [
      "İpin uçları (0, 0) ve (2, 0), tepesi (1, 3). Her parça düz.",
      "İlk yarının eğimi 3, ikinci yarınınki −3. Tepede klasik türev yok.",
      "İki parçada türevi ayrı ayrı φ test penceresine aktaralım. Tepe noktasında soldan 3 × φ(1), sağdan −3 × φ(1) gelir. Toplamları sıfır. İki eğim birlikte zayıf türevi verir.",
      "Her parçanın yatay uzunluğu 1. Enerji 3² × 1 + (−3)² × 1 = 18. İp yüksekliği de sınırlı olduğundan bu profil H¹’e girer.",
    ],
    lab: {
      knob: "Tepe yüksekliği",
      min: 0,
      max: 6,
      start: 3,
      try: "Yüksekliği 2’den 4’e çıkar. Aynı yatay uzunlukta enerji kaç kat oldu?",
      run: (n) => ({
        result: "Enerji = 2 × " + n + "² = " + 2 * n * n,
        why:
          n === 0
            ? "İp düz olduğundan eğim her yerde sıfır."
            : "İki eğimin işaretleri zıt. Kareleri eşit, bu yüzden enerjiye aynı katkıyı veriyorlar.",
        art:
          line(26, 164, 274, 164, muted, 2) +
          line(150, 164, 150, 164 - n * 23, red, 2) +
          path(`M30 164 L150 ${164 - 23 * n} L270 164`, teal, 4) +
          circle(30, 164, 5, ink) +
          circle(270, 164, 5, ink) +
          circle(150, 164 - n * 23, 6, red) +
          label(368, 75, "Sol eğim " + n) +
          label(368, 122, "Sağ eğim " + -n) +
          label(150, 189, "1", ink, 17),
      }),
    },
    explore: [
      [
        0,
        "Kırmızı nokta iki uçla aynı hizada. Yeşil ipin hiçbir yeri yükselmiyor. İki eğim de sıfır olduğu için enerji 0.",
      ],
      [
        2,
        "Ortayı 2 birim kaldır. Solda 2 yükselip sağda 2 iniyorsun. İki eğimin de karesi 4. Bu yüzden toplam enerji 8.",
      ],
      [
        4,
        "Kırmızı yükseklik ikiye katlandı. Eğimlerin kareleri 4’ten 16’ya çıktığı için toplam enerji dört katına, yani 32’ye çıktı.",
      ],
    ],
    terms: [
      [
        "Eğim",
        "Yatayda bir birim ilerleyince yükseklikte olan değişim. Aşağı inerken eksi değer alır.",
        "slope",
      ],
      [
        "Enerji",
        "Bu ip modelinde eğimin karesini yatay uzunluk boyunca toplayarak bulduğumuz ölçü.",
        "energy",
      ],
      [
        "Zayıf türev",
        "Burada tepedeki tek noktaya eğim vermeden, iki tarafın eğimlerini birlikte kullanan türev.",
        "weak derivative",
      ],
      [
        "H¹",
        "Hem yüksekliğin hem zayıf türevin karesinin toplamı sonlu olan profillerin uzayı.",
        "first-order Sobolev space",
      ],
    ],
    uses: "Sonlu elemanlar yöntemi karmaşık biçimleri küçük parçalara böler. Birleşme yerlerinde eğim değişse bile sürekli, parçalı doğrusal çözümler bu enerji hesabına uygundur.",
    sources: [
      bio("Sobolev"),
      sobolevNotes,
      [
        "UC Davis · Enerji ve zayıf çözümler (PDF)",
        "https://www.math.ucdavis.edu/~hunter/pdes/ch4.pdf",
      ],
    ],
  },
  {
    id: "yuksek-kaos",
    title: "Lojistik dönüşüm ve kaos",
    level: 4,
    year: 1976,
    when: "1976",
    history:
      "Robert May, 1976’da Nature’da yayımladığı makalede, nesilden nesile işleyen çok basit kuralların bile karmaşık davranışlar üretebildiğini gösteren çalışmaları bir araya getirdi.",
    ask: "Yan yana iki havuza neredeyse aynı miktarda yosun koyarsan aynı büyüme kuralı altında hep benzer mi görünürler?",
    idea: "Havuzun doluluk oranı x, boş oranı 1 − x olsun. Büyüme katsayısı r ile yeni doluluğu r × x × (1 − x) hesaplayalım. Buna lojistik dönüşüm denir. Kaotik davranışın bir özelliği, birbirine çok yakın başlangıçların zamanla belirgin biçimde ayrılabilmesidir.",
    worked: [
      "r = 4, x = 0,2 olsun. Yeni oran 4 × 0,2 × 0,8 = 0,64.",
      "İkinci turda eski sonuç girdi olur. 4 × 0,64 × 0,36 = 0,9216.",
      "İkinci havuz 0,201’den başlarsa ilk turda 0,642396 olur. Aynı kural küçük başlangıç farkını bu turda büyüttü.",
      "İlk turu izlemek kaosu kanıtlamaz. Ayrılmanın her adımda artması da gerekmez.",
    ],
    lab: {
      knob: "Büyüme katsayısının 10 katı",
      min: 20,
      max: 40,
      start: 40,
      try: "Önce 25, sonra 40 değerini dene. İki renk hangi ayarda uzun süre üst üste kalıyor?",
      run: (n) => {
        const r = n / 10;
        const orbit = (x: number, c: string, w: number) =>
          path(
            dots(31, (i) => {
              if (i) x = r * x * (1 - x);
              return (i ? "L" : "M") + (42 + i * 13.6) + " " + (166 - 130 * x);
            }),
            c,
            w,
          );
        return {
          result: "Büyüme katsayısı r = " + fmt(r),
          why: "Mavi 0,2’den, kırmızı 0,201’den başlıyor. Soldan sağa 30 tur var. Çizgiler yalnızca ardışık ölçümleri bağlıyor.",
          art:
            line(42, 36, 450, 36, pale, 2) +
            line(42, 166, 450, 166, muted, 2) +
            label(21, 43, 1) +
            label(21, 172, 0) +
            orbit(0.2, blue, 5) +
            orbit(0.201, red, 2.5) +
            label(246, 191, "Nesiller", ink, 18),
        };
      },
    },
    explore: [
      [
        25,
        "İki renk 0,6 dolayında üst üste geliyor. 0,6 doluluğu yeniden kurala koyunca 2,5 × 0,6 × 0,4 = 0,6 çıkıyor.",
      ],
      [
        32,
        "Katsayı 3,2 olunca iki renk de zikzak çiziyor. Yeni oranı tekrar kurala koydukça yaklaşık 0,51 ile 0,80 arasında gidip geliyoruz.",
      ],
      [
        40,
        "Başlangıçta yalnızca 0,001 fark vardı. Her tur bir önceki sonucu kullanınca bu küçük fark bazı turlarda büyüyüp iki rengi ayırdı.",
      ],
    ],
    terms: [
      [
        "x",
        "Havuzun dolu payı. 0 boş, 1 tamamen dolu demek.",
        "filled fraction",
      ],
      ["1 − x", "Havuzda boş kalan pay.", "empty fraction"],
      [
        "r",
        "Büyüme katsayısı. Burada ayardaki sayıyı 10’a bölerek bulursun.",
        "growth parameter",
      ],
      ["Nesil", "Bir turun sonunda elde edilen yeni durum.", "generation"],
    ],
    uses: "Tahmin yazılımında yakın başlangıçlarla birden fazla hesap yapmak uzun vadeli belirsizliği görmeye yardım eder. Yuvarlamalı bilgisayar hesabı da yörüngeyi değiştirebilir.",
    sources: [
      ["Nature · Robert May, 1976", "https://www.nature.com/articles/261459a0"],
      [
        "MathWorld · Lojistik dönüşüm",
        "https://mathworld.wolfram.com/LogisticMap.html",
      ],
    ],
  },
  {
    id: "yuksek-dalgacik",
    title: "Dalgacıklar ve çok ölçekli görüntüler",
    level: 4,
    year: 2004,
    when: "2004 · JPEG 2000 standardı",
    history:
      "Ingrid Daubechies 1988’de sınırlı bir bölgede etkili, düzgün dalgacık aileleri geliştirdi. JPEG 2000’in 2004 tarihli temel kodlama standardı ayrık dalgacık dönüşümü kullanır. Burada daha basit Haar örneğini deniyoruz.",
    ask: "Bir fotoğrafı önce küçük bir taslak hâlinde gösterip ayrıntıları daha sonra nasıl geri getirebilirsin?",
    idea: "Dalgacık, bir sinyalin belirli bir yerde ve ölçekte nasıl değiştiğini yoklayan kısa bir dalgadır. Haar yönteminin basit bir ölçeklemesinde her iki komşuyu bir ortalamaya ve bir yarım farka dönüştürürüz. Ortalamaları da aynı şekilde eşleyerek daha kaba ölçeklere geçeriz.",
    worked: [
      "Dört pikselin parlaklıkları 8, 4, 6, 6 olsun. İlk çiftin ortalaması (8 + 4)/2 = 6. Yarım farkı (8 − 4)/2 = 2.",
      "İkinci çift (6, 6) için ortalama 6, yarım fark 0.",
      "İki ortalamayı tekrar eşleştirince tek bir 6 ve bir sıfır ayrıntı çıkar. Fotoğrafın en kaba hâli bu tek 6’dır.",
      "İlk çifti geri kurmak için ortalamaya ayrıntıyı ekle ve çıkar. 6 + 2 = 8, 6 − 2 = 4. Ayrıntıyı atarsan iki piksel de 6 olur.",
    ],
    lab: {
      knob: "Yarım fark",
      min: -5,
      max: 5,
      start: 2,
      try: "Yarım farkı sıfıra getir, sonra negatif yap. Aynı ortalamada hangi piksel daha parlak?",
      run: (n) => {
        const vals = [6 + n, 6 - n, 6, 6];
        return {
          result: "İlk çift " + vals[0] + " ve " + vals[1],
          why:
            "Mavi çubuklar gerçek parlaklıklar. Sağdaki tek renkli taslakta bütün değerler 6. Atılan ayrıntının büyüklüğü " +
            Math.abs(n) +
            ".",
          art:
            dots(
              4,
              (i) =>
                box(
                  35 + 46 * i,
                  155 - 11 * vals[i],
                  37,
                  11 * vals[i],
                  blue,
                  1,
                ) +
                label(53 + 46 * i, 145 - 11 * vals[i], vals[i], blue) +
                box(270 + 46 * i, 89, 37, 66, teal, 1) +
                label(288 + 46 * i, 79, 6, teal),
            ) +
            label(123, 183, "Pikseller") +
            label(358, 183, "Taslak"),
        };
      },
    },
    explore: [
      [
        0,
        "İlk iki mavi çubuğun boyu da 6. Parlaklık farkı sıfır olduğu için yalnızca ortalamayı gösteren yeşil taslakla aynı görünüyorlar.",
      ],
      [
        2,
        "İlk piksele 2 ekleyip ikinciden 2 çıkar. Mavi çift 8 ve 4 oldu. Toplam yine 12 olduğu için yeşil taslaktaki ortalama 6 kaldı.",
      ],
      [
        -2,
        "Yarım fark eksi olunca mavi çift 4 ve 8 oldu. Yeşil taslak aynı kaldı. İlk pikseli doğru bulabilmek için işareti de saklamalıyız.",
      ],
    ],
    terms: [
      [
        "Piksel",
        "Bir resimde tek bir renk ya da parlaklık değeri taşıyan küçük parça.",
        "pixel",
      ],
      [
        "Ortalama",
        "İki parlaklığı toplayıp ikiye bölünce çıkan ortak değer.",
        "average",
      ],
      [
        "Yarım fark",
        "İlk parlaklıktan ikincisini çıkarıp ikiye bölünce çıkan ayrıntı değeri.",
        "half the difference",
      ],
      [
        "Ölçek",
        "Ayrıntı düzeyi. Komşu pikselleri tek değerle gösterince daha kaba bir ölçeğe geçersin.",
        "scale",
      ],
    ],
    uses: "Dönüşüm tek başına veri sayısını azaltmaz. Küçük ayrıntıları kaba yuvarlamak kayıplı sıkıştırmaya yardım eder. Kayıpsız kodlamada bilgi korunur.",
    sources: [
      bio("Daubechies"),
      mit(
        "18-327-wavelets-filter-banks-and-applications-spring-2003",
        "Dalgacıklar ve filtreler",
      ),
      [
        "Kongre Kütüphanesi · JPEG 2000",
        "https://www.loc.gov/preservation/digital/formats/fdd/fdd000138.shtml",
      ],
    ],
  },
];
