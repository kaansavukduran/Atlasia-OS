import { additions, stageNames } from "./journey";
import { guided } from "./advanced";
import { sample } from "./machine";
export const stages = [
  "Dijital mantık",
  "Bilgisayar mimarisi",
  "Assembly ve makine dili",
  "C programlama",
  "Veri yapıları ve algoritmalar",
  "UNIX ve terminal",
  "FORTRAN ve COBOL",
  "Programlama dilleri ve derleyiciler",
  "İşletim sistemi teorisi",
  "COHERENT ve MINIX",
  "Linux ve xv6",
  "Ağlar ve veritabanları",
  "Git ve sürüm kontrolü",
  "Rust ve modern sistemler",
  "Atlasia OS geliştirme",
  "Mekanik hesaplama ve kartlar",
  "Bilgisayar tasarımları",
  ...stageNames,
];
export const modules = [
  "Bilgi ve hesaplama",
  "Sayı sistemleri",
  "Sayıların temsili",
  "Elektronik temelleri",
  "Mantık kapıları",
  "Aritmetik devreler",
  "Belleğin doğuşu",
  "Yazmaçlar",
  "Bellek düzeni",
  "İşlemci",
  "Komut döngüsü",
  "Mimari gelişim",
  "Makine kodu",
  "Adresleme",
  "Dallanma",
  "Yığın ve fonksiyonlar",
  "Giriş ve çıkış",
  "Araç zinciri",
];
const data = `Bit ve bayt|bits|42|Bir bilgisayarın içindeki her şey, bir fotoğraftan bu cümleye kadar, yalnızca iki değerle temsil edilir. Bu değerler **0** ve **1**’dir.|Bit nedir?|Bir lambanın kapalı ve açık olduğunu düşün. Bu iki durumdan hangisinde olduğunu tek bir **bit** ile gösterebilirsin. Kapalı için 0, açık için 1 kullanalım.|Sekiz bit bir araya geldiğinde bir **bayt** (byte) oluşur. Her bit kendi başına değişebilir. Böylece bir bayt 256 farklı düzen alabilir.|Devredeki bitlere tıkla. Bir biti açıp kapattığında sayının nasıl değiştiğini gözlemle.
Bilgisayar ne hesaplar?|bits|65|Bir hesap makinesi 65 gösterir. Bir metin düzenleyicisi ise aynı baytı A harfi olarak gösterebilir. Bellekteki iz aynıdır.|Veriye anlam vermek|ASCII tablosunda büyük A harfinin kodu 65, B’nin kodu 66’dır. Renk kanalı olarak yorumlandığında 65, düşük bir parlaklık da olabilir.|Bir program önce verinin hangi kurala göre okunacağını belirler. Toplama komutu sayıları, metin gösterimi karakterleri anlamlı kılar.|En sağdaki 1’i kapatıp hemen solundaki biti aç. 66 değerinin harf karşılığına bak.
Turing’in kâğıt makinesi|tape|7|1936’da Alan Turing, hesap yapmanın ne demek olduğunu anlatmak için karelere bölünmüş bir bant düşündü. Her karede tek bir simge var.|Oku, yaz, ilerle|Bu örnekte kafa soldan başlıyor. 1 görünce sağa gidiyor. İlk 0’ı görünce yerine 1 yazıp duruyor. Üç tane 1 böylece dört tane oluyor.|Bu, çetele gösteriminde bir eklemedir. Turing’in ideal bandı gerektiği kadar uzar. Buradaki sekiz kareli model, sınırda durur.|Adım düğmesini dört kez kullan. Hangi adımda bandın gerçekten değiştiğini izle.
Durum ve algoritma|tape|3|Bir tarifin ortasında nerede kaldığını bilmen gerekir. Makine de sıradaki işlemi seçerken hem okuduğu simgeye hem içinde olduğu duruma bakar.|Sonlu kurallar|Tarama ve durma iki ayrı durumdur. Tarama sırasında 1, kafayı ilerletir. 0, yeni bir çizgi ekler ve durma durumuna geçirir.|Bir programın durup durmayacağını her olası girdi için belirleyen genel bir algoritma yoktur. Bu özel örnekte ise sınırın nerede olduğunu biliyoruz.|Araya bir 0 yerleştir. Tarayıcının sonraki 1’lere ulaşmadan durduğunu gör.
Basamakların ağırlığı|bits|42|42 yazdığında soldaki 4, dört onluk anlamına gelir. Bir simgenin sayıya katkısı bulunduğu basamağa bağlıdır.|Taban fikri|Onluk yazımda sağdan sola 1, 10 ve 100 gelir. İkilik yazımda her adımda iki katına çıkarız. İlk dört ağırlık 1, 2, 4 ve 8’dir.|42 için 32, 8 ve 2 ağırlıklarını topluyoruz. Geri kalan yerlerdeki sıfırlar, basamakların konumunu korur.|32 ağırlığını kapat. Geriye 8 + 2 kalır.
İkili sayıları okumak|bits|13|İki simge yeterliyse dokuzdan sonraki sayı nasıl yazılır? İkilik sistemde yeni basamağa çok daha erken geçeriz.|Birden sonra 10|1’e bir ekleyince sağ basamak sıfırlanır ve soluna 1 yazılır. İkilik 10, onluk 2 demektir. 11 ise 2 + 1 eder.|1101 dizisini soldan sağa okurken birikmiş toplamı ikiyle çarpıp yeni biti ekleyebilirsin. Ara sonuçlar 1, 3, 6 ve 13 olur.|13’ün en sağ bitini kapat. Birler basamağı kapalıyken bütün sonuçlar çifttir.
Bir bayta ne sığar?|bits|255|Bir bit iki, iki bit dört, üç bit sekiz olasılık verir. Yeni bir bit her eski olasılığın iki farklı sürümünü yaratır.|Kapasite ve en büyük değer|Sekiz bit 2⁸ = 256 olasılık sunar. Saymaya sıfırdan başladığımız için işaretsiz en büyük değer 255’tir.|1 KiB, 1024 bayttır. 1 kB ise 1000 baytı belirtir. Dosya boyutlarını karşılaştırırken birimlere dikkat et.|Bütün bitleri kapat ve yeniden aç. Alt ve üst sınırları karşılaştır.
Onaltılık gösterim|bits|175|Uzun bit dizilerinde bir sıfırı gözden kaçırmak kolaydır. Dört biti tek simgeyle yazarsak adresler kısalır.|Dörderli gruplama|Onaltılık sistem 0–9’dan sonra A, B, C, D, E, F kullanır. 1010 değeri A, 1111 değeri F olur. 0xAF böylece 175 eder.|Sekizlik sistemde ise üçlü gruplar vardır. 111 değeri 7 eder. UNIX izinlerinde üçer bitlik gruplar bu yüzden elverişlidir.|Alt dört biti değiştir. Üstteki onaltılık basamağın sabit kaldığını gör.
İkili toplama|alu|7,1|7’ye 1 eklemek, ikilik sistemde üç basamağı birden değiştirir. 0111 ile 0001’i sağdan başlayarak topla.|Elde nasıl ilerler?|1 + 1 sonucunda o basamağa 0 yazılır ve sola 1 taşınır. Bir sonraki 1 de aynı işlemi tekrarlar.|Üç ardışık taşıma sonunda sekizler basamağı açılır. Çıkarma için ikinci sayının tersini alıp bir ekleyerek aynı devreyi kullanabiliriz.|B’yi 2 yap. Sonucun en sağındaki bitin neden açık kaldığını incele.
İşaretli sayılar|bits|128|Sekiz bitin tüm desenlerini pozitif sayılara ayırırsak negatif sıcaklıkları saklayamayız. Desenlere yeni bir yorum verelim.|En yüksek bit|İkinin tümleyeninde sol bitin ağırlığı −128’dir. Diğer yedi bit 0 ile 127 arasında değer verir. Bu yüzden aralık −128 ile 127’dir.|10000000 işaretsiz olarak 128, işaretli olarak −128 okunur. Değişen şey okuma kuralıdır.|En sağ biti aç. İşaretli değer −127 olur.
İkinin tümleyeni|bits|5|Bir sayının toplama işlemine göre tersini arıyoruz. Sekiz bitlik sonuçta 5 ile toplandığında sıfır verecek deseni bulalım.|Ters çevir ve bir ekle|00000101 dizisinin her bitini ters çevirince 11111010 olur. Bir ekleyince 11111011 elde ederiz.|251 ile 5 toplamı 256’dır. Yalnızca alt sekiz bit saklandığında 0 kalır. Bu yüzden 251 deseni −5’i temsil edebilir.|11111011 dizisini kur ve iki yorumu karşılaştır.
Taşıma ve taşma|alu|127,1|127 + 1 sonucu bir bayta sığar. Buna rağmen işaretli bir sayaçta beklenmedik şekilde negatif görünebilir.|İki farklı uyarı|C bayrağı işaretsiz toplamdaki dokuzuncu biti gösterir. V bayrağı işaretli sonucun temsil aralığını aştığını belirtir.|127 + 1 için C kapalı, V açıktır. 255 + 1 için işaretli işlem −1 + 1 olduğundan V kapalı, C açıktır.|A’yı 255 yapıp iki bayrağın yer değiştirmesini izle.
Gerilim ve sinyal|gate|AND|Bir telin ucundaki gerilim sürekli değerler alabilir. Dijital devreler belirli aralıkları düşük veya yüksek kabul eder.|Eşikler|Gerilim iki nokta arasındaki potansiyel farkıdır. Akım yük akışıdır. Bir girişin 1 olması, akımın sayısal olarak 1 olduğu anlamına gelmez.|Bu çizimde yalnızca kararlı mantık seviyeleri gösterilir. Gerçek bir girişin iki eşik arasındaki davranışı güvenilir olmayabilir.|A girişini aç. B düşük kaldığında çıkışın neden değişmediğini incele.
Röleden transistöre|gate|OR|Rölede elektromıknatıs hareketli bir kontağı kapatır. İki kontağı paralel düşün. Birinin kapanması lambaya giden yolu tamamlar.|Paralel yollar|OR kapısı bu davranışı modeller. Girişlerden en az biri etkin olduğunda çıkış etkindir. İkisinin birden açık olması sonucu ikiye katlamaz.|Mekanik hareket zaman alır. Yarı iletken anahtarlar, aynı mantıksal kararları hareketli kontak olmadan verebilir.|İki girişi de aç. Birini kapatsan bile diğer yolun etkin kaldığını gör.
Elektronik anahtar|gate|NOT|Bir MOSFET’in kapısına uygulanan gerilim, iki ucu arasındaki iletimi kontrol eder. Bu özellik tersleyici kurmamıza imkân verir.|CMOS tersleyici|Tamamlayıcı iki transistör çıkışı yüksek ya da düşük seviyeye çeker. Kararlı durumda giriş yüksekse çıkış düşük olur.|NOT sembolünün ucundaki küçük daire tersleme anlamına gelir. Mantık şeması fiziksel ayrıntıları saklayarak davranışı okumayı kolaylaştırır.|A’yı birkaç kez değiştir. Çıkışın girişin tersini aldığını gör.
Saat darbeleri|reg|0|Bir işlemci içinde veriler farklı yollardan geçer. Ara sonuçlar aynı anda hazır olmayabilir. Yeni değeri ne zaman saklayacağımıza karar vermeliyiz.|Yükselen kenar|Saat sinyalinin 0’dan 1’e geçtiği anı seçebiliriz. Giriş bu anın çevresinde yeterince uzun süre kararlı kalmalıdır.|Modelde her Adım tek bir yükselen kenarı temsil eder. İki kenar arasında giriş değişse bile kayıtlı değer korunur.|Girişi 12 yap. Adım’a basmadan önce ve sonra kayıtlı değeri karşılaştır.
Boole cebiri|gate|AND|George Boole, önermeler arasındaki ilişkileri simgelerle işlemenin yollarını geliştirdi. Doğruyu 1, yanlışı 0 olarak yazabiliriz.|İfadeden devreye|A ve B birlikte gerekliyse A AND B yazarız. A yanlışken B ne olursa olsun sonuç yanlıştır.|Dört satırlı doğruluk tablosu iki girişin bütün olası birleşimlerini gösterir. Aynı tabloyu üreten devreler mantıksal olarak eşdeğerdir.|Girişleri değiştirip vurgulanan satırı izle.
AND, OR ve NOT|gate|AND|Bir motorun çalışması için enerji ve izin gerekiyorsa seri iki koşulumuz vardır. İkisi de sağlandığında AND çıkışı 1 olur.|Bağlantıyı değiştirmek|OR için iki koşuldan biri yeterlidir. NOT ise tek koşulu tersine çevirir. Kapıların görevleri devredeki bağlantılarla birleşir.|A AND 1 her zaman A’dır. A OR 0 da A’dır. Bu özdeşlikler gereksiz kapıları kaldırmaya yarar.|A açık, B kapalıyken AND ile OR arasında geçiş yap.
Özel veya ve tersleme|gate|XOR|İki telin farklı değer taşıdığını algılamak istiyoruz. XOR yalnızca girişler farklı olduğunda etkinleşir.|Ters çıkışlar|XNOR eşitliği gösterir. NAND, AND sonucunun tersidir. NOR ise iki giriş de kapalı olduğunda 1 üretir.|Bir sayının bir bitini 1 ile XOR yapmak o biti değiştirir. 0 ile XOR yapmak eski halini korur.|İki girişi de aç. XOR ile XNOR sonuçlarını karşılaştır.
NAND ile bilgisayar|gate|NAND|Elimizde yalnızca NAND kapıları olduğunu varsayalım. İki girişe aynı sinyali bağlarsak NAND(A,A), NOT A üretir.|Tek bir yapı taşı|AND yapmak için NAND çıkışını bir kez daha tersleriz. OR yapmak için iki girişi ayrı ayrı tersleyip NAND’a bağlarız.|Bu son eşitlik De Morgan kuralından gelir. Böylece tek tür kapıyla bütün Boolean işlevlerini kurmak mümkündür.|Devre bölümüne geç. K1 için iki girişte de A’yı seç. A’yı açıp kapatarak bir tersleyici kur.
Yarım toplayıcı|alu|1,1|İki biti toplamak için iki ayrı çıkış gerekir. Biri bulunduğumuz sütunun sonucunu, diğeri sonraki sütuna aktarılacak eldeyi taşır.|İki çıkış|Toplam biti A XOR B, elde biti A AND B olur. 1 + 1 için toplam biti 0, elde 1’dir.|Ekrandaki sekiz bitlik modelin en sağ sütununa bak. Buraya önceki bir sütundan taşıma gelmez.|A ve B için yalnızca 0 ile 1 kullan. Sonucun son iki bitini izle.
Tam toplayıcı|alu|3,3|İkinci sütunda artık iki giriş yeterli değildir. Sağ komşudan gelen elde de hesaba katılmalıdır.|Üç biti toplamak|Önce A ile B’yi XOR işlemiyle birleştir. Sonra elde bitini aynı işlemle ekle. Üç girişten en az ikisi 1 ise yeni elde 1 olur.|3 + 3 içinde ikinci sütun 1 + 1 + 1 hesaplar. Buraya 1 yazılır ve bir sonraki sütuna 1 taşınır.|B’yi 1 yap. Sonra Mantık kapıları laboratuvarında Devre bölümünden dokuz NAND ile tam toplayıcıyı kur.
Sekiz bitlik toplayıcı|alu|255,1|Bir tam toplayıcının taşıma çıkışını soldaki komşusuna bağlayabiliriz. Böylece sekiz küçük devre tek bir baytlık işlem yapar.|Dalgalı taşıma|En sağ sütundaki değişiklik sekiz basamağın tümüne yayılabilir. Gerçek donanımda bu yol sonucun hazır olma süresini etkiler.|255 + 1 bütün elde zincirini çalıştırır. Son taşıma işlemcinin C bayrağında saklanır.|A’yı 254’e düşür. Elde zincirindeki farkı incele.
Atlas ALU|alu|42,15|İşlemcide aynı iki girişten toplama, karşılaştırma ve mantık sonuçları üretilebilir. Hangi sonucun yazılacağını bir seçim sinyali belirler.|İşlem seçimi|AND belirli bitleri seçer. OR bitleri açar. XOR bitleri tersine çevirebilir. ADD ise komşu basamaklar arasında taşıma üretir.|42 ile 15’i AND işleminden geçirince 42’nin yalnızca düşük dört biti kalır. Bu tekniğe maskeleme denir.|Aynı girişlerle dört işlemi karşılaştır. Sonraki derste sonucu nasıl saklayacağımızı inceleyeceğiz.`;

