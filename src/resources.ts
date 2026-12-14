export const history =
  `1642|Pascaline|Blaise Pascal, dişlilerin bir basamaktan diğerine elde taşıdığı bir hesap makinesi geliştirdi. Aynı taşıma problemini ikili toplayıcıda izle.|8
1804|Jacquard tezgâhı|Delikli kartlar bir dokuma desenini tekrar tekrar kurmayı sağlıyordu. Delik ve dolu yüzey iki farklı durumu temsil edebilir.|0
1837|Analitik Makine|Charles Babbage hesap yapan bölümle verinin saklandığı bölümü ayıran programlanabilir bir makine tasarladı. Tasarımın tamamı o dönemde kurulmadı.|36
1843|Ada Lovelace|Lovelace, Analitik Makine üzerine notlarında Bernoulli sayılarının hesaplanması için bir işlem tablosu yayımladı.|59
1854|George Boole|Mantıksal çıkarımları cebirsel işlemlerle ifade etmek, daha sonra anahtarlama devrelerinin çözümüne temel oldu.|16
1890|Herman Hollerith|ABD nüfus sayımında kartlardaki veriler elektrikli makinelerle sayıldı. Her kayıtta aynı konumun aynı anlamı taşıması önemliydi.|86
1936|Alan Turing|Kâğıt üstündeki bant modeli, algoritmayla hesaplanabilen işlerin sınırlarını incelemeyi sağladı.|2
1937|Claude Shannon|Shannon, rölelerin açık ve kapalı durumlarını Boole cebiriyle ilişkilendirerek anahtarlama devrelerinin tasarımına bir yöntem kazandırdı.|17
1941|Z3|Konrad Zuse’nin röleli makinesi programını delikli filmden okudu.|45
1945|EDVAC raporu|John von Neumann’ın dolaşıma giren raporu komutlarla verilerin bellekte tutulduğu bir mimariyi anlattı.|45
1946|ENIAC|ENIAC kamuya tanıtıldığında programlama için anahtarlar ve kablo bağlantıları kullanılıyordu. Programlama ekibinde Jean Bartik ve Betty Holberton da yer aldı.|44
1947|Transistör|Bell Labs’te Bardeen ve Brattain’in nokta temaslı aygıtı yarı iletken elektroniğine yeni bir yol açtı.|14
1948|Manchester Baby|Williams, Kilburn ve Tootill’in ekibi 21 Haziran’da bellekte tutulan bir programı çalıştırdı.|44
1949|EDSAC|Maurice Wilkes önderliğinde Cambridge’de geliştirilen makinenin ilk komutları, kâğıt şeritten program yüklemeyi sağladı.|70
1952|A-0|Grace Hopper’ın sistemi, yordamları bir araya getiren erken bir çeviri aracıydı.|69
1957|FORTRAN|John Backus ve IBM ekibi matematiksel ifadelerden verimli makine kodu üretti.|84
1958|Lisp|John McCarthy sembolik hesaplama için listeleri merkeze aldı.|62
1959|COBOL|CODASYL’in ticari veri işleme dili, FLOW-MATIC gibi önceki çalışmalardan yararlandı.|86
1960|ALGOL 60|Blok yapısı, değişkenin geçerli olduğu bölgeyi program metninde göstermeye yardımcı oldu.|63
1964|Multics|Zaman paylaşımı, birden fazla kullanıcının programlarını ve dosyalarını birbirinden ayırmayı gerektirdi.|80
1967|BCPL|Martin Richards’ın dili sistem yazılımlarının farklı makinelere taşınmasına yardımcı oldu.|51
1969|UNIX ve Space Travel|Ken Thompson’ın Space Travel oyununu PDP-7’ye taşıması, o makine için araçlar geliştirmesine vesile oldu. Aynı dönemde UNIX’in ilk dosya sistemi şekillendi.|80
1970|İlişkisel model|Edgar F. Codd tablolar arasındaki ilişkileri matematiksel olarak tanımladı.|296
1972|C|Dennis Ritchie, B dilini PDP-11 üzerinde geliştirirken tür sistemini genişletti. 1973’te UNIX çekirdeğinin büyük kısmı C ile yeniden yazıldı.|72
1976|Make|Stuart Feldman, bir dosya değişince bağımlı hedefleri yeniden derlemeyi otomatikleştirdi.|97
1978|BSD|Berkeley’deki ilk dağıtım UNIX için ek araçlar sundu. 1983’te 4.2BSD ile soket arayüzü yaygınlaştı.|104
1980|COHERENT|Mark Williams Company’nin UNIX uyumlu sistemi derleyici, bağlayıcı ve sistem araçlarını bir arada sundu.|96
1983|GNU|Richard Stallman özgür bir UNIX uyumlu sistem kurma hedefini duyurdu. GCC’nin ilk sürümü 1987’de yayımlandı.|88
1987|MINIX|Andrew Tanenbaum’un öğretim sistemi, kaynak kodu üzerinden süreçler ve mesajlaşmayı inceleme olanağı verdi.|98
1991|Linux|Linus Torvalds’ın 386 için geliştirdiği çekirdeğin ilk sürümünde zamanlama, terminal ve disk kodları bulunuyordu.|100
1992|Çekirdek tartışması|Tanenbaum ile Torvalds mikroçekirdek, taşınabilirlik ve donanım tercihlerinin maliyetlerini tartıştı.|102
1993|FreeBSD|BSD geleneği kişisel bilgisayarlarda bütünleşik bir işletim sistemi geliştirmeyi sürdürdü.|102
2000|SQLite|Uygulama içinde çalışan bir veritabanı motoru, ayrı sunucu kurmadan sorgu çalıştırmayı sağladı.|107
2005|Git|Linux geliştirmesinde dağıtık sürüm takibi için içerik adreslemeli nesneler kullanıldı.|108
2006|xv6|MIT, UNIX’in temel fikirlerini küçük bir eğitim çekirdeğiyle yeniden anlattı. Daha sonra RISC-V’ye taşındı.|103
2010|RISC-V|Berkeley’de geliştirilmeye başlanan açık komut seti, mimari araştırmaları için ortak bir temel sundu.|50
2013|Docker|Konteyner görüntüleri uygulamanın çalışma ortamıyla birlikte taşınmasını kolaylaştırdı.|103
2015|Rust 1.0|Sahiplik kuralları bellek ömrüne ilişkin birçok hatanın derleme sırasında yakalanmasını sağladı.|112
2022|Linux 6.1|Çekirdek kaynak ağacına Rust için ilk destek eklendi.|115`
    .split("\n")
    .map((s) => s.split("|"));
