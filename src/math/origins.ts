import type { Topic, Source } from "./model";
import {
  label,
  dots,
  circle,
  box,
  line,
  ink,
  red,
  blue,
  teal,
  pale,
  gold,
  cream,
} from "./draw";
const clay: Source = [
  "Teksas Üniversitesi · D. Schmandt-Besserat, kil sayaçlar ve yazı",
  "https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/",
];
const tablet: Source = [
  "The Met · Arpa dağıtım tableti",
  "https://www.metmuseum.org/art/collection/search/329081",
];
// Dates belong to the objects. Exercises are modern reconstructions only.
const early = {
  year: -8000,
  when: "Yaklaşık MÖ 8000 · Kil parçaları",
  sources: [clay],
  level: 1 as const,
};
const envelope = {
  year: -3500,
  when: "Yaklaşık MÖ 3500 · Kil zarflar",
  sources: [clay],
  level: 1 as const,
};
const marks = {
  year: -3200,
  when: "Yaklaşık MÖ 3200 · Kil tabletler",
  sources: [clay, tablet],
  level: 1 as const,
};
const words = [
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
function bead(x: number, y: number, c = teal) {
  return circle(x, y, 17, c, ink, 1.6) + circle(x - 5, y - 5, 4, "#ffffff66");
}
const row = (n: number, y: number, c = teal) =>
  dots(n, (i) => bead(240 + (i - (n - 1) / 2) * 46, y, c));
export const origins: Topic[] = [
  {
    ...early,
    id: "kil-bir",
    title: "Bir tane ne demek?",
    link: 391,
    ask: "Önünde boş bir kâse var. İçine tek bir top koyarsan ne görürsün?",
    history:
      "Yakın Doğu’da bulunan eski kil parçaları arasında küçük toplar var. Kil, suyla yumuşayıp şekil alan bir topraktır. Bu topları kullanarak bugün nasıl saydığımızı deneyelim.",
    idea: "Bir top seç. Yanına başka top koyma. Buna bir tane diyoruz. Bir tane gördüğümüzde bugün 1 yazıyoruz. Boş kâsede hiç top yok. Buna sıfır diyoruz ve 0 yazıyoruz.",
    worked: [
      "Kâseye bak. Boşsa “yok” de.",
      "Artı işaretine (+) dokun. Bir top geldi. Parmağınla onu göster ve “bir” de.",
      "Eksi işaretine (−) dokun. O top gitti. Kâse yine boş.",
    ],
    lab: {
      knob: "Kâsedeki top",
      min: 0,
      max: 1,
      start: 0,
      try: "Artı (+) top getirir. Eksi (−) topu götürür. İkisini de dene.",
      run: (n) => ({
        result: n ? "Bir tane · 1" : "Hiç yok · 0",
        why: n
          ? "Tek bir top var. Yanında başka top görünmüyor."
          : "Top gittiğinde kâse yerinde durur. Saydığımız şey top.",
        art:
          circle(143, 99, 82, pale, ink, 4) +
          circle(143, 99, 69, cream, ink) +
          (n ? bead(143, 99) : "") +
          label(340, 109, n, ink, 82) +
          label(340, 157, words[n], teal, 23),
      }),
    },
    explore: [
      [
        0,
        "Büyük yuvarlak kâseye bak. İçinde hiç top yok. Yanındaki işareti “sıfır” diye oku.",
      ],
      [
        1,
        "Kâsenin ortasında yeşil bir top belirdi. Parmağınla topu gösterip “bir” de.",
      ],
      [
        0,
        "Top gitti. Kâse hâlâ orada. Yalnız topları saydığımız için yine “sıfır” diyoruz.",
      ],
    ],
    terms: [
      ["Kâse", "İçine bir şey koyabildiğin küçük, çukur kap.", "bowl"],
      ["Boş", "İçinde bir şey yok.", "empty"],
      ["0", "Sıfır. Hiç top yokken böyle yazıyoruz.", "zero"],
      ["1", "Bir. Kâsede tek bir top varken böyle yazıyoruz.", "one"],
    ],
    uses: "Bir lambanın yanıp yanmadığını ayırmak için de iki işaret yeter. Sonra bir makinede bu iki işareti kullanacağız.",
  },
  {
    ...early,
    id: "kil-ses",
    title: "Her topa bir ses",
    link: 391,
    ask: "Bir avuç topu arkadaşına tek tek vereceksin. Her seferinde hangi sözü söylersin?",
    history:
      "Kil parçalarıyla mal sayıldığı düşünülüyor. O insanların sayarken hangi sesleri çıkardığını bilmiyoruz. Biz bugün kullandığımız Türkçe adlarla oynayacağız.",
    idea: "Her defasında yeni bir top göster ve sıradaki sözü söyle. Bir, iki, üç, dört, beş. En son söylediğin söz hepsinin birlikte kaç tane olduğunu anlatır.",
    worked: [
      "Bir top göster ve “bir” de. Bir böyle yazılır → 1.",
      "Yanına bir top daha koy. Yeni topu göster ve “iki” de. İki böyle yazılır → 2.",
      "Bir tane daha ekleyince üç (3), sonra dört (4), sonra beş (5) olur.",
      "Baştan sayarken bir topu iki kere gösterme. Hiçbir topu da atlama.",
    ],
    lab: {
      knob: "Toplar",
      min: 1,
      max: 5,
      start: 1,
      try: "Artıya basınca gelen son topun altındaki adı söyle. Eksiye basınca hangi ad geri geliyor?",
      run: (n) => ({
        result: n + " · " + words[n],
        why:
          "Her topa sırada bir yer verdik. En son “" +
          words[n] +
          "” dedin. Hepsi bu kadar.",
        art: dots(n, (i) => {
          const x = 68 + i * 86;
          return (
            bead(x, 61, i === n - 1 ? red : teal) +
            label(x, 124, i + 1, ink, 28) +
            label(x, 158, words[i + 1], ink, 18)
          );
        }),
      }),
    },
    explore: [
      [
        1,
        "Turuncu topun altında bir yazıyor. Topu parmağınla gösterip “bir” de.",
      ],
      [
        2,
        "İlk top yeşil oldu. Yeni top turuncu. Önce yeşili, sonra turuncuyu göster. Bir, iki.",
      ],
      [
        3,
        "Yeni gelen top yine turuncu. Şimdi baştan say. Bir, iki, üç. Son sözün, bütün topların kaç tane olduğunu anlatır.",
      ],
    ],
    terms: [
      [
        "Saymak",
        "Her topu bir kez gösterip bir, iki, üç diye sırayla söylemek.",
        "count",
      ],
      [
        "Son",
        "Sırada kendisinden sonra başka top olmayan. Resimde turuncu top.",
        "last",
      ],
    ],
    uses: "Bir bilgisayarın bir resmi kaç kere gösterdiğini bulurken de her yeni gösterim için bir adım atacağız.",
  },
  {
    ...early,
    id: "kil-on",
    title: "İki elin parmakları",
    link: 396,
    history:
      "Bazı eski kil parçaları farklı miktarları temsil etmiş olabilir. Şimdi iki elimizi kullanarak miktarları akılda tutmayı deneyelim. Bu hareketleri o günlerin insanlarına atfetmiyoruz.",
    ask: "Bir elindeki parmaklar bitti. Saymaya nasıl devam edersin?",
    idea: "Bir elinde beş parmak var. Beşten sonra öteki ele geç ve sırayla altı, yedi, sekiz, dokuz, on de. Onu yazmak için yan yana iki işaret kullanırız. Önce 1, sonra 0. Birlikte 10 diye yazılır.",
    worked: [
      "Beş topu sol sıraya diz ve “beş” de.",
      "Sağ sıraya bir top koy. Altı (6) oldu.",
      "Sağ sırayı doldururken yedi (7), sekiz (8), dokuz (9), on (10) de.",
      "Son topu kaldır. Sağda bir boş yer kalır. Dokuz top görürsün.",
    ],
    lab: {
      knob: "Toplar",
      min: 5,
      max: 10,
      start: 5,
      try: "Sağdaki boş yerleri birer birer doldur. Her top geldiğinde yeni adı söyle.",
      run: (n) => ({
        result: words[n] + " · " + n,
        why:
          "Solda beş, sağda " +
          words[n - 5] +
          " top var. İki sırada birlikte " +
          words[n] +
          " top görüyorsun.",
        art:
          dots(10, (i) => {
            const x = 40 + 42 * i + (i >= 5 ? 20 : 0);
            return i < n
              ? bead(x, 87, i < 5 ? teal : blue) + label(x, 137, i + 1)
              : circle(x, 87, 17, pale, ink);
          }) + line(239, 45, 239, 155, ink, 2),
      }),
    },
    explore: [
      [
        5,
        "Yeşil topların her biri için bir parmağını aç. Bir elin doldu. Çizginin öte yanındaki boş yerleri sayma.",
      ],
      [
        6,
        "Çizginin yanında mavi bir top var. Öteki elinden bir parmak daha aç. Beşten sonra altı geliyor.",
      ],
      [
        10,
        "Mavi topları gösterirken altı, yedi, sekiz, dokuz, on de. İki elinin bütün parmaklarını açtın.",
      ],
    ],
    terms: [
      [
        "Beş",
        "Bir elini açınca saydığın parmakların hepsi. 5 yazılır.",
        "five",
      ],
      [
        "On",
        "Beş parmağın yanına beş parmak daha koyunca ulaştığın sayı. 10 yazılır.",
        "ten",
      ],
    ],
    uses: "Her defasında bütün topları baştan saymak yerine dolu sıranın beş olduğunu hatırlayabilirsin. Birazdan bu kısaltma işimize yarayacak.",
  },
  {
    ...envelope,
    id: "kil-gelen",
    title: "Bir top gelince ne değişir?",
    link: 392,
    history:
      "Eski kil zarfların içine parçalar kondu. Dışarıya da izleri basılabiliyordu. Deneyimizde zarfı kapatmadan önce bir parça daha koyuyoruz.",
    ask: "İçeride iki top var. Bir tane daha gelirken yeniden en baştan saymak zorunda mısın?",
    idea: "Bir tane geldiğinde sayma sırasında bir adım ileri git. İkiden sonra üç gelir. Gelene “ekle” demek için + işaretini kullanırız. İki tarafta da aynı miktar varsa araya = işaretini koyarız.",
    worked: [
      "İki top için 2 yaz. Bir tane gelecekse + 1 yaz.",
      "İki, sonra üç. Topları say ve sonucu 3 diye yaz.",
      "2 + 1 = 3. “İkiyle biri birleştirince üç eder” diye oku.",
    ],
    lab: {
      knob: "Başlangıçta",
      min: 0,
      max: 8,
      start: 2,
      try: "Üstteki topları say. Altta bir top daha var. Alttaki sıra hangi sayıya ulaşıyor?",
      run: (n) => ({
        result: n + " + 1 = " + (n + 1),
        why:
          "Üstte " +
          words[n] +
          " top var. Altta yanlarına bir turuncu top eklendi. Şimdi " +
          words[n + 1] +
          " oldu.",
        art:
          dots(n, (i) => bead(55 + i * 46, 52) + bead(55 + i * 46, 146)) +
          bead(55 + n * 46, 146, red),
      }),
    },
    explore: [
      [
        0,
        "Yukarıda hiç top yok. Aşağıda yalnız yeni gelen turuncu top var. Sıfıra bir ekleyince bir olur.",
      ],
      [
        1,
        "Yeşil topun altına bak. Alt sırada onun yanına bir turuncu top geldi. Bir ile bir, iki eder.",
      ],
      [
        2,
        "Yeşil topları say. Bir, iki. Alt sıradaki turuncu topa geçince üç diyorsun. İkiye bir ekledik.",
      ],
    ],
    terms: [
      ["Ekle", "Elindekilerin yanına yeni bir şey koy.", "add"],
      ["+", "Artı. 2 + 1 yazısını “ikiye bir ekle” diye oku.", "plus sign"],
      [
        "=",
        "Eşittir. İşaretin iki yanında yazanlar aynı miktarı anlatır. İkiyle bir, üç eder.",
        "equals sign",
      ],
    ],
    uses: "Bir sayacı her dokunuşta bir artırarak oyunda kaç kere dokunduğunu hatırlatabilirsin.",
  },
  {
    ...envelope,
    id: "kil-giden",
    title: "Bir top gidince ne değişir?",
    link: 392,
    history:
      "İzleri olan kapalı bir kil zarfın dışına bakarak içerideki topları düşün. Burada eski bir kaydı sayma alıştırmasına dönüştürüyoruz.",
    ask: "Üç topun var. Birini arkadaşına verdin. Elinde kaç tane kaldı?",
    idea: "Bir tane gittiğinde sayma sırasında bir adım geri dön. Gideni göstermek için − işaretini kullanırız. “Üçten bir çıktı” diye okumak için 3 − 1 yazarız.",
    worked: [
      "Üç topu önüne koy. Birini arkadaşına ver.",
      "Geriye iki top kaldı. 3 − 1 = 2 yaz.",
      "Birini daha ver, tek top kalsın. Sonuncuyu da ver. Boş elde sıfır top vardır.",
    ],
    lab: {
      knob: "Başlangıçta",
      min: 1,
      max: 9,
      start: 3,
      try: "İlk sıranın son topunu alıyoruz. Başında tek bir top olunca alt sırada ne kalır?",
      run: (n) => ({
        result: n + " − 1 = " + (n - 1),
        why:
          "Verdiğin topun yeri boş. " +
          (n === 1
            ? "Başka topun kalmadı."
            : "Sana " + words[n - 1] + " top kaldı."),
        art: dots(
          n,
          (i) =>
            bead(55 + i * 46, 52) +
            (i === n - 1
              ? circle(55 + i * 46, 146, 17, pale, red)
              : bead(55 + i * 46, 146)),
        ),
      }),
    },
    explore: [
      [
        3,
        "Yukarıda üç top var. Alt sırada son topun yeri boş. Üçten bir geri gidince iki kalır.",
      ],
      [
        2,
        "Bu kez başta iki top vardı. Altta bir boş yuva ve bir top görüyorsun. İkiden bir çıkınca bir kalır.",
      ],
      [
        1,
        "Başta tek top vardı. Onu da verince alttaki tek yuva boş kaldı. Birden bir çıkınca sıfır kalır.",
      ],
    ],
    terms: [
      ["Çıkar", "Elindekilerden bir kısmını ya da hepsini ayır.", "subtract"],
      ["−", "Eksi. 3 − 1 yazısını “üçten bir çıkar” diye oku.", "minus sign"],
      ["Kalan", "Topu verdikten sonra elinde kaç top olduğu.", "amount left"],
    ],
    uses: "Bir makinenin her adımda bir azaltıp sıfırda durmasını sağlayabiliriz. Böylece daha başlamadan kaç adım atacağını biliriz.",
  },
  {
    ...marks,
    id: "kil-grup",
    title: "Aynı miktarı yeniden koy",
    link: 402,
    history:
      "Kil tabletler üzerindeki izler malları kaydetmeye yaradı. Deneyde her sıraya aynı sayıda iz basıyoruz. Yazdığımız × işareti günümüzden.",
    ask: "Her sırada iki top varsa üç sıra için kaç top gerekir?",
    idea: "Her sıraya aynı sayıda top koy. Hepsini bir kerede anlatmak için önce sıra sayısını, sonra × işaretini, sonra sıradaki top sayısını yaz. “Üç kere iki” demek “iki, iki, bir iki daha” demektir.",
    worked: [
      "İlk sıraya iki top koy. İkinci sıraya da iki koy. İkiyle iki toplam dört eder.",
      "Bir sıra daha koyunca dörtle iki, altı eder.",
      "2 + 2 + 2 = 6 yerine 3 × 2 = 6 yazabilirsin. Buna çarpma diyoruz.",
    ],
    lab: {
      knob: "Sıra sayısı",
      min: 1,
      max: 5,
      start: 2,
      try: "Bir sıra daha koy. Sıra sayısı bir arttı. Top sayısı kaç arttı?",
      run: (n) => ({
        result: n + " × 2 = " + n * 2,
        why: "Her sırada iki top olduğu için her yeni sıra iki top daha getirir.",
        art: dots(
          n,
          (i) =>
            bead(183, 24 + i * 38) +
            bead(236, 24 + i * 38) +
            label(309, 31 + i * 38, 2 * (i + 1), ink, 20),
        ),
      }),
    },
    explore: [
      [
        1,
        "Parmağını soldaki toptan yanındaki topa götür. Bir sırada iki top var. Yanlarına 2 yazdık.",
      ],
      [
        2,
        "Yeni sırada iki top daha var. İlk iki toptan sonra üç, dört diye say. İki kere iki, dört eder.",
      ],
      [
        3,
        "En alttaki ikiliyle birlikte altı top oldu. Her sıranın yanındaki sayı, o sıraya kadar kaç top biriktiğini gösterir.",
      ],
    ],
    terms: [
      ["Sıra", "Burada yan yana duran toplar.", "row"],
      [
        "İkişer",
        "Her sıraya aynı sayıda, tam iki top koyuyoruz.",
        "two per row",
      ],
      [
        "×",
        "Çarpı. 3 × 2 yazısını “üç kere iki” diye oku. Her birinde iki top olan üç sırayı anlatıyor.",
        "multiplication sign",
      ],
    ],
    uses: "Bir resmin tüm küçük renk noktalarını sayarken de satır sayısıyla her satırdaki nokta sayısını çarparız.",
  },
  {
    ...marks,
    id: "kil-pay",
    title: "Sırayla paylaştır",
    link: 402,
    history:
      "Kil tabletlerde yiyecek dağıtımı da kaydedilirdi. Biz iki arkadaşın eşit pay alması için toplarla deneme yapacağız.",
    ask: "İki arkadaş her seferinde birer top alırsa altı top nasıl biter?",
    idea: "Önce birine, sonra ötekine bir top ver. İkisi de alınca bir tur biter. Her birine aynı miktarı vermeye eşit paylaştırma denir. Paylaştırmayı göstermek için ÷ işaretini kullanabiliriz.",
    worked: [
      "Altı topu önüne koy. Birer tane ver. Dört tane kaldı.",
      "Birer tane daha ver. İki top kaldı. Son turda onları da ver.",
      "Her arkadaşta üç top var. Altıyı iki eşit paya böldük. 6 ÷ 2 = 3.",
    ],
    lab: {
      knob: "Dağıtılan tur",
      min: 0,
      max: 3,
      start: 1,
      try: "Artıya basarak iki arkadaşa da birer top ver. Ortada top kalmayana kadar sürdür.",
      run: (n) => ({
        result: "Kalan " + (6 - 2 * n) + " · Her birinde " + n,
        why:
          n === 3
            ? "Bütün topları verdin. Arkadaşların payları aynı."
            : "Ortadan iki top daha alırsan ikisine de birer tane verebilirsin.",
        art:
          row(6 - 2 * n, 39, red) +
          box(19, 88, 208, 94, pale, 18) +
          box(253, 88, 208, 94, pale, 18) +
          dots(n, (i) => bead(65 + 56 * i, 135) + bead(299 + 56 * i, 135)),
      }),
    },
    explore: [
      [
        0,
        "Altı turuncu top yukarıda bekliyor. Alttaki her kutu bir arkadaşın. Kutular boş, dağıtım başlamadı.",
      ],
      [
        1,
        "Bir top sol kutuya, bir top sağ kutuya gitti. Şimdi yukarıda dört top var. İki arkadaş da birer top aldı.",
      ],
      [
        3,
        "İki tur daha geçti. Yukarıda top kalmadı. Soldaki üç topu sağdaki üç topla eşle. İki arkadaş da aynı payı aldı.",
      ],
    ],
    terms: [
      [
        "Tur",
        "Önce bir arkadaşına, sonra ötekine bir top verdiğinde bir tur biter.",
        "round",
      ],
      ["Pay", "Dağıtınca bir arkadaşa düşen toplar.", "share"],
      [
        "÷",
        "Bölü. 6 ÷ 2 işlemiyle altı topu iki kişiye eşit dağıtınca birine kaç top düştüğünü bulursun.",
        "division sign",
      ],
    ],
    uses: "Bir işi iki kişiye bölmeyi denedik. Makinede de benzer işleri iki ayrı parçaya paylaştırabiliriz.",
  },
  {
    ...marks,
    id: "kil-kare",
    title: "Köşeler, kenarlar ve kareler",
    link: 389,
    history:
      "Eski kil parçalarda yuvarlak ve köşeli biçimler görülür. Bir biçimin izini kilin üstüne bastığını düşün. Şimdi bu izi küçük karelerle kaplayacağız.",
    ask: "Yere dizdiğin karolarla her yanı aynı uzunlukta bir kare yapabilir misin?",
    idea: "Bir çizginin yön değiştirdiği sivri yere burada köşe diyelim. İki komşu köşe arasındaki düz bölüm kenardır. Karede dört eşit kenar var. Her köşe bir kitabın köşesi gibi tam çeyrek dönüyor. Böyle dönüşe dik açı denir.",
    worked: [
      "Yan yana iki küçük kare koy. Altlarına bir sıra daha koy.",
      "Dışarıdan bak. Her kenarı iki küçük kare boyunda olan büyük bir kare çıktı.",
      "İki sırada ikişer tane var. 2 × 2 = 4 küçük kare kapladığın yeri gösterir. Bu ölçüye alan deriz.",
    ],
    lab: {
      knob: "Bir kenardaki kare",
      min: 1,
      max: 5,
      start: 2,
      try: "Bir kenardaki kareyi artır. Alta bir sıra, yana bir sütun geldiğini gör.",
      run: (n) => {
        const w = 154 / n;
        return {
          result: n + " × " + n + " = " + n * n + " küçük kare",
          why: "Yatay dizilmiş kareler bir sıra, dikey dizilmiş olanlar bir sütun oluşturur. İki yönde de sayı aynı.",
          art: dots(n, (i) =>
            dots(n, (j) =>
              box(
                163 + i * w,
                22 + j * w,
                w,
                w,
                i === n - 1 || j === n - 1 ? gold : "#addac8",
                0,
                ink,
              ),
            ),
          ),
        };
      },
    },
    explore: [
      [
        1,
        "Sarı karenin kenarlarını parmağınla izle. Her köşede yön değiştir. Dört kenarı izleyince başladığın yere dönersin.",
      ],
      [
        2,
        "Yeşil karenin yanına ve altına birer sarı kare geldi. Sağ alttaki köşeyi de doldurunca dört küçük kare oldu.",
      ],
      [
        3,
        "Yeşil bölümde dört kare var. Sağdaki üç sarı kareyi ve alttaki iki sarı kareyi ekle. Köşeyi bir kez sayınca dokuz eder.",
      ],
    ],
    terms: [
      [
        "Kenar",
        "Karenin bir köşesinden hemen yanındaki köşeye uzanan düz çizgi.",
        "side",
      ],
      ["Köşe", "Karenin iki kenarının buluştuğu yer.", "corner"],
      ["Sütun", "Üst üste dizilen kareler.", "column"],
      [
        "Alan",
        "Bir şeklin kapladığı yerin ölçüsü. Burada kaç küçük kareyle dolduğunu sayıyoruz.",
        "area",
      ],
    ],
    uses: "Ekranda gördüğün bir şekil küçük renkli karelerden oluşabilir. Bu karelerin her birine piksel denir.",
  },
];
