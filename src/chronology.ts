// IDs are permanent storage keys. A period dates a milestone, not every exercise in it.
const span = (first: number, last: number) =>
  Array.from({ length: last - first + 1 }, (_, i) => first + i);
import { visits } from "./journey";
import { historyLessons } from "./historyLessons";
type Era = readonly [string, string, string, readonly number[]];
const classic: Era[] = [
  [
    "1936",
    "Turing ve hesaplama",
    "Bir insanın kâğıt üzerinde izlediği kurallar makineye aktarılabilir mi? Turing bu soruyu bir bant, bir okuma kafası ve birkaç kuralla ele aldı. Karelerdeki 1 bir çizgi, 0 ise boşluk olsun.",
    [2, 3],
  ],
  [
    "1937",
    "Shannon ve röleler",
    "Claude Shannon, Boole cebiriyle röle devrelerini çözümleyebileceğimizi gösterdi. Bir anahtarın iki konumundan başlayıp sekiz anahtarın birlikte nasıl sayı tuttuğunu inceleyeceğiz.",
    [0, 1, 4, 5, 6, 7, 12, 13, 16, 17, 18, 19, 8, 9, 10, 11, ...span(20, 23)],
  ],
  [
    "1941–1946",
    "Programın yeri",
    "Zuse’nin Z3’ü komutları delikli filmden okudu. ENIAC’ın ilk programları kablolar ve anahtarlarla kuruluyordu. 1945 tarihli EDVAC raporunda komutları da belleğe koyma fikri tarif edildi.",
    [24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 45],
  ],
  [
    "1947",
    "Transistör",
    "Bell Labs’te geliştirilen ilk çalışan transistör, anahtarlama için yeni bir yol açtı. Deneyde göreceğin CMOS tersleyici bu fikrin daha sonraki bir uygulaması.",
    [14, 15],
  ],
  [
    "1948",
    "Manchester Baby",
    "Bellek hem sayıları hem de komutları taşıyabilirse yeni bir iş için makineyi tekrar kablolamak gerekmez. Manchester ekibi bu fikri 21 Haziran 1948’de çalışan bir programla gösterdi.",
    [44, ...span(36, 43), 46],
  ],
  [
    "1949–1951",
    "EDSAC ve Assembly",
    "Cambridge’de EDSAC’ın ilk komutları, kâğıt şeritteki simgeleri makine koduna çevirdi. Atlas-8’i kullanarak bu dönüşümü baştan kuracağız.",
    [...span(48, 71)],
  ],
  [
    "1952",
    "İlk çeviriciler",
    "Grace Hopper’ın A-0 sistemi hazır yordamları bir araya getirdi. Bundan sonraki soru, insanların yazdığı bir ifadeden işlem sırasını makinenin çıkarıp çıkaramayacağıydı.",
    [88, ...span(196, 203)],
  ],
  [
    "1957",
    "FORTRAN",
    "IBM 704 için John Backus’un ekibi, matematiksel formüllerden verimli komutlar üretmeye çalıştı. Gezegenin konumu üzerinden bir formülün tekrar tekrar hesaplanmasını izle.",
    [84, 85, ...span(184, 191)],
  ],
  [
    "1958",
    "Lisp ve veri yapıları",
    "John McCarthy’nin Lisp çalışmasında programlar da veriler de liste biçiminde ifade edilebildi. Diziler, listeler, ağaçlar ve arama yöntemlerini şimdi bu ihtiyaç çevresinde ele alacağız.",
    [76, 77, 78, 79, ...span(148, 166)],
  ],
  [
    "1959–1960",
    "COBOL",
    "Ticari yazılımda soru bir yörüngeyi hesaplamaktan farklıydı. Bir bankanın kayıtlarını başka bir makine okuduğunda kuruşlar aynı yerde kalacak mıydı?",
    [86, 87, ...span(192, 195)],
  ],
  [
    "1960",
    "ALGOL ve kapsam",
    "ALGOL 60’ın blokları programın hangi bölümünde hangi adın geçerli olduğunu ifade etmeyi kolaylaştırdı. Atlas’ın daha küçük ad tablosuyla karşılaştır.",
    [89, ...span(204, 207)],
  ],
  [
    "1961–1965",
    "CTSS ve Multics",
    "Bir kişi terminal başında düşünürken pahalı işlemci boşta kalıyordu. CTSS ve ardından Multics bir makinenin zamanını ve belleğini birçok kullanıcıya açtı.",
    [168, 169, 170, 92, 93, ...span(224, 235), 94, ...span(236, 239), 47],
  ],
  [
    "1967",
    "BCPL",
    "Martin Richards’ın BCPL dili sistem yazılımını makineler arasında taşımayı kolaylaştırdı. Sonraki B ve C dillerine giden yolu bir makine sözcüğüyle bir baytın farkı üzerinden izle.",
    [120],
  ],
  [
    "1969",
    "Space Travel ve UNIX",
    "Ken Thompson’ın Space Travel oyununu PDP-7’ye taşıması o makine için araçlar yazmasına vesile oldu. Aynı dönemde doğan UNIX’te programları ve dosyaları bir arada yönetme ihtiyacı öne çıktı.",
    [171, 80, ...span(172, 179), 95, ...span(240, 243)],
  ],
  [
    "1970",
    "ARPANET ve ilişkisel veri",
    "1969’da ARPANET’in ilk bağlantıları kuruldu. 1970’te Edgar F. Codd verileri ilişkilerle düzenlemeyi önerdi. Sonraki ağ ve veritabanı sistemlerinin iki temel problemini incele.",
    [...span(296, 299)],
  ],
  [
    "1972–1973",
    "C ve UNIX",
    "Dennis Ritchie, B’nin sözcük tabanlı yaklaşımını PDP-11 üzerinde genişletti. 1973’te UNIX çekirdeğinin büyük kısmının C ile yeniden yazılması, düşük düzeyli yazılımın taşınması için önemli bir adım oldu.",
    [72, 73, 74, 75, ...span(121, 143), 81, 82, 83, ...span(180, 183)],
  ],
  [
    "1975–1976",
    "YACC, Lex ve Make",
    "Bir dilin kurallarını her seferinde elle kodlamak ve değişen her dosyadan sonra her şeyi derlemek zahmetliydi. YACC ve Lex çözümleyici üretimine, Make ise bağımlılık takibine odaklandı.",
    [90, ...span(208, 215), 97, 167, ...span(144, 147), ...span(248, 251)],
  ],
  [
    "1980",
    "BSD ve COHERENT",
    "1978’de ilk BSD dağıtımıyla Berkeley’de UNIX üzerine yeni araçlar eklenirken Mark Williams Company UNIX uyumlu bir sistemi kendi araçlarıyla geliştirdi. Uyumlu kaynak ile aynı ikiliyi çalıştırabilme arasındaki fark burada önemli.",
    [96, ...span(244, 247)],
  ],
  [
    "1983",
    "TCP/IP ve 4.2BSD",
    "ARPANET 1983’te TCP/IP’ye geçti. Aynı yıl 4.2BSD soketlerle ağ programlamasını yaygınlaştırdı. Paket kaybından uygulamaya teslim edilen baytlara kadar yolu takip et.",
    [...span(288, 291), 104, 105, 292, 293, 294],
  ],
  [
    "1983",
    "GNU ve Amsterdam Compiler Kit",
    "Richard Stallman, GNU projesini 1983’te duyurdu. Aynı yıl yayımlanan Amsterdam Compiler Kit makalesi, birden çok dili farklı işlemcilere uyarlamanın maliyetini ele aldı.",
    [216],
  ],
  [
    "1987",
    "GCC ve hedef işlemci",
    "GNU derleyicisinin 1987’deki ilk sürümüyle birlikte kaynak koddan işlemci komutlarına uzanan adımları yeniden inceleyebiliriz.",
    [217, 219, 91],
  ],
  [
    "1987",
    "MINIX",
    "Andrew Tanenbaum, öğrencilerin kaynak kodu üzerinden inceleyebileceği küçük bir işletim sistemi geliştirdi. İlk sürümün görev dağılımını daha sonraki MINIX 3 tasarımından ayrı düşün.",
    [99, 98, ...span(252, 259)],
  ],
  [
    "1991",
    "Linux 0.01",
    "Linus Torvalds’ın 386 üzerindeki ilk deneylerinden başlayarak ekrana karakter basma, iki işi sırayla ilerletme ve diskten veri okuma sorunlarını ele alacağız.",
    [
      ...span(220, 223),
      ...span(260, 263),
      100,
      101,
      ...span(264, 271),
      ...span(276, 279),
    ],
  ],
  [
    "1992",
    "Çekirdek tartışması",
    "Tanenbaum ile Torvalds’ın tartışmasını aynı dosya isteğini iki mimaride izleyerek oku. 1993’te başlayan FreeBSD projesi de UNIX ailesinin farklı bir kolunu gösteriyor.",
    [102, ...span(284, 287)],
  ],
  [
    "1993",
    "FreeBSD",
    "Kişisel bilgisayarda birlikte geliştirilen çekirdek ve sistem araçları, dosya ve ağ hizmetlerine nasıl yansır?",
    [331],
  ],
  [
    "1997–2000",
    "Web ve SQLite",
    "1997’de HTTP/1.1 yayımlandı. Web uygulamaları istekleri taşırken veriyi düzenli saklamak da gerekiyordu. SQLite 2000’de ayrı bir veritabanı sunucusu kurmadan kayıt tutmayı kolaylaştırdı.",
    [295, 106, 107, ...span(300, 307)],
  ],
  [
    "2003–2004",
    "QEMU ve LLVM",
    "QEMU ile farklı bir işlemciyi yazılımla modellemek, LLVM ile farklı işlemcilere kod üretmek mümkün. Bir komutun üretildiği ve yürütüldüğü tarafları karşılaştır.",
    [218, ...span(280, 283)],
  ],
  [
    "2005",
    "Git",
    "Linux büyüdükçe birçok kişinin birbirinden bağımsız değişikliklerini birleştirmek başlı başına bir mühendislik sorunu oldu. Git’in nesnelerini ve geçmiş grafiğini kur.",
    [...span(108, 111), ...span(308, 319)],
  ],
  [
    "2006–2007",
    "xv6 ve KVM",
    "MIT’nin xv6 öğretim çekirdeği 2006’da x86 ile başladı. 2010’da Berkeley’de başlayan RISC-V çalışmaları, xv6’nın daha sonra taşınacağı açık bir komut seti sundu.",
    [103, 328],
  ],
  [
    "2010",
    "RISC-V",
    "Berkeley ekibi araştırma ve öğretimde kullanılabilecek açık bir komut seti tasarladı. Bu mimariyi daha sonra ona taşınan xv6 ile birlikte incele.",
    span(272, 275),
  ],
  [
    "2013",
    "Docker ve kaynaklar",
    "Konteynerler Docker’dan önce de vardı. Docker uygulamanın bağımlılıklarını birlikte paketlemeyi yaygınlaştırdı. Paylaşılan çekirdek ve kaynak sınırlarını incele.",
    [329, 330, ...span(332, 335)],
  ],
  [
    "2015",
    "Rust ve Linux",
    "Rust 1.0 2015’te yayımlandı. Linux 6.1’e ilk Rust desteği Aralık 2022’de girdi. Bir değerin kimde olduğu ve ne zaman değiştirilebildiği çekirdek kodunda neden önemli?",
    [112, 113, 114, ...span(320, 327)],
  ],
  [
    "2022",
    "Linux ve Rust",
    "Linux 6.1, Rust ile çekirdek kodu yazmak için ilk altyapıyı sundu. Donanımla etkileşim hâlâ dikkatli tasarım gerektiriyor.",
    [115],
  ],
  [
    "Bugün",
    "Atlasia OS",
    "Şimdi tarih boyunca izlediğin kararları tek makinede birleştir. Atlas-8’den Atlas-32’ye geçip kendi programını çalıştır.",
    [...span(116, 119), ...span(336, 359)],
  ],
] as const;
const additions: Era[] = historyLessons.map((l, i) => [
  l.year,
  l.title,
  l.problem,
  [360 + i],
]);
const startYear = (era: Era) => parseInt(era[0]) || Infinity;
export const eras: Era[] = [
  ...visits.map((v): Era => [v.year, v.title, v.fact, v.ids]),
  ...[...classic, ...additions].sort((a, b) => startYear(a) - startYear(b)),
];
export const chronology = eras.flatMap((e) => [...e[3]]);