export const terms = `Adres|Bir bellek konumunu seçen sayı.
ALU|Arithmetic Logic Unit. Yazmaçlardan gelen girdilerle hesap yapan ve mantık işlemlerini yürüten birim.
Assembler|Etiketleri çözüp sembolik komutları makine koduna dönüştüren araç.
Bayrak|Son işlemin sıfır veya taşma gibi bir özelliğini saklayan bit.
Bayt|Atlas-8 üzerinde sekiz bitlik veri birimi.
Bit|İki olası durumdan birini tutan bilgi birimi.
Çekirdek|Programlara işlemci zamanı ve bellek gibi kaynakları dağıtan sistem yazılımı.
Derleyici|Bir kaynak dildeki programı hedef dile çeviren yazılım.
Flip-flop|Saat kenarında bir bit yakalayıp saklayan devre.
Geri besleme|Bir devrenin çıkışını yeniden girişinde kullanması.
IR|Instruction Register. Yürütülen komutun işlem kodunu tutar.
Kesme|Bir olayı işlemek için normal yürütme akışının geçici olarak değişmesi.
Little-endian|Çok baytlı değerin en düşük anlamlı baytının en küçük adrese yerleştirilmesi.
Opcode|İşlemcinin hangi işlemi yapacağını bildiren kod.
Operand|Komutun üzerinde çalıştığı değer veya yer bilgisi.
Önbellek|Yakın zamanda veya sık kullanılan verilerin hızlı kopyalarını saklayan alan.
PC|Program Counter. Sırada okunacak komutun adresi.
RAM|Konumlar arasında sırayla ilerlemeden seçilen adrese erişilebilen bellek.
ROM|Normal kullanım sırasında yazmaya kapalı bellek.
SP|Stack Pointer. Yığındaki konumu gösteren yazmaç.
Taşıma|Bir sütunun kapasitesini aşan toplamdan soldaki sütuna aktarılan bit.
Taşma|İşaretli işlemin matematiksel sonucu gösterilebilir aralığın dışına çıktığında oluşur.
Yazmaç|Register. İşlemcinin hızlı erişebildiği küçük veri deposu.
Yığın|Stack. Son eklenenin önce çıkarıldığı veri yapısı.`
  .split("\n")
  .map((s) => s.split("|"));
import additions from "./terms.txt?raw";
terms.push(
  ...additions
    .trim()
    .split("\n")
    .map((s) => s.split("|")),
);
terms.sort(([a], [b]) => a.localeCompare(b, "tr"));
export const sources = [
  ["MIT · xv6 dersleri ve kod rehberi", "pdos.csail.mit.edu/6.S081/"],
  ["MINIX · Kaynak arşivi", "www.minix3.org/previous-versions/"],
  [
    "UNIX arşivi · COHERENT",
    "www.tuhs.org/Archive/Distributions/Other/Coherent/",
  ],
  ["GNU Make · Bağımlılıklar", "www.gnu.org/software/make/manual/"],
  ["GNU GCC · Derleyici belgeleri", "gcc.gnu.org/onlinedocs/"],
  ["Linux · Rust rehberi", "docs.kernel.org/rust/"],
  ["PostgreSQL · WAL", "www.postgresql.org/docs/current/wal-intro.html"],
  ["TCP · RFC 9293", "www.rfc-editor.org/rfc/rfc9293.html"],
  ["RISC-V · Komut seti", "docs.riscv.org/"],
  ["Crafting Interpreters · Dil tasarımı", "craftinginterpreters.com/"],
  ["Nand2Tetris · Mantık, mimari ve assembler", "www.nand2tetris.org/course"],
  [
    "Computer History Museum · Zaman çizelgesi",
    "www.computerhistory.org/timeline/",
  ],
  [
    "C dilinin gelişimi · Dennis Ritchie",
    "www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html",
  ],
  [
    "UNIX tarihi · Dennis Ritchie",
    "www.nokia.com/bell-labs/about/dennis-m-ritchie/hist.html",
  ],
  ["Operating Systems: Three Easy Pieces", "pages.cs.wisc.edu/~remzi/OSTEP/"],
  ["Linux arşivi", "www.kernel.org/pub/linux/kernel/Historic/"],
  ["MIT xv6", "github.com/mit-pdos/xv6-riscv"],
  ["Pro Git", "git-scm.com/book/en/v2"],
  ["Rust", "doc.rust-lang.org/book/"],
  ["SQLite", "www.sqlite.org/arch.html"],
  ["LLVM", "llvm.org/docs/tutorial/"],
]
  .map(
    ([t, url]) =>
      `<a class="row" href="https://${url}" target="_blank" rel="noopener">${t} ↗</a>`,
  )
  .join("");
