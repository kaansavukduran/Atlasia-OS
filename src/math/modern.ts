import type { Topic } from "./model";
import {
  box,
  circle,
  line,
  path,
  label,
  dots,
  ink,
  teal,
  blue,
  red,
  cream,
  pale,
  muted,
  gold,
  fmt,
} from "./draw";

// Group neighbouring pixels into horizontal runs, one SVG path per colour.
function mandelbrot(limit: number) {
  const palette = [
    "#132b43",
    "#efd5a0",
    "#ebad60",
    "#d16d42",
    "#b84d38",
    "#864965",
    "#425785",
    "#246486",
    "#087366",
    "#238775",
    "#46a69d",
    "#78c8b2",
  ];
  const paths = palette.map(() => "");
  let escaped = 0;
  for (let row = 0; row < 61; row++) {
    const b = (30 - row) / 28;
    let start = 0,
      last = -1;
    for (let col = 0; col <= 85; col++) {
      let shade = -1;
      if (col < 85) {
        const a = (col - 56) / 28;
        let x = 0,
          y = 0;
        shade = 0;
        for (let k = 1; k <= limit; k++) {
          [x, y] = [x * x - y * y + a, 2 * x * y + b];
          if (x * x + y * y > 4) {
            escaped++;
            shade = Math.min(k, palette.length - 1);
            break;
          }
        }
      }
      if (last !== shade) {
        if (last >= 0) {
          const width = 3 * (col - start);
          paths[last] +=
            "M" +
            (17 + 3 * start) +
            " " +
            (8 + 3 * row) +
            "h" +
            width +
            "v3h-" +
            width +
            "Z";
        }
        last = shade;
        start = col;
      }
    }
  }
  const art =
    paths.map((d, i) => (d ? path(d, "none", 0, palette[i]) : "")).join("") +
    box(297, 42, 18, 18, palette[0], 3) +
    label(327, 58, "Aşmadı", ink, 19, "start") +
    box(297, 94, 18, 18, palette[2], 3) +
    label(327, 110, "Erken kaçtı", ink, 18, "start") +
    box(297, 146, 18, 18, palette[9], 3) +
    label(327, 162, "Geç kaçtı", ink, 18, "start");
  return { art, escaped };
}
export const modern: Topic[] = [
  {
    id: "modern-fraktal",
    title: "Mandelbrot kümesi ve fraktal çizimi",
    year: 1980,
    when: "1980",
    level: 3,
    history:
      "Benoît Mandelbrot, 1980’de karmaşık sayılarla ikinci dereceden bir kuralı tekrar tekrar uygulayınca oluşan şekilleri inceledi. Bugün onun adıyla anılan kümeyi eşdeğer bir kare alma kuralıyla çizebiliriz.",
    ask: "Bir resimdeki her noktaya aynı kısa işlemi uygularsan nasıl dallanıp budaklanan bir sınır ortaya çıkar?",
    idea: "Bir noktayı c = a + bi diye yaz. a yatay, b düşey konumdur. i² = −1. Sıfırdan başlayan z sayısını her turda z² + c ile değiştir. Sonuçları hep sınırlı kalan noktalar Mandelbrot kümesini oluşturur. Farklı büyütmelerde yeni ayrıntılar gösteren sınırı bir fraktaldır.",
    worked: [
      "z = x + yi olsun. Karesi x² − y² + 2xyi. Yeni yatay konum x² − y² + a, yeni düşey konum 2xy + b. İkisini de eski değerlerle hesapla.",
      "c = i için başlangıç 0, birinci sonuç i, ikinci sonuç i² + i = −1 + i.",
      "Üçüncü sonuç (−1 + i)² + i = −i. Dördüncü sonuç (−i)² + i = −1 + i. Döngü tekrar eder. Bu nokta kümede.",
      "c = 1 için sıra 0, 1, 2, 5. Bu kuralda uzaklık 2’yi geçince kaçış kesindir. Kodda karekök almadan x² + y² > 4 koşuluna bakabilirsin.",
    ],
    lab: {
      knob: "En fazla tekrar",
      min: 1,
      max: 32,
      start: 4,
      try: "Tekrar sınırını önce 2, sonra 20 yap. Koyu bölgenin hangi kısımları sonradan kaçtı?",
      run: (n) => {
        const { art, escaped } = mandelbrot(n);
        return {
          result: "5.185 noktadan " + fmt(escaped) + " tanesi kaçtı",
          why:
            "Koyu noktalar " +
            n +
            " turda 2 uzaklığını aşmadı. Sonlu bir denemede kaçış görmemek, sonsuza dek kalacaklarını kanıtlamaz. Renkler ilk kaçış turunu grupluyor.",
          art,
        };
      },
    },
    explore: [
      [
        1,
        "İlk turda her noktanın sıfıra uzaklığına baktık. Soldaki açık renkli köşelerde 210 nokta, 2 birimlik sınırı şimdiden aştı.",
      ],
      [
        4,
        "Hesabı dört tura uzattık. İlk turda koyu gördüğümüz yerlerin bir kısmı turuncu ve kırmızı oldu. 2.640 nokta sınırı aştı.",
      ],
      [
        20,
        "Sınırda yeşil izler belirdi. Bunlar uzaklaşması uzun süren noktalar. 3.809 nokta kaçtı. Kalanların bazıları ileride kaçabilir.",
      ],
    ],
    terms: [
      [
        "c",
        "Resimde seçtiğimiz noktanın sayıyla yazılışı. Hesabı tekrarlarken hep bu sayıyı ekleriz.",
        "complex parameter",
      ],
      [
        "z",
        "Her turda yenilediğimiz sayı. Başlangıçta 0. Her adımda önce kendisiyle çarpıp sonra c ekliyoruz.",
        "current iterate",
      ],
      [
        "Kaçış",
        "Burada z’nin sıfıra uzaklığının 2’yi aşması. O andan sonra uzaklığın sınırsız büyüyeceğini biliyoruz.",
        "escape",
      ],
      [
        "Fraktal",
        "Büyüttükçe küçük ölçekte de ayrıntılar gösteren şekil. Burada koyu kalan bölgenin kenarlarında bu ayrıntıları görüyoruz.",
        "fractal",
      ],
    ],
    uses: "Bir ekranda her pikseli bağımsız hesaplayabilirsin. Kaçan noktalarda döngüyü erkenden bitirmek aynı görüntü için daha az işlem gerektirir.",
    sources: [
      [
        "Mandelbrot · 1980 tarihli çalışma",
        "https://api.crossref.org/works/10.1111/j.1749-6632.1980.tb29690.x",
      ],
      [
        "MathWorld · Mandelbrot kümesi",
        "https://mathworld.wolfram.com/MandelbrotSet.html",
      ],
    ],
  },
  {
    id: "modern-bellek",
    title: "Matris kodunda önbellek ve yerellik",
    year: 1991,
    when: "1991",
    level: 3,
    history:
      "Michael Wolf ve Monica Lam, 1991’de döngüleri yeniden düzenleyerek yakındaki verilere erişimi artıran bir algoritma yayımladı. Matris hesapları bu farkı küçük bir örnekte görmeyi sağlar.",
    ask: "İki program da aynı 16 sayıyı birer kez okuyor. Yalnızca okuma sırası değişince bilgisayar neden daha az bekleyebilir?",
    idea: "İşlemciye yakın küçük ve hızlı belleğe önbellek denir. Veri genellikle komşularıyla bir blok hâlinde gelir. Yakındaki verileri art arda kullanmak uzamsal yerelliktir. Örneğimizde dört sütunlu matris satır satır saklanıyor. Önbellek yalnızca bir tam satırı tutabiliyor.",
    worked: [
      "Satır ve sütunları 0’dan başlat. Satır i, sütun j için bellekteki sıra 4i + j. Bu ifadede 4i, 4 × i demek.",
      "Önce i sabitken j’yi değiştir. İlk satırdaki 0, 1, 2, 3 için bir yükleme yeter. Dört satırda toplam 4 yükleme.",
      "Önce j sabitken i’yi değiştir. 0, 4, 8, 12 farklı satırlarda. Bir sonraki sütunun başına döndüğünde ilk satır önbellekten çıkmış olur.",
      "Sütun sırasıyla 16 yükleme gerekir. Her iki döngü aynı 16 hücreyi birer kez ziyaret etti.",
    ],
    lab: {
      knob: "Okunan hücre sayısı",
      min: 1,
      max: 16,
      start: 4,
      try: "Dört hücreden sekize ilerle. Yeşil satır bellekteki bloğu, sarı nokta son okunan yeri gösteriyor.",
      run: (n) => {
        const panel = (x: number, col: boolean) => {
          const i = col ? (n - 1) % 4 : Math.floor((n - 1) / 4);
          return (
            label(x + 68, 22, col ? "Sütun sütun" : "Satır satır", ink, 18) +
            dots(16, (k) => {
              const r = Math.floor(k / 4),
                c = k % 4,
                step = col ? 4 * c + r : k;
              const X = x + 35 * c,
                Y = 32 + 32 * r;
              return (
                box(
                  X,
                  Y,
                  32,
                  29,
                  r === i ? teal : step < n ? "#acd6ca" : pale,
                  3,
                ) +
                (step === n - 1 ? circle(X + 16, Y + 14, 11, gold) : "") +
                label(
                  X + 16,
                  Y + 20,
                  k,
                  r === i && step !== n - 1 ? cream : ink,
                  15,
                )
              );
            }) +
            label(
              x + 68,
              186,
              (col ? n : Math.ceil(n / 4)) + " yükleme",
              teal,
              18,
            )
          );
        };
        return {
          result: Math.ceil(n / 4) + " ve " + n + " blok yüklemesi",
          why: "Numaralar bellekteki sıralar. Solda dört komşu aynı blokta. Sağda her okuma, eldeki tek bloğun yerine yeni bir blok getiriyor.",
          art:
            panel(48, false) +
            line(240, 20, 240, 179, muted, 2) +
            panel(296, true),
        };
      },
    },
    explore: [
      [
        1,
        "İki tabloda da sarı nokta 0’da. Bilgisayar ilk hücreyle birlikte yanındaki üç hücreyi de getiriyor. Tüm satır koyu yeşil.",
      ],
      [
        4,
        "Solda 0, 1, 2, 3 aynı satırdan okundu. Tek yükleme yetti. Sağda 0, 4, 8, 12 ayrı satırlarda olduğu için dört yükleme gerekti.",
      ],
      [
        16,
        "İki sarı nokta da son hücre olan 15’te. Solda her satırı bir kez yükledik. Sağda her okumada satır değişti. Sonuç 4 ve 16 yükleme.",
      ],
    ],
    terms: [
      [
        "Matris",
        "Satır ve sütunlardan oluşan sayı tablosu. Yatay sıra satır, dikey sıra sütundur.",
        "matrix",
      ],
      [
        "Önbellek",
        "İşlemcinin bilgiyi çabuk bulduğu küçük yer. Bu örnekte yalnız bir satır sığıyor.",
        "cache",
      ],
      [
        "Blok",
        "Birlikte getirilen hücreler. Koyu yeşil dört kutu eldeki bloğu gösteriyor.",
        "cache block",
      ],
      [
        "Yerellik",
        "Birbirine yakın saklanmış bilgileri peş peşe kullanma. Burada bir satırdan daha çok yararlanmayı sağlıyor.",
        "spatial locality",
      ],
    ],
    uses: "Birden çok bloğu tutabilen gerçek işlemcide sonuç değişebilir. Matris çarparken küçük alt matrisler üzerinde çalışıp aynı verileri yeniden kullan. Süreyi hedef makinede ölç.",
    sources: [
      [
        "Wolf ve Lam · 1991 makale kaydı",
        "https://api.crossref.org/works/10.1145/113445.113449",
      ],
      [
        "Cornell · Matrislerde önbellek",
        "https://www.cs.cornell.edu/courses/cs3410/2024fa/assignments/cacheblock/instructions.html",
      ],
    ],
  },
  {
    id: "modern-sayi",
    title: "IEEE 754 ve kayan noktalı sayılar",
    year: 1985,
    when: "1985",
    level: 2,
    history:
      "1985’te yayımlanan IEEE 754 standardı, bilgisayarların ikili kayan noktalı sayıları temsil etmesi ve işlemleri yuvarlaması için ortak kurallar getirdi. Standardın yeni sürümleri de var.",
    ask: "Bilgisayardaki bir sayıya bir eklediğinde ekranda hâlâ aynı sayıyı görmen mümkün mü?",
    idea: "Kayan nokta, bir işaret, anlamlı basamaklar ve bunları ölçekleyen bir üs kullanır. İkili64 (binary64) biçimi normalleştirilmiş sayılarda 53 anlamlı ikili basamak taşır. Büyüklük arttıkça yan yana saklanabilen sayılar arasındaki boşluk genişler.",
    worked: [
      "Üç anlamlı ikili basamaklı küçük bir makine düşün. 7 sayısı ikilikte 111. Üç basamağa sığar.",
      "8 ikilikte 1000. Bunu 1,00 × 2³ diye saklayabilirsin. Sıradaki üç basamaklı seçenek 1,01 × 2³, yani 10.",
      "9 tam ortada. En yakına yuvarlarken eşitlik varsa son anlamlı biti 0 olanı seçen kural 8’i seçer.",
      "Gerçek binary64 biçiminde bu örüntü 2⁵³ ile başlar. Bu değere 1 eklemek yine 2⁵³ değerine yuvarlanır.",
    ],
    lab: {
      knob: "2⁵³ üzerine eklenen tam sayı",
      min: 0,
      max: 8,
      start: 1,
      try: "1 ve 3 ekleyerek karşılaştır. Üstte tam sayı, altta binary64 ile saklanan konum var.",
      run: (n) => {
        const exact = BigInt(2 ** 53) + BigInt(n),
          stored = Number(exact),
          v = stored - 2 ** 53;
        return {
          result: "Saklanan değer = 2⁵³ + " + v,
          why:
            "Tam sayı " +
            String(exact) +
            ". Saklanan " +
            String(stored) +
            ". " +
            (v === n
              ? "Bu değer tam sığıyor."
              : "Eşit uzaklıkta son anlamlı biti 0 olan komşu seçildi."),
          art:
            label(240, 25, "Tam sayı", ink, 18) +
            line(40, 58, 440, 58, ink, 2) +
            line(40, 141, 440, 141, ink, 2) +
            dots(9, (i) => {
              const x = 40 + 50 * i;
              return (
                circle(x, 58, i === n ? 10 : 5, i === n ? red : ink) +
                label(x, 105, "+" + i, muted, 16) +
                (i % 2
                  ? ""
                  : circle(x, 141, i === v ? 10 : 5, i === v ? teal : ink))
              );
            }) +
            label(240, 185, "İkili64", ink, 18),
        };
      },
    },
    explore: [
      [
        2,
        "+2’nin üstündeki kırmızı nokta ile altındaki yeşil nokta hizalı. Bu büyüklükte bilgisayar ikişer ilerliyor. +2 tam denk geldi.",
      ],
      [
        1,
        "Üstteki +1, alttaki +0 ile +2’ye eşit uzaklıkta. Son anlamlı biti 0 olan +0 konumu seçildi. Bir eklesek de saklanan sayı aynı.",
      ],
      [
        3,
        "Bu kez +3 tam ortada. Son anlamlı biti 0 olan komşu sağda kaldı. Bu yüzden yeşil nokta +4’te. Eşitlikte yukarı da yuvarlayabiliriz.",
      ],
    ],
    terms: [
      [
        "2⁵³",
        "1 sayısını 53 kez ikiye katlayınca ulaştığımız sayı. İki çizgide de +0 ile gösterilen başlangıç noktası.",
        "two to the 53rd power",
      ],
      [
        "İkili64",
        "Bir sayıyı işareti ve ölçeğiyle birlikte 64 bite yerleştiren yazım. Alt çizgideki noktalar saklanabilen sayıları gösteriyor.",
        "binary64",
      ],
      [
        "Yuvarlama",
        "Tam değer için yer yoksa ona en yakın saklanabilir değeri seçme.",
        "rounding",
      ],
      [
        "Son anlamlı bit",
        "Saklanan ikili basamakların en sağındaki. Alt çizgide +0, +4, +8 konumlarında 0, +2 ve +6 konumlarında 1 olur.",
        "least significant bit",
      ],
    ],
    uses: "Ondalık 0,1 de ikilikte sonsuz tekrar eder. Python’da 0.1 + 0.2 sonucunu yazdırıp incele. Kuruşla tutulan sabit fiyatları tam sayıyla saklamak bu yuvarlama sorununu önler.",
    sources: [
      [
        "Oracle · IEEE 754 ve yuvarlama",
        "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_math.html",
      ],
      [
        "Python · Ondalık ve ikilik kesirler",
        "https://docs.python.org/3/tutorial/floatingpoint.html",
      ],
    ],
    link: 413,
  },
  {
    id: "modern-gpu",
    title: "GPU bloklarında paralel iç çarpım",
    year: 2006,
    when: "Kasım 2006",
    level: 3,
    history:
      "NVIDIA, Kasım 2006’da CUDA programlama modelini tanıttı. Böylece geliştiriciler grafik işlemciye genel sayısal işler de verebildi. Çok sayıda çarpımı toplayan iç çarpım bu işlere iyi bir örnek.",
    ask: "Sekiz çarpımı hesaplayacak sekiz yardımcın var. Hepsinin aynı toplamı aynı anda değiştirmesi yerine hangi adımları izlersin?",
    idea: "Grafik işlemciye kısaca GPU denir. Aynı programı farklı verilerle çalıştıran her yürütme bir iş parçacığıdır. Bir blok, birlikte çalışıp ortak küçük bir bellek kullanabilen bir gruptur. Birçok sonucu tek bir sonuca indiren işleme indirgeme denir.",
    worked: [
      "İki dizi (1, 2, 3, 4) ve (4, 3, 2, 1). Her iş parçacığı aynı konumdaki iki sayıyı çarpsın. Sonuçlar 4, 6, 6, 4.",
      "İkişer iş parçacıklı iki blok kuralım. Herkes kendi çarpımını ortak bellekte ayrı bir yere yazsın.",
      "Bloktaki herkesin yazması bitince birinci blok 4 + 6 = 10, ikinci blok 6 + 4 = 10 hesaplar.",
      "İki blok sonucu ayrı konumlara yazılır. Bu iş bitince ikinci bir işlem bunları toplar. İç çarpım 20.",
    ],
    lab: {
      knob: "Bloktaki iş parçacığı sayısı",
      min: 1,
      max: 8,
      start: 2,
      try: "Üstte 1’den 8’e ve 8’den 1’e giden dizilerin çarpımları var. Her bloka üç iş parçacığı ver. Son blokta kaç çarpım kaldı?",
      run: (n) => {
        const products = Array.from({ length: 8 }, (_, i) => (i + 1) * (8 - i)),
          count = Math.ceil(8 / n);
        let total = 0;
        const rows = dots(count, (b) => {
          const start = n * b,
            k = Math.min(n, 8 - start),
            x = 16 + 56 * start,
            cx = x + 28 * k,
            sum = products.slice(start, start + k).reduce((a, v) => a + v, 0);
          total += sum;
          return (
            line(cx, 96, 240, 160, muted, 2) +
            box(x + 3, 14, 56 * k - 6, 48, b % 2 ? blue : teal, 6) +
            line(cx, 62, cx, 75, ink, 2) +
            box(cx - 22, 75, 44, 33, pale) +
            label(cx, 98, sum, ink, 17)
          );
        });
        return {
          result: count + " blok · İç çarpım = " + total,
          why:
            "Son blokta " +
            (8 - (count - 1) * n) +
            " çarpım var. Gruplar değişse de bu küçük tam sayıların toplamı değişmedi.",
          art:
            rows +
            dots(8, (i) => label(44 + 56 * i, 45, products[i], cream, 20)) +
            box(198, 147, 84, 42, ink) +
            label(240, 176, total, cream, 22),
        };
      },
    },
    explore: [
      [
        1,
        "İlk yardımcı 1 ile 8’i çarptı. İkincisi 2 ile 7’yi çarptı. Üstteki 8 ve 14 böyle oluştu. Her kutuda tek çarpım var.",
      ],
      [
        3,
        "İlk kutudaki 8, 14 ve 18 toplamı 40. İkinci kutu 58 ediyor. Sonda yalnız 14 ve 8 kaldı. Son kutu bu yüzden 22.",
      ],
      [
        4,
        "Şimdi iki kutuda da dörder çarpım var. Aynı sayılar ters sırayla toplandığı için iki kutu da 60 veriyor. Toplam yine 120.",
      ],
    ],
    terms: [
      [
        "GPU",
        "Grafik işlemci. Birçok küçük hesabı aynı anda yapabilen bilgisayar parçası.",
        "graphics processing unit",
      ],
      [
        "İş parçacığı",
        "Programdaki bir işi yürüten yardımcı gibi düşünebilirsin. Burada her biri aynı konumdaki iki sayıyı çarpıyor.",
        "thread",
      ],
      [
        "Blok",
        "Birlikte çalışan yardımcıların grubu. Her renkli kutu bir grubun çarpımlarını gösterir.",
        "thread block",
      ],
      [
        "İç çarpım",
        "İki sayı sırasını aynı yerden eşleştirip her çifti çarparız. Çarpımların toplamına iç çarpım deriz.",
        "dot product",
      ],
    ],
    uses: "Son blokta dizi sınırını aşan konumlara sıfır katkı ver. Blok içindeki bekleme noktasına tüm parçacıklar katılmalı. Kayan noktalı toplamada farklı gruplamalar son basamakları değiştirebilir.",
    sources: [
      [
        "NVIDIA · CUDA programlama kılavuzu",
        "https://docs.nvidia.com/cuda/archive/12.5.0/cuda-c-programming-guide/index.html",
      ],
      [
        "Mark Harris · Paralel indirgeme",
        "https://developer.download.nvidia.com/assets/cuda/files/reduction.pdf",
      ],
    ],
  },
  {
    id: "modern-ototurev",
    title: "Otomatik türevde ileri ve geri kip",
    year: 1964,
    when: "1964",
    level: 3,
    history:
      "Robert Wengert, 1964’te türevleri otomatik hesaplayan bir program yayımladı. Otomatik türev üzerine önceki çalışmalar 1950’lere kadar gider. Günümüzde bilimsel hesaplama ve öğrenme yazılımlarında hem ileri hem geri kipler bulunur.",
    ask: "Bir program iki sayıyı çarpıp bir sonuç üretiyor. Girdideki küçük bir değişimin sonucu hangi hızla etkilediğini aynı programı çalıştırırken bulabilir misin?",
    idea: "İleri kipte her değişken için hem değerini hem seçilen girdiye göre türevini sakla. Türev o andaki değişim hızıdır. a ve b değerlerini çarparken hızları a′ ve b′ ise yeni hız a′b + ab′ olur. Toplamda hızları da topla.",
    worked: [
      "Program y = x³ + x hesaplasın. x = 2 için ilk çift (2, 1). x’in kendine göre türevi 1.",
      "u = x × x. Değeri 4. Çarpım kuralıyla hızı 1 × 2 + 2 × 1 = 4. Çift (4, 4).",
      "v = u × x. Değeri 8. Hız 4 × 2 + 4 × 1 = 12. Çift (8, 12).",
      "y = v + x. Son çift (8 + 2, 12 + 1) = (10, 13).",
      "Geri kip aynı sonucu sondan bulur. x’in üç katkısı var. Son toplamdan 1, v işleminden u = 4, u işleminden x × 2x = 8. Toplam 13.",
    ],
    lab: {
      knob: "Giriş x",
      min: -4,
      max: 4,
      start: 2,
      try: "x’i sıfırla. Kare ve küp satırlarında hız sıfırken son hız neden 1 kaldı?",
      run: (n) => {
        const vals = [n, n * n, n ** 3, n ** 3 + n],
          rates = [1, 2 * n, 3 * n * n, 3 * n * n + 1];
        return {
          result: "y = " + vals[3] + " · Türev = " + rates[3],
          why: "Son satırın türevi 3x² + 1. Son adımda x’i eklemek, küpün değişim hızına 1 ekler.",
          art:
            label(94, 25, "İşlem", ink, 18) +
            label(245, 25, "Değer", blue, 18) +
            label(386, 25, "Türev", teal, 18) +
            dots(4, (i) => {
              const y = 35 + i * 40;
              return (
                box(24, y, 432, 34, i === 3 ? pale : "#f5e8cc") +
                label(
                  94,
                  y + 23,
                  ["x", "x × x", "x² × x", "x³ + x"][i],
                  ink,
                  18,
                ) +
                label(245, y + 23, vals[i], blue, 18) +
                label(386, y + 23, rates[i], teal, 18)
              );
            }),
        };
      },
    },
    explore: [
      [
        0,
        "Mavi sütundaki tüm sonuçlar 0. Yeşil sütunda küpün hızı 0 olsa da son adımda x eklendiği için toplamın hızı 1.",
      ],
      [
        2,
        "Şimdi x’in küpü 8, hızı 12. Son satırda değerlere bakınca 8 ile 2 toplamı 10. Hızlara bakınca 12 ile 1 toplamı 13.",
      ],
      [
        -2,
        "Küp bu kez −8. Hızı 3 × (−2)² yine 12. Son satırda değer −10 iken hız 13. Girdi biraz artınca sonuç da artar.",
      ],
    ],
    terms: [
      [
        "x² ve x³",
        "Kare için x’i kendisiyle çarparız. Küp için bu sonucu bir kez daha x ile çarparız.",
        "x squared and x cubed",
      ],
      [
        "Türev",
        "Girdiyi çok az artırdığımızda sonucun ne hızla değiştiği. Yeşil sütunda her satırın hızını görüyoruz.",
        "derivative",
      ],
      [
        "İleri kip",
        "Yukarıdan aşağıya her satırda hem yeni değeri hem de onun girdiye göre değişim hızını bulma.",
        "forward mode",
      ],
      [
        "Geri kip",
        "Önce sonucu hesaplama, ardından her ara işlemin sonuca katkısını son satırdan başa doğru izleme.",
        "reverse mode",
      ],
    ],
    uses: "Tek giriş ve çok çıktı için ileri kip tek geçişte birçok türev verir. Çok ağırlık ve tek kayıp için geri kip daha uygundur. Sinir ağı eğitimindeki geri yayılım bu ikinci yolu kullanır.",
    sources: [
      [
        "Baydin ve ekibi · Otomatik türev tarihi",
        "https://www.jmlr.org/papers/volume18/17-468/17-468.pdf",
      ],
      [
        "JAX · Otomatik türev örnekleri",
        "https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html",
      ],
    ],
  },
  {
    id: "modern-dusuk-rutbe",
    title: "LoRA ve düşük rank ile model güncelleme",
    year: 2021,
    when: "Haziran 2021",
    level: 4,
    history:
      "Hu ve ekibi, büyük dil modellerini yeni görevlere uyarlamak için LoRA yöntemini 2021’de ön baskı olarak yayımladı. Eğitilmiş ağırlıkları sabit tutup bazı katmanlara öğrenilebilir iki küçük matris eklediler.",
    ask: "Bir modelin binlerce satırlı ağırlık tablosunu bir göreve uyarlayacaksın. Her hücreyi ayrı ayrı değiştirmeden ortak bir düzeltme öğrenebilir misin?",
    idea: "Tabloda bir sütunu seçtiğin diğer sütunları sayılarla çarpıp toplayarak elde edebiliyorsan o sütun yeni bir yön katmaz. Bağımsız yönlerin sayısına rank denir. W asıl ağırlık tablosu olsun. LoRA’da düzeltmeyi B × A biçiminde kurarız. A girdiyi r sayıya indirir. B bunları çıkış boyutuna taşır. Düzeltmenin rankı en fazla r olur.",
    worked: [
      "W dört satır ve dört sütun içeriyor. Tam güncellemede 16 sayı değişebilir. Burada ölçek çarpanımız 1 olsun.",
      "r = 1 seç. A tek satır (1, 0, 1, 0), B yukarıdan aşağıya 2, 1, 0, −1 yazan tek sütun olsun. Toplam 4 + 4 = 8 sayı.",
      "Girdi (3, 2, 1, 0). A ile iç çarpım 3 + 0 + 1 + 0 = 4.",
      "B sütununu 4 ile çarp. Düzeltme (8, 4, 0, −4). Bunu W ile elde edilen ilk çıktıya ekle.",
      "B × A çarpımının her sütunu aynı B sütununun bir katıdır. Bu yüzden düzeltmenin bağımsız yön sayısı yalnızca 1.",
    ],
    lab: {
      knob: "Ara boyut r",
      min: 1,
      max: 8,
      start: 2,
      try: "8 × 8 tabloyu güncellemek için soldaki B ile ortadaki A’yı kullan. Hangi r değerinde sayı tasarrufu biter?",
      run: (n) => {
        const size = 16 * n;
        const matrix = (x: number, w: number, h: number, c: string) =>
          dots(h, (i) =>
            dots(w, (j) =>
              box(
                x + (j - (w - 1) / 2) * 14 - 6,
                94 + (i - (h - 1) / 2) * 14 - 6,
                12,
                12,
                c,
                2,
              ),
            ),
          );
        return {
          result: "Öğrenilen sayı = " + size + " · Tam tablo = 64",
          why:
            "B için " +
            8 * n +
            ", A için " +
            8 * n +
            " sayı. " +
            (n < 4
              ? "Toplam %" + fmt(100 - 25 * n) + " daha az."
              : n === 4
                ? "Her iki yöntemde sayı adedi eşit."
                : "İki tablo birlikte tam güncellemeden daha çok sayı gerektiriyor."),
          art:
            matrix(75, n, 8, teal) +
            matrix(238, 8, n, blue) +
            matrix(403, 8, 8, muted) +
            label(156, 102, "×", ink, 24) +
            label(320, 102, "=", ink, 24) +
            label(75, 181, "8 × " + n, teal, 18) +
            label(238, 181, n + " × 8", blue, 18) +
            label(403, 181, "8 × 8", ink, 18),
        };
      },
    },
    explore: [
      [
        1,
        "Yeşil tabloda tek sütun, mavide tek satır var. Her birinde 8 sayı öğrenince sağdaki 64 kutuyu bu 16 sayıdan hesaplayabiliriz.",
      ],
      [
        4,
        "Yeşilde dört sütun, mavide dört satır var. İki tabloda da 32 sayı öğreniyoruz. Toplam 64 olunca tasarruf kalmadı.",
      ],
      [
        8,
        "Soldaki tabloların her biri sağdaki kadar büyüdü. Artık 64 yerine 128 sayı öğrenmek gerekiyor. Küçük ara boyutun yararı kayboldu.",
      ],
    ],
    terms: [
      [
        "Ağırlık",
        "Modelin bir girdiyi çarptığı sayı. Bu sayıyı değiştirmek girdinin sonuca katkısını değiştirir.",
        "weight",
      ],
      [
        "LoRA",
        "Yeni bir görev için modelin bazı hesaplarına iki küçük tabloyla bir düzeltme ekleme yöntemi.",
        "low-rank adaptation",
      ],
      [
        "r",
        "Yeşil tablonun sütun sayısı ve mavi tablonun satır sayısı. Bu iki sayı eşit olduğunda tabloları bu sırada çarpabiliriz.",
        "intermediate dimension",
      ],
      [
        "Rank",
        "Tablodaki bağımsız yönlerin sayısı. Bu çarpımda her sütun, yeşil sütunların katlarından oluşur. Bu yüzden en çok r yön var.",
        "matrix rank",
      ],
    ],
    uses: "Öğrenilen küçük tabloları her görev için ayrı saklayabilirsin. Kullanımda temel modele de ihtiyaç var. Küçük r daha az sayı gerektirir ama her düzeltmeyi temsil edemez. Doğrulama verisiyle dene.",
    sources: [
      ["Hu ve ekibi · LoRA ön baskısı", "https://arxiv.org/abs/2106.09685"],
      ["LoRA · Matrisler ve deneyler", "https://arxiv.org/pdf/2106.09685"],
    ],
  },
];