const architecture = `Bellek neden gerekir?|reg|0|Toplayıcıdan girişleri çektiğinde eski sonuç kaybolur. Bir sonraki işlemde bu sonucu kullanmak için devrenin durum saklaması gerekir.|Veri girişini değiştir, Adım ile kaydet. Ardından girişi değiştirip saklanan değerin sabit kaldığına bak.
Latch ve geri besleme|reg|1|Bir çıkışı tekrar girişe bağlamak devreye geçmişi hatırlama yeteneği kazandırır. D latch etkin olduğu sürece girişi izler. Etkinlik bitince son değeri tutar.|Tut kipini seç. Modelde bir sonraki saat kenarında bile saklanan değer korunur. Bu, kapalı latch davranışının örneklenmiş halidir.
D flip-flop|reg|7|Kenar tetiklemeli bir flip-flop, D girişini yalnızca seçilen saat geçişinde Q çıkışına aktarır. Böylece girişin bir çevrim boyunca kaç kez değiştiği önemini yitirir.|Yükle kipinde önce 4, sonra 9 yaz. Bir kez ilerlet. Yalnız son değer yakalanır.
Durum makineleri|tape|15|Bir durum makinesinde sonraki karar, mevcut durum ve girişe bağlıdır. Bant üzerindeki konum da saklanan bilgidir. Aynı 1 simgesi her adımda farklı bir konumda okunur.|Kafayı ilk sıfıra kadar ilerlet. Yazma işleminin taramayı nasıl sonlandırdığını incele.
Yazmaç bankası|cpu|MOV R0, 42/MOV R1, 9/COPY R2, R0/HALT|Sekiz flip-flop yan yana bir bayt saklar. Atlas-8’de bu yazmaçlardan sekiz tane var. Bir komut hangi yazmacı okuyacağını ve hangisine yazacağını numarayla belirtir.|Adım adım ilerle. COPY komutunun R0 değerini koruyarak R2’ye kopyaladığını gör.
Bit kaydırma|cpu|MOV R0, 129/SHL R0/SHR R0/HALT|Sola kaydırmada bitler bir üst ağırlığa geçer. Alt taraftan sıfır girer. Dışarı düşen en yüksek bit taşıma bayrağına gider.|129’u sola, ardından sağa kaydır. Kaybolan üst bitin geri gelmediğini gör.
Sayaçlar|reg|254|Yazmacın çıkışına bir ekleyip sonucu yeniden girişine bağlarsak sayaç elde ederiz. Sekiz bitlik sayaç 256 durumda döner.|254’ü yükle. Artır kipinde iki adım ilerle. 255 sonrasında hangi desene dönüldüğünü izle.
Yığın işaretçisi|cpu|MOV R0, 7/PUSH R0/INC R0/PUSH R0/POP R1/POP R2/HALT|Yığın en son saklanan değeri önce verir. Atlas-8’de SP, bir sonraki boş yeri gösterir. PUSH yazdıktan sonra SP’yi azaltır, POP okumadan önce artırır.|İki PUSH sonrasındaki SP değerini not et. POP ile R1’e 8, R2’ye 7 geldiğini izle.
Adres ve içerik|ram|42|Bir evin adresiyle içinde yaşayan kişinin adı ayrı bilgilerdir. RAM’de de hücrenin adresi sabit kalırken bayt değişebilir.|0x2000 hücresine 42 yaz. Komşu hücreyi seçip geri dön. Her adresin kendi değerini tuttuğunu gör.
RAM ve ROM|ram|65|RAM’de çalışan program verileri sık sık değişir. Açılışta gereken sabit veriler ise çalışma sırasında yazmaya kapalı bir bölgede tutulabilir. Kalıcılık ve yazma izni ayrı özelliklerdir.|Önce bir bayt yaz. Salt okunur kipi açıp aynı hücreye yazma denetiminin kapandığını gör.
Adres yolu|ram|32|Sekiz veri hattı bir seferde bir bayt taşır. On altı adres hattı ise 2¹⁶ farklı konum seçebilir. Son adres 0xFFFF’tir.|Görüntülenen 16 hücre içinde adresin son hanesini izle. 0x2009’dan sonra 0x200A gelir.
Bayt sırası|ram|52|0x1234 tek bir bayta sığmaz. Little-endian düzende küçük anlamlı bayt 0x34 düşük adrese, 0x12 yanına yerleşir. Adreslerin sırası aynı kalır.|İlk iki hücreye sırasıyla 52 ve 18 yaz. Alttaki 16 bitlik okumanın 4660 olduğunu doğrula.
ALU ve yazmaçlar|cpu|@|Komut birimi ADD gördüğünde iki yazmacı ALU’ya bağlar. Sonuç birinci yazmaca geri yazılır. İkinci kaynağa dokunulmaz.|Üçüncü adımda R0’ı izle. STORE çalışana kadar bellekte eski değer kalır.
Kontrol birimi|cpu|MOV R0, 7/MOV R1, 3/AND R0, R1/OUT R0/HALT|Aynı iki yazmaç farklı işlemlere kaynak olabilir. Kontrol birimi işlem koduna bakarak ALU’nun hangi sonucunu seçeceğini belirler.|AND yerine XOR yaz. Aynı iki kaynaktan 3 yerine 4 elde edildiğini gör.
Program sayacı|cpu|MOV R0, 1/INC R0/INC R0/HALT|PC, sırada okunacak komutun adresini tutar. Komutlar eşit uzunlukta olmayabilir. MOV üç, INC iki bayt kullanır.|İlk iki adımda PC’nin 0’dan 3’e, sonra 5’e geçtiğini makine koduyla karşılaştır.
Bayrak yazmacı|cpu|MOV R0, 255/INC R0/DEC R0/HALT|Sıfır için Z, en yüksek bit için N, taşıma veya ödünç için C, işaretli taşma için V kullanıyoruz. Bunlar ayrı koşulları özetler.|INC sonrasında Z ve C’yi izle. DEC sonucunda 255’in negatif yorumuna dikkat et.
Fetch · Komutu al|cpu|MOV R3, 10/OUT R3/HALT|İşlemci PC’nin gösterdiği ilk baytı okuyarak IR içine alır. Bu değer komutun kimliğidir. MOV için işlem kodu 01’dir.|Bir adım ilerle. Model bir komutun tüm evrelerini tek adımda bitirir. IR ile ilk baytı karşılaştır.
Decode · Komutu çöz|cpu|MOV R3, 10/MOV R4, 10/HALT|Çözücü MOV kodunu okuyunca iki bayt daha bekler. İlk bayt hedef yazmacın numarası, ikincisi doğrudan değerdir.|R3 yerine R5 yaz. Makine kodunda yalnızca hedefi belirten baytın değiştiğine bak.
Execute · Komutu yürüt|cpu|MOV R0, 11/MOV R1, 4/SUB R0, R1/OUT R0/HALT|Yürütme sırasında kaynak değerler okunup çıkarma yapılır. Sonuç ve bayraklar güncellendiğinde sonraki komut yeni değeri okuyabilir.|SUB öncesi ve sonrasında R0’ı karşılaştır. OUT ile sonuç akışına 7 yazdır.
Döngüyü durdurmak|cpu|MOV R0, 3/don: DEC R0/JNZ don/HALT|Bir dallanma PC’ye önceki bir adresi yazarak aynı komutları tekrar çalıştırır. HALT ise yeni komut alınmasını durdurur.|JNZ komutunun Z kapalıyken geri döndüğünü, R0 sıfır olduğunda HALT’a geçtiğini izle.
Manchester Baby|cpu|MOV R0, 23/STORE [0x2000], R0/LOAD R1, [0x2000]/HALT|21 Haziran 1948’de Manchester Baby elektronik belleğinde saklanan bir programı yürüttü. Frederic Williams, Tom Kilburn ve Geoff Tootill’in ekibi belleğin işe yaradığını gösterdi.|Atlas-8’deki komut ve veri adreslerini karşılaştır. Bu örnek saklı program ilkesini gösterir. Baby’nin komut seti farklıydı.
Saklı program|cpu|MOV R0, 0/STORE [7], R0/INC R0/HALT|Kod da bellekte baytlar halinde bulunur. Atlas-8’de kod bölgesine yazmak mümkün olduğu için bir komut gelecekteki komutu değiştirebilir.|STORE adres 7’ye HALT kodunu yazar. INC çalışmaz. Hedefi 8192 yapıp tekrar çalıştır.
Önbellek ve yerellik|ram|1|Bir diziyi sırayla gezen program yakın adresleri tekrar kullanır. Önbellek, tek bir bayt yerine komşu baytları da içeren bir satır getirerek bundan yararlanabilir.|Dört baytlık örnek satırları incele. 0x2003 ile 0x2004 komşu olsa da ayrı satırlardadır.
Boru hattı|cpu|MOV R0, 5/INC R0/OUT R0/HALT|Farklı komutların alma, çözme ve yürütme evreleri çakışabilir. Ancak INC, MOV sonucuna bağımlıdır. Gerçek işlemciler bekleme ya da doğrudan iletim kullanabilir.|Sıralı modelde hangi komutun önceki sonuca ihtiyaç duyduğunu belirle. INC hedefini R1 yaparak bağımlılığı kaldır.`;
const assembly = `Komutun anatomisi|MOV R0, 5/HALT|Atlas-8’de ilk bayt işlemi, kalanlar işlenenleri seçer. MOV R0, 5 üç bayttır. HALT yalnızca 00 olarak saklanır.|5 yerine 255 yaz. Üçüncü bayt FF olur.
Opcode ve operand|MOV R2, 12/INC R2/HALT|INC komutunun tek işleneni bir yazmaçtır. Artış miktarı her zaman bir olduğundan komutta ayrıca sayı taşımayız.|INC yerine DEC yaz. İşlem kodu değişirken yazmaç numarası korunur.
Komut seti|MOV R0, 6/MOV R1, 3/OR R0, R1/OUT R0/HALT|Komut seti program ile işlemci arasındaki sözleşmedir. Atlas-8 OR komutu iki yazmaç bekler. Sonuç ilk yazmaca gider.|OR yerine AND ve XOR kullan. 7, 2 ve 5 sonuçlarını karşılaştır.
Makine kodu ve metin|MOV R0, 42/OUT R0/HALT|Assembler boşluk ve yorumları kaldırıp sayıların değerini kodlar. İşlemci için onaltılık 0x2A ile onluk 42 aynıdır.|42’yi 0x2A yapıp satır sonuna noktalı virgülle yorum ekle. Baytların değişmediğini izle.
Doğrudan değer|MOV R0, 32/MOV R1, 10/ADD R0, R1/HALT|Immediate adreslemede sayı komutun içindedir. Bir baytlık alan 0 ile 255 arasını saklar. Daha geniş sayıları parçalara ayırmak gerekir.|32 yerine 256 yaz. Assembler’ın satırı neden reddettiğini oku, ardından 255 ile çalıştır.
Yazmaçtan yazmaca|MOV R0, 12/COPY R1, R0/INC R0/HALT|COPY o anda bulunan değeri başka yazmaca taşır. İki yazmaç bundan sonra birbirinden bağımsızdır.|R0 artarken R1’in 12 kaldığı anı izle.
Belleğe yazmak|MOV R2, 65/STORE [0x2000], R2/HALT|STORE komutunda köşeli parantez içindeki sayı hedef adrestir. On altı bitlik adres baytları önce düşük, sonra yüksek sırada kodlanır.|Hedefi 0x2001 yap. Makine kodunda adresin düşük baytını bul.
Bellekten okumak|MOV R0, 19/STORE [8192], R0/MOV R0, 0/LOAD R0, [8192]/HALT|Bir yazmacı yeniden kullanmadan önce değerini RAM’e bırakabiliriz. LOAD içerik kopyalar, kaynak hücreyi silmez.|LOAD satırından hemen önce dur. Bellekteki 19 ile boşaltılmış R0’ı karşılaştır.
Karşılaştırma|MOV R0, 7/MOV R1, 7/CMP R0, R1/HALT|CMP çıkarma sonucunu yazmadan bayrakları değiştirir. Fark sıfır olduğunda iki sayı eşittir.|R1’i 8 yap. Z kapanırken R0’ın değişmediğini izle.
Koşullu dallanma|MOV R0, 5/MOV R1, 5/CMP R0, R1/JZ son/INC R0/son: OUT R0/HALT|JZ, Z etkin olduğunda etikete atlar. Eşitlik halinde artış satırı atlanır. Diğer durumda sıradaki komut yürütülür.|İkinci sayıyı 4 yap. Artık 6 yazdırılır.
Döngü kurmak|MOV R2, 5/say: OUT R2/DEC R2/JNZ say/HALT|Bir sayaç, döngü gövdesi ve geri dönüş koşulu ile tekrar kurabiliriz. DEC hem sayacı azaltır hem Z bayrağını günceller.|Başlangıcı 3 yap. Çıktı sırası 3, 2, 1 olur.
Birden beşe toplam|MOV R0, 0/MOV R1, 5/topla: ADD R0, R1/DEC R1/JNZ topla/OUT R0/HALT|R0 birikmiş toplamı, R1 sıradaki sayıyı tutar. Son koşulu ADD yerine DEC belirler çünkü bayrakları en son DEC yazar.|5 yerine 10 kullan. 55 sonucuna giden ara toplamları izle.
Yığına koy ve al|MOV R0, 4/PUSH R0/MOV R0, 8/POP R1/HALT|PUSH bir kopya saklar. R0 daha sonra değişse bile POP bu kopyayı okuyabilir. Dengeli işlemler SP’yi ilk konumuna getirir.|İkinci bir PUSH ekle ve POP ile hangi değerin döndüğünü gör.
Fonksiyon çağrısı|MOV R0, 8/CALL iki/OUT R0/HALT/iki: ADD R0, R0/RET|CALL sonraki komutun adresini yığına koyar. RET bu iki baytı geri alır. Aynı alt program böylece farklı yerlerden çağrılabilir.|OUT öncesine bir CALL daha ekle. 8 iki kez ikiyle çarpılır.
Yazmaç koruma|MOV R1, 9/CALL is/OUT R1/HALT/is: PUSH R1/MOV R1, 2/POP R1/RET|Bir fonksiyon geçici olarak kullandığı yazmacı saklayıp geri yükleyebilir. Hangi yazmacı kimin koruduğu çağrı kuralıyla belirlenir.|PUSH ve POP satırlarını birlikte kaldır. Çıktıdaki değişimi izle.
İç içe çağrılar|MOV R0, 1/CALL dis/OUT R0/HALT/dis: CALL ic/INC R0/RET/ic: INC R0/RET|Her çağrı kendi dönüş adresini bırakır. İçteki RET önce dış fonksiyona, sonraki RET ana akışa döner.|İkinci CALL’dan sonra SP dört bayt azalmış olur. İki dönüşü ayrı adımlarda incele.
Sayı yazdırmak|MOV R0, 65/OUT R0/HALT|Atlas-8’de OUT, yazmacın işaretsiz değerini onluk metin olarak gösteren bir eğitim komutudur. Çıkış aygıtının yorumunu bilmek önemlidir.|65 yerine 66 koy. Ekranda sayının göründüğüne dikkat et.
Bellek eşlemeli ekran|MOV R0, 65/STORE [0xFFFF], R0/INC R0/STORE [0xFFFF], R0/HALT|Son adresi ekran aygıtına ayırdık. Buraya yazılan bayt karakter olarak görünür. 65 ile 66 böylece AB olur.|İlk sayıyı 72 yaparak HI yazdır.
Yazılım kesmesi|MOV R0, 7/INT hizmet/HALT/hizmet: OUT R0/RET|Bu basit INT modeli denetimi belirtilen hizmete aktarır ve dönüş adresini saklar. Gerçek sistemlerde bir kesme tablosu ve ayrıcalık değişimi de bulunabilir.|Hizmete OUT öncesinde INC R0 ekle. Ana akışa dönüş adresini izle.
Aygıttan okuma fikri|MOV R2, 1/STORE [0x2100], R2/bekle: LOAD R1, [0x2100]/CMP R1, R2/JNZ bekle/OUT R1/HALT|Yoklama yönteminde program bir durum hücresini tekrar okur. Burada aygıt yerine ilk STORE hazır sinyali bırakır.|STORE satırını kaldırınca bekleme sürer. Çalıştır sınırlı adım sonunda duraklar.
İki geçişli assembler|JMP basla/INC R0/basla: MOV R0, 3/OUT R0/HALT|İlk geçişte komut uzunlukları toplanıp etiket adresleri kaydedilir. İkinci geçişte ileriye yapılan atlamanın adresi artık bilinir.|Atlanan bölgeye bir INC daha ekle. JMP hedefinin iki arttığını incele.
Bağlayıcı fikri|CALL yaz/HALT/yaz: MOV R0, 9/OUT R0/RET|Ayrı dosyalarda bir yordamın adresi çağıran dosya hazırlanırken bilinmeyebilir. Bağlayıcı sembolleri çözer ve adresleri düzeltir. Burada iki bölüm aynı metinde duruyor.|Yordamın etiketini değiştir. Çağrı adını da güncellediğinde eksik sembol sorunu çözülür.
Yükleyici|MOV R0, 8/STORE [0x2000], R0/HALT|Yükleyici program baytlarını belleğe yerleştirip başlangıç adresini seçer. Atlas-8 her yeni çalışmada programı 0 adresine koyar ve veri alanını sıfırlar.|Çalıştır ve başa al. STORE yürütülmeden önce veri hücresinin değerini incele.
İlk Atlas programın|@|Assembler metni çevirdi, yükleyici baytları yerleştirdi, işlemci hesapladı ve sonucu aygıta gönderdi. Bu aşamaların her biri kendi başına değiştirilebilir.|ADD yerine SUB kullan. Çıktıyı ve 0x2000 adresini karşılaştır. Programı kendi örneğinle değiştirip projeni dışa aktar.`;
export const lessons = [data, architecture, assembly].flatMap((block, stage) =>
  block.split("\n").map((row, j) => {
    const [title, ...p] = row.split("|");
    const [lab, initial, intro, head, detail, extra, task] =
      stage === 0
        ? p
        : stage === 1
          ? [p[0], p[1], p[2], "", "", "", p[3]]
          : ["cpu", p[0], p[1], "", "", "", p[2]];
    return {
      title,
      stage,
      j,
      lab,
      initial:
        lab === "cpu"
          ? initial.replaceAll("/", "\n").replace("@", sample)
          : initial,
      intro,
      head,
      detail,
      extra,
      task,
      module: modules[stage * 6 + Math.floor(j / 4)],
    };
  }),
);
lessons.push(...guided);

// Storage IDs are append-only. Reading order is independent so existing work survives new chapters.
import path from "./path.txt?raw";
let stage = 0,
  chapter = "",
  heading = "";
for (const line of path.trim().split("\n")) {
  if (line.startsWith("@")) {
    const [number, name, h] = line.slice(1).split("|");
    stage = +number - 1;
    chapter = name;
    heading = h;
    continue;
  }
  const [title, lab, source, text, task] = line.split("|");
  const split = text.indexOf(". ") + 1;
  const j = lessons.filter((x) => x.stage === stage).length;
  lessons.push({
    title,
    lab,
    stage,
    j,
    initial: source.replaceAll("~", "\n").replaceAll("¦", "|"),
    module: chapter,
    intro: text.slice(0, split),
    head: heading,
    detail: text.slice(split).trim(),
    extra: "",
    task,
  });
}
import { historyLessons } from "./historyLessons";
lessons.push(...historyLessons, ...additions);

export function route(id: number) {
  const { stage, j } = lessons[id];
  return (
    "#/ders/" +
    [stage + 1, Math.floor(j / 4) + 1, (j % 4) + 1]
      .map((n) => String(n).padStart(2, "0"))
      .join("/")
  );
}
export const order = lessons
  .map((_, id) => id)
  .sort(
    (a, b) =>
      lessons[a].stage - lessons[b].stage || lessons[a].j - lessons[b].j,
  );
