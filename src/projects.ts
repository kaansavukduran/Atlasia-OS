import { adder } from "./circuit";
import { circuitSource } from "./projectRuntime";

type Guide = {
  title: string;
  href: string;
  problem: string;
  model: string;
  file: string;
  source: string;
  steps: string[];
  expect: string;
  hint: string;
  next: string;
  local?: {
    title: string;
    file: string;
    code: string;
    packages: string;
    tasks: { action: string; command?: string }[];
    url: string;
  };
};

export const guides: Guide[] = [
  {
    title: "Sekiz bitlik toplayıcı",
    href: "#/ders/01/05/04",
    problem:
      "Pascaline’de 9’dan sonra komşu çark hareket ediyordu. Bir bitlik sütunda 1’den sonra aynı işi bir tel nasıl yapar?",
    model: "Dokuz NAND kapılı devre",
    file: "toplayici.txt",
    source: circuitSource(adder),
    steps: [
      "A ve B toplanacak baytlardır. Her sütuna bu iki sayıdan birer bit ve sağdan gelen C girer. En sağda C sıfırdır. NAND yalnız iki girişi de 1 iken 0 üretir.",
      "K1’den K4’e kadar olan bağlantılar A ile B farklıysa 1 verir. K5–K8 bu işlemi C ile tekrarlar. K8 toplam bitidir. K9, sonraki sütuna giden eldeyi verir.",
      "Çalıştır’a basıp izdeki 0. bitin K9 değerini 1. bitin Gelen sütununda bul. A’yı 254 yap. En sağdaki bit 0 olduğundan 1 eklemek artık zinciri başlatmaz.",
      "A’yı tekrar 255 yap. Kendi bağlantılarını dene. Örneğin K9’un ikinci girişini K5’ten K1’e taşı. İkinci sütundan sonra gerçek toplam ile devrenin çıktısının neden ayrıldığını izle.",
    ],
    expect:
      "255 + 1 için sekiz çıkış biti de 0 olur. Son elde 1 olduğundan tam toplam 256’dır.",
    hint: "Kapılar sırayla çalışır. K3 yalnız A, B, C, K1 veya K2’den veri alabilir. K9’u K9’a bağlamak bu modelde geçersizdir.",
    next: "Toplayıcı iki giriş ister. Şimdi bu girişleri yazmaçlarda saklayacağız.",
  },
  {
    title: "Sanal işlemci ve veri yolu",
    href: "#/ders/02/04/01",
    problem:
      "Bir kablodaki değer değişince eskisini kaybederiz. Aynı sayıyı iki kez kullanıp sonucu sabit bir adrese bırakan küçük bir işlemci programı yaz.",
    model: "Atlas-8 işlemcisi",
    file: "veriyolu.asm",
    source:
      "MOV R0, 13\nCOPY R1, R0\nADD R0, R1\nSTORE [0x2000], R0\nOUT R0\nHALT",
    steps: [
      "MOV sabit 13’ü R0 yazmacına taşır. COPY, R0’ın bir kopyasını R1’e alır. İki giriş artık değişmeden toplayıcıya ulaşabilir.",
      "ADD sonucu ilk yazmaca yazar. İşlem izinde R0 ile [2000] farklıyken durup düşün. Köşeli parantez içindeki 2000, onaltılık bir bellek adresidir.",
      "STORE, belleği günceller. OUT sayıyı ekrana verir. HALT işlemi durdurur. PC ise okunacak sonraki komutun adresidir.",
      "COPY satırını MOV R1, 1 ile değiştir, ilk satıra 255 yaz. Bir önceki projenin taşıması bu kez yazmaca sığmaz. Ardından SUB ile fark alan kendi sürümünü oluştur.",
    ],
    expect:
      "R0 önce 13, ardından 26 olur. R1’de 13 kalır. 0x2000 adresine 26 yazılır ve sayı ekrana çıkar.",
    hint: "İlk işlenen hedef yazmaçtır. ADD R1, R0 yazarsan STORE hâlâ R0’ı okur. İşlem izinde hangi satırda ayrıldıklarına bak.",
    next: "Döngü kurmak için işlemciye hangi adrese döneceğini bildireceğiz.",
  },
  {
    title: "Assembly dili ve assembler",
    href: "#/ders/03/06/01",
    problem:
      "Araya bir komut girdiğinde geri dönüş adresi de kayar. Her defasında baytları yeniden saymak yerine başlangıca bir ad ver.",
    model: "İki geçişli çevirici ve Atlas-8",
    file: "say.asm",
    source: "MOV R0, 0\nMOV R1, 3\ntur: INC R0\nDEC R1\nJNZ tur\nOUT R0\nHALT",
    steps: [
      "R0 topladığın birimleri, R1 kalan tur sayısını tutar. INC artırır, DEC azaltır. DEC’in sonucu sıfır değilse JNZ, tur etiketine gider.",
      "İlk geçişte çevirici her MOV için bir işlem kodu, bir yazmaç ve bir sayı olmak üzere üç bayt sayar. tur adresi bu yüzden 6’dır.",
      "İkinci geçişte JNZ içine 06 00 yazılır. Düşük bayt önce gelir. İzde hem bu baytları hem yürütülen adresleri karşılaştır.",
      "tur satırından önce ayrı bir satıra NOP ekle. Bir baytlık etkisiz komut hedefi 7’ye taşır. Kendin beş turluk bir sürüm yaz.",
    ],
    expect:
      "Ekran 3 gösterir. tur, NOP eklemeden önce 0x0006, ekledikten sonra 0x0007 konumundadır.",
    hint: "Etiketi bir yerde değiştirirsen JNZ satırını da düzelt. R1’i 0 ile başlatmak sıfır tur anlamına gelmez. İlk DEC sayıyı 255’e sarar.",
    next: "Komutları kendimiz seçtik. Bir sonraki adımda C’deki bir işlemin olası makine karşılığını inceleyeceğiz.",
  },
  {
    title: "C ile küçük hesap makinesi",
    href: "#/ders/04/01/01",
    problem:
      "Bir hesap yordamı, diziye konmuş iki girdiyi adreslerinden okuyabilsin. Önce bu erişimi görünür kıl, ardından gerçek C programını yerelde derle.",
    model: "C’deki iki okumayı gösteren Atlas-8 modeli",
    file: "hesap.asm",
    source:
      "MOV R0, 5\nSTORE [0x2000], R0\nMOV R0, 3\nSTORE [0x2001], R0\nLOAD R0, [0x2000]\nLOAD R1, [0x2001]\nADD R0, R1\nOUT R0\nHALT",
    steps: [
      "İlk dört komut iki komşu bayta 5 ve 3 bırakır. İkinci MOV, R0’ın eski içeriğini silse de ilk sayı bellekte kalır.",
      "LOAD bir adresin içeriğini okur. İkinci LOAD adresini 0x2000 yaparsan iki giriş de 5 olur. C’de aynı adresi iki kez vermek de böyle sonuçlanır.",
      "ADD yerine SUB yazarak çıkarma ekle. Yerel örnekte karşılığı *a - *b ifadesidir. Buradaki yıldız, bir işaretçinin gösterdiği değeri okur.",
      "C kodunu yerel rehberden indir. C’de int boyutu hedefe bağlıdır. Bu örnekteki bir baytlık aralık gerçek C dizisinin yerleşimi için kural değildir.",
    ],
    expect:
      "Model de yerel C de başlangıçta 8 verir. İki okuma aynı adrese giderse sonuç 10’dur.",
    hint: "Adresin kendisiyle içeriğini karıştırma. C’de &x[0] adres, x[0] ise sayıdır. Parantez ve köşeli parantezleri kontrol et.",
    next: "Diziye sayılar yerine bekleyen görevleri koyabiliriz. Artık okuma sırasını da belirlememiz gerekiyor.",
    local: {
      title: "C17 hesabını derle",
      file: "hesap.c",
      code: String.raw`#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <errno.h>

static int oku(const char *s, int32_t *x) {
    char *son;
    errno = 0;
    long long n = strtoll(s, &son, 10);
    if (errno || son == s || *son || n < INT32_MIN || n > INT32_MAX)
        return 0;
    *x = (int32_t)n;
    return 1;
}

static long long topla(const int32_t *a, const int32_t *b) {
    return (long long)*a + *b;
}

int main(int argc, char **argv) {
    int32_t x[] = {5, 3};
    char op = '+';
    if (argc != 1) {
        if (argc != 4 || !oku(argv[1], &x[0]) || !oku(argv[3], &x[1])
            || !argv[2][0] || argv[2][1]) {
            puts("gecersiz girdi");
            return 1;
        }
        op = argv[2][0];
    }

    long long sonuc;
    switch (op) {
        case '+': sonuc = topla(&x[0], &x[1]); break;
        case '-': sonuc = (long long)x[0] - x[1]; break;
        case '/':
            if (x[1] == 0) { puts("sifira bolme"); return 2; }
            sonuc = (long long)x[0] / x[1];
            break;
        default: puts("gecersiz islem"); return 1;
    }
    if (sonuc > INT32_MAX || sonuc < INT32_MIN) {
        puts("tasma");
        return 3;
    }
    printf("%lld\n", sonuc);
    return 0;
}`,
      packages: "build-essential",
      tasks: [
        {
          action:
            "C derleyicisini kontrol et. İlk satırda derleyici adı ve sürümünü görmelisin.",
          command: "cc --version",
        },
        {
          action:
            "C17 dilini seçip uyarıları aç. -o hesap, oluşacak dosyanın adıdır. Başarılı derlemede genellikle hiçbir şey yazılmaz.",
          command: "cc -std=c17 -Wall -Wextra hesap.c -o hesap",
        },
        {
          action:
            "Bulunduğun klasördeki programı çalıştır. 8 görmelisin. İkinci sayıyı 4 yapıp yeniden derlediğinde 9 çıkar.",
          command: "./hesap",
        },
        {
          action:
            "İki işaretli 32 bit sayı ve aralarına bir işlem yaz. Bölme sıfıra doğru yuvarlanır. Sırayla 9, −2 ve 2 bekle.",
          command: "./hesap 5 + 4\n./hesap 3 - 5\n./hesap 5 / 2",
        },
        {
          action:
            "Hatalı girişte 1, sıfıra bölmede 2, sonuç 32 bite sığmazsa 3 dönmeli. Son komutun çıkış kodunu echo $? gösterir. Hesabın önce daha geniş türde yapıldığı satırları bul.",
          command:
            "./hesap abc + 3\necho $?\n./hesap 5 / 0\necho $?\n./hesap 2147483647 + 1\necho $?\n./hesap -2147483648 / -1\necho $?",
        },
        {
          action:
            "No such file uyarısında ls ile adı denetle. İndirme adının hesap.c.txt olmadığından emin ol. Derleme hatasında önce belirtilen ilk satırı düzelt, sonra yeniden derle.",
        },
      ],
      url: "https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html",
    },
  },
  {
    title: "Veri yapıları ve görev kuyruğu",
    href: "#/ders/05/01/02",
    problem:
      "A iki tur, B bir tur, C iki tur çalışmak istiyor. Tek işlemci varken her birine ne zaman sıra gelir?",
    model: "Hazır kuyruk betiği",
    file: "kuyruk.txt",
    source: "FIFO\nA 2\nB 1\nC 2",
    steps: [
      "Her satırda bir görev adı ile ihtiyaç duyduğu toplam tur sayısı var. Üçü de başlangıçta hazır.",
      "FIFO ilk gireni önden çıkarır. Seçilen iş bir tur çalışır. İş kaldıysa yeni sayıyla sona eklenir. İzde A(1), A’nın bir tur daha istediğini söyler.",
      "İlk satırı LIFO yap. Bu kez en son eklenen görev önce çıkar. C tekrar sona döndüğünde B’nin önüne geçer. Yeni işler sürekli gelse A çok uzun bekleyebilir.",
      "Kendi kuyruğuna D 1 ekle. B’nin iki yöntemde ilk kez kaçıncı turda çalıştığını karşılaştır.",
    ],
    expect: "FIFO ile A → B → C → A → C. LIFO ile C → C → B → A → A.",
    hint: "Adları benzersiz tut. Süreyi 1–20 arasında tam sayı olarak yaz. İzdeki parantezler çıktıya aittir, kaynağa ekleme.",
    next: "İşlemci zamanını paylaştırdık. Şimdi bir programın çıktısını diğerinin girdisine bağlayacağız.",
  },
  {
    title: "UNIX komutları ve komut yorumlayıcısı",
    href: "#/ders/06/01/03",
    problem:
      "Bir metinde Linux geçen satırları saymak istiyorsun. Dosyayı okuyacak, seçecek ve sayacak üç küçük aracı bağla.",
    model: "Kabukta veri kanalı modeli",
    file: "hat.txt",
    source: "cat kitap.txt | grep Linux | wc -l\nLinux\nUNIX\nLinux",
    steps: [
      "İlk satır komut, alttaki satırlar kitap.txt içeriğidir. Bu küçük yorumlayıcı boş satırları atlar, satır başı ve sonundaki boşlukları temizler.",
      "cat bütün satırları çıkarır. | işareti bu metni sıradaki komuta verir. grep Linux, büyük küçük harfe dikkat ederek Linux içerenleri bırakır.",
      "wc -l kendisine ulaşan satırları sayar. İzde her aşamadan sonra kaç satır kaldığına bak. grep Linux yerine grep UNIX yaz.",
      "En sona Linux Linux satırı ekle. grep Linux ile bir kez daha çalıştır. İki eşleşme tek satır getirdiği için sayım yalnız bir artar.",
    ],
    expect:
      "İlk akışta iki Linux satırı vardır. UNIX seçilince 1, son denemede Linux için 3 görünür.",
    hint: "Satır sayan wc -l komutunda son simge küçük L harfi. Model cat kitap.txt, grep, sort ve wc -l komutlarını destekler.",
    next: "Aynı hat fikrini, yapısı önceden belli sayısal kayıtlara uygulayacağız.",
    local: {
      title: "Gerçek bir UNIX hattını çalıştır",
      file: "hat.sh",
      code: String.raw`printf 'Linux\nUNIX\nLinux\n' | grep Linux | wc -l`,
      packages: "grep coreutils",
      tasks: [
        {
          action:
            "Dosyadaki metni oku. printf burada sanal dosyanın üç satırını üretir. Ters eğik çizgi ile n bir satır sonudur.",
          command: "cat hat.sh",
        },
        {
          action:
            "Kabuğa dosyayı ver. 2 görmelisin. Son wc aşamasını kaldırıp kaydedersen eşleşen satırların kendisini görürsün.",
          command: "sh hat.sh",
        },
      ],
      url: "https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html#tag_19_09_02",
    },
  },
  {
    title: "Bilimsel hesaplama ve muhasebe",
    href: "#/ders/07/01/03",
    problem:
      "Yörüngenin konumu için yaklaşım kabul edilebilir, bir defterde tek kuruş kaybı bile sorun yaratır. Bu iki hesap türüne uygun gösterimleri seç.",
    model: "FORTRAN ve COBOL derslerindeki sayısal modeller",
    file: "defter.txt",
    source: "yörünge 0.1 1 10\nkuruş 0000300 0000490 0000010",
    steps: [
      "İlk satır sırasıyla zaman adımı, başlangıç hızı ve adım sayısıdır. Birim uzaklıktan başlar, merkez yönündeki ivmeyle hızı, sonra yeni hızla konumu güncelleriz.",
      "Adımı 0.05 yapıp adım sayısını 20’ye çıkar. Toplam süre yine 1 birim. Dairesel hareket için beklediğimiz 1 yarıçapına hangi sonuç daha yakın?",
      "İkinci satırdaki yedişer rakamı tam kuruş olarak topla. Görüntülerken sağdan iki hane ayır. 0000300 böylece 3,00 TL olur.",
      "Bu kez son kaydı 0000001 yap. Kuruş toplamını kuruş hassasiyetinde izlerken yörünge değerlerinin neden hiç etkilenmediğini düşün.",
    ],
    expect:
      "Toplam 800 kuruş, yani 8,00 TL. Son kaydı değiştirince 7,91 TL. İki yörünge denemesinde son zaman 1,000.",
    hint: "Girişte ondalık ayıracı noktadır. Zaman adımı 0.001–1 ve tur sayısı 1–500 arasında olmalı. Para alanlarında nokta veya virgül kullanma.",
    next: "Bu satırlardaki sözcükleri yorumladık. Aynı fikri kendi komut dilimize taşıyalım.",
  },
  {
    title: "Kendi programlama dilin ve derleyicin",
    href: "#/ders/08/05/03",
    problem:
      "Bir formülü Türkçe komutlarla anlatıp iki işlemcide yürüt. Önce dilinin sözcüklerini seç, sonra hangi makine komutlarına dönüştüklerini izle.",
    model: "Dört anahtar sözcüklü Atlas ön yüzü",
    file: "dilim.txt",
    source:
      "sözlük kur iken bitir göster\nkur n = 10\nkur t = 0\niken n\nt = t + n\nn = n - 1\nbitir\ngöster(t)",
    steps: [
      "İlk satır sırayla let, while, end ve print karşılıklarını tanımlar. Bu ön yüz yalnız satırın ilk sözcüğünü çevirir. Değişken ve ifade kurallarını Atlas’tan alır.",
      "kur değeri ilk kez tanımlar. iken, n sıfırdan farklı olduğu sürece bloğu tekrarlar. t birikmiş toplam, n ise sıradaki sayıdır.",
      "İşlem izinde Atlas kaynağını, toplama ifadesinin ağacını ve yürütülen komutları karşılaştır. Sözlükte ve son satırda göster yerine bas yaz.",
      "Başlangıcı 23 yap. 1’den 23’e toplam 276 eder. 256’lık bir grup atılınca düşük bayt 20 kalır. Terminale aktar düğmesi çevrilmiş Atlas kodunu saklar.",
    ],
    expect:
      "10 için iki işlemcide de 55. 23 için Atlas-8’de 20, Atlas-32’de 276.",
    hint: "İlk satırda birbirinden farklı dört sözcük kullan. Atlas hata satırı numaraları çevrilmiş, sözlüksüz kaynağa göredir. Döngü sonunda bitir bulunmalı.",
    next: "Derlediğin programın sayıları için bellek, komutları için işlemci zamanı ayıracağız.",
  },
  {
    title: "Bellek yöneticisi ve zamanlayıcı",
    href: "#/ders/09/01/01",
    problem:
      "Zamanlayıcı hazır işlerden birini seçebilir. O işin istediği veri henüz bellekte yoksa yöneticinin ayrıca yer bulması gerekir.",
    model: "Dönüşümlü sıra ve FIFO sayfa değişimi",
    file: "bellek.txt",
    source: "dilim 2 çerçeve 2\nA 1 2 1 3 1\nB 1 1 2\nC 1 2 1 2",
    steps: [
      "Görev satırlarındaki her sayı bir zaman birimi ve o birimde istenen sayfadır. A1 ile B1 ayrı görevlerin sayfalarıdır. İşlemci bir görev için en çok iki birim ayırır.",
      "İstenen sayfa bellekte değilse sayfa hatası doğar. Boş çerçeve kalmadığında en eski yüklenen sayfa çıkar. Bir isabet, bu modelde sayfanın sırasını değiştirmez.",
      "Çerçeveyi 2’den 8’e çıkar. İlk yüklemeler yine gerekli, ama artık yedi farklı sayfanın tamamı sığar. İşlemci sırası aynı kalır.",
      "Yeniden iki çerçeve seçip dilimi 1 yap. Yeni sıranın belleğe etkisine bak. Gerçekte diskten getirme işi bekletebilir. Model karşılaştırmayı kolaylaştırmak için bu gecikmeyi sıfır sayar.",
    ],
    expect:
      "İlk sıra A A B B C C A A B C C A. A, B, C sırasıyla 7, 6, 7 birim bekler. Başlangıçta 11, sekiz çerçevede 7 sayfa hatası olur.",
    hint: "A ile başlayan 2–6 görev yaz. Bir görev en fazla 30 sayfa isteyebilir. Aynı sayfa numarası başka bir görevde farklı bir veriye aittir.",
    next: "Bir hizmeti kendi adres alanına ayırırsak veriyi bir süreçten diğerine nasıl taşıyacağız?",
  },
  {
    title: "Mikroçekirdek ve dosya sunucusu",
    href: "#/ders/10/01/01",
    problem:
      "Kabuğun dosya okumak için bir hizmete ulaşması gerekiyor. İsteği ayrı bir sunucuya göndermekle çekirdek içinde çağrı yapmak arasında hangi adımlar değişir?",
    model: "AtlasFS ve iki mimarinin basitleştirilmiş istek yolu",
    file: "sunucu.txt",
    source: "mesaj\nyaz not.txt ilk\noku not.txt\nyaz not.txt son\noku not.txt",
    steps: [
      "yaz komutu bu projeye özel geçici diski hazırlar. İlk oku komutunda uygulamanın istediği adı dosya sunucusuna kadar takip et.",
      "Diskten gelen yanıt ters yönde döner. Aynı isme son yazınca ikinci isteğin yolu aynı kalır, ama dönen içerik değişir.",
      "İlk satırı çağrı yap. Modelde dosya işlevi ve disk işlevi tek çekirdeğin içindedir. Okların sayısı gerçek süre veya işlemci ayrıcalığı değişimi sayısı değildir.",
      "Yeni bir dosya adı seçip iki farklı kaydı iste. Programın görünür çıktısı aynı kalırken hizmetlerin nerede çalışabildiğini karşılaştır.",
    ],
    expect:
      "İki okumada önce ilk, sonra son görünür. Bir okuma için mesaj yolunda 8, çağrı yolunda 6 ok vardır.",
    hint: "Okumadan önce aynı adla bir dosya yaz. Her çalıştırmada bu geçici disk boş açılır. Bilgisayarım’daki kayıtlar burada kullanılmaz.",
    next: "Şimdi aynı programdan iki süreç yaratıp gerçekten ayrı bellek bölgeleri alıp almadıklarına bakalım.",
  },
  {
    title: "Linux ve xv6 ile çekirdek geliştirme",
    href: "#/ders/11/04/04",
    problem:
      "Bir programı iki kez başlatırsak verisi de ortak mı olur? Önce denetleyebildiğin bir çekirdekte çalışma alanlarını karşılaştır. Sonra Linux ve xv6 üzerinde çocuk süreç oluştur.",
    model: "Geçici Atlas-32 oturumu",
    file: "cekirdek.txt",
    source:
      "yaz is.at let x = 7;print(x)\natlasc is.at\ndilim 1\nbaşlat is\nbaşlat is\nps\nbellek\nadım\nps\nsürdür\nbellek",
    steps: [
      "yaz kaynağı geçici diske koyar. Noktalı virgül iki Atlas satırını ayırır. atlasc yürütülebilir görüntüyü oluşturur. İzde her $ işareti yeni bir komutu gösterir.",
      "İki başlat aynı görüntüden ayrı süreçler kurar. ps komut sayacını, bellek bölümlerin fiziksel başlangıcını gösterir. İki süreç aynı yerel adrese yazsa da tabanları farklıdır.",
      "adım bir komut ilerletir. Bir komutluk dilim dolunca sıra diğerine gelir. sürdür ikisini de bitirir. Sondaki bellek ile bölümlerin geri verildiğini doğrula.",
      "Dilim değerini 3 yap ve bir adım daha ekle. İlk süreç ikinci komutunu ne zaman alıyor? Linux ve xv6’daki fork ise çalışan sürecin durumundan bir çocuk üretir.",
    ],
    expect:
      "İki farklı taban, 0x10000 ve 0x20000 görünür. sürdür çıktısı 7 7 olur. İki süreç bitince 255 bölüm boş kalır.",
    hint: "başlat için is, atlasc için is.at yaz. Başlatma öncesinde derleme gerekir. Bir sonraki çalıştırma yeni ve boş bir geçici diskte başlar.",
    next: "Ayrı süreçler bir kayda erişmek isteyince, veriyi bulma ve iletme aşamaları ayrılır.",
    local: {
      title: "Linux’ta fork, ardından QEMU’da kendi xv6 derlemen",
      file: "gozlem.c",
      code: String.raw`#ifdef ATLAS_LINUX
#define _POSIX_C_SOURCE 200809L
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>
#include <sys/wait.h>
#else
#include "kernel/types.h"
#include "user/user.h"
#endif

int main(void) {
    int x = 7;
    printf("pid %d\n", getpid());
#ifdef ATLAS_LINUX
    fflush(stdout);
#endif
    int pid = fork();
    if (pid < 0) {
        printf("fork hatasi\n");
        exit(1);
    }
    if (pid == 0) {
        x += 1;
        printf("cocuk %d\n", x);
        exit(0);
    }
    if (wait(0) != pid)
        exit(1);
    printf("ebeveyn %d\n", x);
    exit(0);
}`,
      packages:
        "build-essential git perl bc gcc-riscv64-linux-gnu binutils-riscv64-linux-gnu qemu-system-misc",
      tasks: [
        {
          action:
            "Linux için önce normal bir kullanıcı programı derle. -DATLAS_LINUX üstteki başlık dosyalarını seçer. İlk satırda sürecin kimliği görünür. Çocuk kendi x değerini 8 yapar. wait ebeveyni beklettiği için cocuk 8 satırından sonra ebeveyn 7 gelir.",
          command:
            "cc -std=c17 -Wall -Wextra -DATLAS_LINUX gozlem.c -o gozlem\n./gozlem",
        },
        {
          action:
            "QEMU başka bir işlemciyi yazılımla canlandırır. RISC-V derleyicisini ve QEMU 7.2 veya üstünü denetle. İlk komut bulunamazsa kurulan paketin adını ve sürümünü kontrol et.",
          command:
            "qemu-system-riscv64 --version\nriscv64-linux-gnu-gcc --version",
        },
        {
          action:
            "MIT’nin xv6 kaynaklarını yeni bir klasöre al. Bu rehberde kullanılan sürümden sana ait bir dal aç. Aynı C kaynağını kullanıcı programları arasına kopyala.",
          command:
            "git clone https://github.com/mit-pdos/xv6-riscv.git xv6-atlas\ncd xv6-atlas\ngit switch -c gozlem fa2ddcb7ca87a77af579380a6eafd5aff163b44f\ncp ../gozlem.c user/gozlem.c",
        },
        {
          action:
            "xv6-atlas klasöründeki Makefile dosyasını düz metin düzenleyicide aç. $U/_cat\\ satırını hemen altına kopyala. Yalnız kopyada _cat yazısını _gozlem yap. Sondaki ters eğik çizgiyi koru. Kaydet.",
        },
        {
          action:
            "kernel/main.c dosyasında xv6 kernel is booting yazısını Atlasia xv6 ile değiştir. Tırnaklara ve satır sonuna dokunma. Bu, derlediğin çekirdeğin açıldığını tanımana yarar. Değişiklikleri inceleyip tek işlemciyle başlat.",
          command: "git diff -- Makefile kernel/main.c\nmake qemu CPUS=1",
        },
        {
          action:
            "Atlasia xv6 ve ardından $ göründüğünde artık xv6 kabuğundasın. ls listesinde gozlem adını bul. Sonra gozlem yaz. Süreç kimliği değişebilir. Son iki satır Linux ile aynı olmalı.",
          command: "ls\ngozlem",
        },
        {
          action:
            "Çıkmak için Ctrl+A’ya basıp bırak, ardından x tuşuna bas. Linux terminalinde kernel/proc.c içindeki scheduler ile kernel/trap.c içindeki usertrap işlevini bul. İlki hazır süreci seçer. İkincisi kullanıcı kodundan çekirdeğe geçişleri yönetir.",
          command:
            "grep -n scheduler kernel/proc.c\ngrep -n usertrap kernel/trap.c",
        },
        {
          action:
            "Çekirdek sayacını ekle. kernel/sysproc.c içinde sys_getpid(void) işlevini bul. Açılış süslü parantezinin altına, return satırından önce bu üç satırı ekleyip kaydet. static sayaç çağrılar arasında kalır. Atomik artırma, iki işlemcinin aynı sayıyı yazmasını önler.",
          command:
            'static int sayac = 0;\nint n = __sync_add_and_fetch(&sayac, 1);\nprintk("getpid %d\\n", n);',
        },
        {
          action:
            "Linux terminalinde farkı incele ve yeniden başlat. xv6 kabuğunda iki kez gozlem çalıştır. Önceki çıktıya yeni bir getpid satırı eklenir. İki deneme arasında başka getpid çağrısı yoksa sayaç bir artar. Çekirdeği baştan açtığında sayaç sıfırdan başlar.",
          command: "git diff -- kernel/sysproc.c\nmake qemu CPUS=1",
        },
        {
          action:
            "No rule to make target mesajında user/gozlem.c dosyasını ve Makefile’daki adı denetle. xv6 kabuğunda komut bulunamazsa çıkıp kendi klasöründe make qemu CPUS=1 ile yeniden derle.",
        },
      ],
      url: "https://github.com/mit-pdos/xv6-riscv/tree/fa2ddcb7ca87a77af579380a6eafd5aff163b44f",
    },
  },
  {
    title: "Veritabanı ve ağ sistemi",
    href: "#/ders/12/01/03",
    problem:
      "İstemci, numarasını bildiği kişinin adını istiyor. Sunucu önce kaydı bulmalı, ardından yanıtın bütün baytlarının ulaştığından emin olmalı.",
    model: "Sıralı anahtar ve onaylı paket aktarımı",
    file: "istek.txt",
    source: "ara 7 paket 2 kayıp 2\n3 Ece\n7 Ada\n11 Ali\n19 Cem\n25 Deniz",
    steps: [
      "İlk satırdaki 7 aranan anahtardır. Alttaki numaralar kayıtları ayırt eder. Sıralı dizinin ortasında 11 bulununca daha büyük anahtarlar aramanın dışında kalır.",
      "Yanıtın UTF-8 baytlarını ikişer ayır. Ada için ilk pakette iki, ikincide bir bayt kalır. Model her parçadan sonra alıcının onayını bekler.",
      "kayıp 2, ikinci paketin ilk denemesini düşürür. ACK, alıcının beklediği sıradaki baytın numarasıdır. kayıp 0 ile yeniden çalıştırıp gönderim sayısını karşılaştır.",
      "Aynı kayda Çağla yaz. Ç ve ğ birer harf olsalar da UTF-8’de ikişer bayttır. Yanıt şimdi kaç pakete bölünüyor?",
    ],
    expect:
      "Ada üç bayttır. Kayıp sonrası ikinci parça tekrar gönderilir ve son ACK 3 olur. Çağla yedi bayt ve dört pakettir.",
    hint: "Anahtarlar 0–999 arasında ve farklı olmalı. Paket boyu ve yanıt en fazla 32 bayt. Model gerçek ağa istek göndermez.",
    next: "Bir kaydı her değiştirdiğimizde önceki durumu da saklamak isteyebiliriz.",
    local: {
      title: "SQLite sorgusunu incele",
      file: "kayit.sql",
      code: `CREATE TABLE kayit(id INTEGER PRIMARY KEY, ad TEXT);
INSERT INTO kayit VALUES (3,'Ece'), (7,'Ada'), (11,'Ali'), (19,'Cem'), (25,'Deniz');
EXPLAIN QUERY PLAN SELECT ad FROM kayit WHERE id=7;
SELECT ad FROM kayit WHERE id=7;
CREATE TABLE siparis(fis INTEGER PRIMARY KEY, adet INTEGER CHECK(adet > 0));
INSERT INTO siparis VALUES (7,2) ON CONFLICT(fis) DO NOTHING;
INSERT INTO siparis VALUES (7,2) ON CONFLICT(fis) DO NOTHING;
SELECT count(*),sum(adet) FROM siparis;`,
      packages: "sqlite3",
      tasks: [
        {
          action:
            "Bellekte geçici bir veritabanı açıp dosyadaki komutları sırayla okut. SEARCH satırındaki INTEGER PRIMARY KEY kayda erişim yoludur. Ada satırından sonra 1|2 bekle. Aynı fişle gelen ikinci istek yeni satır eklemez. Bu SQL örneği miktar uyuşmazlığını ayırmaz. Bitirme projesinde miktarı da denetleyeceğiz.",
          command: "sqlite3 :memory: < kayit.sql",
        },
        {
          action:
            "İki WHERE koşulunu ad='Ada' yapıp tekrar dene. İsim alanına ayrı bir indeks koymadık. SCAN görülürse SQLite bu kez tabloyu tarıyor.",
        },
      ],
      url: "https://www.sqlite.org/eqp.html",
    },
  },
  {
    title: "Git benzeri sürüm kontrol sistemi",
    href: "#/ders/13/01/03",
    problem:
      "Aynı başlangıçtan iki bağımsız çalışma üret. İçeriği, dosya adını ve geçmişteki yerini ayrı nesnelerle izle, ardından dalları birleştir.",
    model: "Bellekte çalışan dosya ve dal günlüğü",
    file: "gecmis.txt",
    source:
      "yaz ayar 1\ncommit temel\nbranch deney\nyaz sahne deniz\ncommit oyun\nswitch deney\nyaz fizik 9\ncommit hareket\nswitch main\nmerge deney",
    steps: [
      "yaz bir dosya hazırlar. commit o andaki dosyaların anlık görüntüsünü ve ebeveynini kaydeder. B içerik, T dizin ağacı, C kayıt etiketidir. Gerçek Git kimlik üretmek için nesnenin özetini kullanır.",
      "branch deney yeni bir işaretçi açar. switch hangi işaretçinin ilerleyeceğini seçer. İki dalın ayrı dosyalara yazdığını izde doğrula.",
      "merge değişiklikleri ortak atayla karşılaştırır. Aynı içerik birden fazla kayıtta aynı B etiketini alır. Tek bir dosyayı iki dalda farklı değiştirerek çakışmayı gözle.",
      "Kendi sürümünde başka bir dal aç ve tek tarafı ilerlet. Birleştirmede yeni kayıt üretmeden işaretçiyi ileri taşımak yeterlidir.",
    ],
    expect:
      "main → C4, deney → C3. C4’ün iki ebeveyni C2 ve C3’tür. ayar, sahne ve fizik birlikte görünür.",
    hint: "Dal değiştirmeden önce çalışmanı commit ile kaydet. Model dosya silme ve satır düzeyinde birleştirmeyi kapsamaz. Her çalıştırmada geçmiş betikten kurulur.",
    next: "İki dalın aynı dosyayı değiştirmesi gibi iki başvurunun aynı veriyi değiştirmesi de sorun yaratabilir.",
  },
  {
    title: "Rust ile güvenli görev kuyruğu",
    href: "#/ders/14/01/02",
    problem:
      "Kuyruğun ilk öğesine bakarken biri o öğeyi çıkarırsa elimizdeki başvuru neyi gösterir? Okumanın nerede bittiğini açıkça belirt.",
    model: "Ödünç alma modeli",
    file: "odunc.txt",
    source: "ekle A\nekle B\noku\nbırak\nçıkar",
    steps: [
      "ekle sona bir öğe koyar. oku, ilk öğeye paylaşılan bir başvuru tutar. Başvuru öğenin sahibi değildir.",
      "bırak okuma süresini bitirir. Şimdi çıkar kuyruğu değiştirebilir. İzde A çıktıktan sonra B’nin öne geldiğini gör.",
      "bırak satırını kaldır. Model açık bir okuma sürerken yapıyı değiştirmeye izin vermez. Rust çoğu durumda son kullanımı bulur, özel bir bırak komutu istemez.",
      "Yeni sürümünde üçüncü bir görev ve ikinci bir okuma ekle. Ardından gerçek Rust örneğinde ilk başvuruyu değişiklikten sonra tekrar kullanmayı dene.",
    ],
    expect:
      "Ön A, çıkan A, kalan B. Yereldeki VecDeque iki uçtan ekleme ve çıkarmayı destekler.",
    hint: "Kuyruğa önce bir öğe ekle. Ödünç varken sona eklemek de yazmadır, çünkü bellek yerleşimi değişebilir.",
    next: "Sayıların temsili, derleme, kuyruk ve bellek yönetimi aynı işletim sisteminde buluşacak.",
    local: {
      title: "Rust ile VecDeque derle",
      file: "kuyruk.rs",
      code: `use std::collections::VecDeque;

fn ekle(q: &mut VecDeque<String>, isim: &str) -> bool {
    if q.iter().any(|x| x == isim) { return false; }
    q.push_back(isim.to_owned());
    true
}

fn iptal(q: &mut VecDeque<String>, isim: &str) -> Option<String> {
    let sira = q.iter().position(|x| x == isim)?;
    q.remove(sira)
}

#[test]
fn bekleyen_isler() {
    let mut q = VecDeque::new();
    assert_eq!(q.pop_front(), None);
    assert!(ekle(&mut q, "A"));
    assert!(!ekle(&mut q, "A"));
    assert!(ekle(&mut q, "B"));
    assert!(ekle(&mut q, "C"));
    assert_eq!(iptal(&mut q, "B").as_deref(), Some("B"));
    assert_eq!(iptal(&mut q, "B"), None);
    assert_eq!(q.pop_front().as_deref(), Some("A"));
    assert_eq!(q.pop_front().as_deref(), Some("C"));
    assert_eq!(q.pop_front(), None);
}

fn main() {
    let mut kuyruk = VecDeque::new();
    assert!(ekle(&mut kuyruk, "A"));
    assert!(ekle(&mut kuyruk, "B"));
    assert!(ekle(&mut kuyruk, "C"));
    assert_eq!(iptal(&mut kuyruk, "C").as_deref(), Some("C"));
    let on = kuyruk.front().expect("bos kuyruk");
    println!("on {}", on);
    let cikan = kuyruk.pop_front().expect("bos kuyruk");
    println!("cikan {}", cikan);
    println!("kalan {}", kuyruk.front().expect("bos kuyruk"));
}`,
      packages: "rustc",
      tasks: [
        {
          action:
            "Derleyicinin sürümünü kontrol et. 2021 dil sürümü için rustc 1.56 veya üstü gerekir.",
          command: "rustc --version",
        },
        {
          action:
            "Kaynağı bir çalıştırılabilir dosyaya çevir. Derleme başarılıysa ardından gelen komut üç satır yazdırır. on A, cikan A, kalan B.",
          command: "rustc --edition=2021 kuyruk.rs -o kuyruk && ./kuyruk",
        },
        {
          action:
            "05. projedeki denemeleri Rust ile çalıştır. Boş kuyruk, tekrarlanan kimlik, iptal ve kalan sırayı denetleyen testin 1 passed yazması gerekir. iptal işlevinde bulunan sıra yerine 0 verip hatayı gözle. Sonra değişikliği geri al.",
          command:
            "rustc --edition=2021 --test kuyruk.rs -o denetle && ./denetle",
        },
        {
          action:
            'println!("on {}", on); satırını let cikan satırının altına taşı. Kaydet ve aynı komutu tekrarla. E0502 uyarısı ilk başvurunun hâlâ kullanıldığı sırada kuyruğun değiştirildiğini gösterir. && hata durumunda eski programı çalıştırmaz.',
        },
        {
          action:
            "Okuma satırını geri koy ve tekrar derle. Başvuru artık çıkarma öncesinde son kez kullanılıyor. Rust verinin saklandığı yer değişmeden önce okumayı tamamlayabildiğini bilir.",
        },
      ],
      url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
    },
  },
  {
    title: "Atlasia eğitim işletim sistemi",
    href: "#/ders/15/07/04",
    problem:
      "Ambara 255 çuvaldan sonra bir çuval daha geldiğinde ekran sıfır gösteriyor. Önce sınırı dene, sonra stok defterinde kesintiye ve tekrarlı fişlere dayanıklı bir program oluştur.",
    model: "Aynı kaynaktan iki ayrı yürütme",
    file: "proje15.at",
    source: "let a = 255\nlet b = 1\nprint(a + b)",
    steps: [
      "let bellekte adlandırılmış bir değer oluşturur. print parantez içindeki ifadeyi hesaplar ve sonucu yazar. Çalıştır iki hedef için derler, ayrı işlemcilerde yürütür.",
      "İkilik 11111111’e 1 eklenince 1 00000000 oluşur. Atlas-8’de ADD’in C bayrağı elde bilgisini tutar ama yazmaca yalnız sekiz sıfır sığar. İşaretsiz toplam aralığı aşar. İşaretli yorumda ise −1 + 1 = 0 olduğundan V taşma bayrağı kapalıdır.",
      "Atlas-32’nin yazmacında dokuzuncu bite yer var. a değerini 254 yap. Artık iki sonuç da 255. Sonra kendi programını yaz veya derleyici dersinde Karşılaştır’ı kullan.",
      "Terminale aktar ile kaynak dosyasını aç. Örneğin proje15.at için cat proje15.at kaynağı okur, atlasc proje15.at derler, ./proje15 çalıştırır. Terminaldeki düğmeler gerçek dosya adını gösterir.",
      "Süreci bitmeden incelemek için bu kez başlat proje15 seç. ps, bellek ve bloklar ile hazır işleri, ayrılan bölümleri ve dosyaları bul. adım bir komut yürütür. sürdür sonuca kadar ilerler.",
    ],
    expect:
      "Başlangıç programında Atlas-8 çıktısı 0, Atlas-32 çıktısı 256’dır. Terminalde yeniden derlediğin program da 256 yazar.",
    hint: "Sayı sabitleri 0–255 arasındadır. 256 üretmek için 255 + 1 kullan. Bir iletide yalnız ilk 256 karakter kodu desteklenir. Terminalden ayrılınca süreçler biter, kaynak ve proje sürümün kalır.",
    next: "Projelerim’den JSON yedeği alarak ders notlarını, programını ve AtlasFS’deki dosyalarını birlikte saklayabilirsin.",
  },
];

// Each variation can be opened without replacing an existing project draft.
export const trials = [
  {
    title: "Tüm dört bitlik çiftler",
    source: guides[0].source.replace("K1 K5", "K1 K1"),
    instruction:
      "K9’un ikinci girişi değişti. 0–15 arasındaki sayılardan yapılan 256 çiftte ilk sapmayı bul. K5’i geri bağla. Alt dört bitin değeri ile eldenin 16 katı her çiftin toplamını vermeli.",
  },
  {
    title: "Devre ile komutu karşılaştır",
    source: guides[1].source
      .replace("13", "255")
      .replace("COPY R1, R0", "MOV R1, 1"),
    instruction:
      "İlk ADD sonrasında R0 sıfır ve C bir olmalı. Devrede topla düğmesiyle aynı girdileri kapılardan geçir. Elde ilk hangi sütunda doğdu? 127 ve 1 ile işaretli taşmayı da gözle.",
  },
  {
    title: "Etiketi onar",
    source: guides[2].source.replace("JNZ tur", "JNZ tekrar"),
    instruction:
      "Çevirici beşinci satırdaki tekrar etiketini bulamaz. Hata satırını seç, hedefi tur yap ve yeniden çalıştır. Ekranda 3 bekle. Sonra iki NOP ekleyip hedef adresi denetle.",
  },
  {
    title: "Taşmayı görünür kıl",
    source: guides[3].source.replace("R0, 5", "R0, 255"),
    instruction:
      "Modelde 255 + 3 sonucu 2 olur. Yerel C programında ./hesap 255 + 3 çıktısı 258 olmalı. Hatalı giriş, sıfıra bölme ve taşma durumlarını C17 rehberindeki komutlarla dene.",
  },
  {
    title: "Sıradaki işi iptal et",
    source: "FIFO\nA 1\nB 1\nC 1\niptal B",
    instruction:
      "Çalışmadan önce B’yi çıkar. A → C kalmalı. iptal A ve iptal C ekleyip boş kuyruğu gör. Sonra A 1 satırını art arda iki kez yaz. Aynı anda bekleyen iki işe aynı adı veremezsin.",
  },
  {
    title: "Boş akışı say",
    source: guides[5].source.replace("grep Linux", "grep Atlas"),
    instruction:
      "grep hiçbir satır göndermediğinde wc -l sıfır yazmalı. Sonuna Atlas satırı ekle ve tekrar çalıştır. Ardından yerel hat.sh dosyasındaki aramayı değiştir.",
  },
  {
    title: "Adımı yarıya indir",
    source: "yörünge 0.05 1 20\nkuruş 0000001 0000001",
    instruction:
      "Aynı sürede enerji farkını iki adım boyunda karşılaştır. İki ayrı kuruşu yarıya bölüp her satırı yukarı yuvarlarsan 2 kuruş, toplamı bölünce 1 kuruş elde edersin. İzde iki sonucu da bul.",
  },
  {
    title: "İfadeyi derle",
    source: "sözlük kur iken bitir göster\nkur t = 2 + 3 * 4\ngöster(t)",
    instruction:
      "Belirteçler, ifadenin parçalarıdır. Ağaçta çarpmanın toplamanın içinde olduğunu bul. 14 görmelisin. Parantezle önce 2 ile 3’ü topla. Çıktı 20 olmalı.",
  },
  {
    title: "Zaman dilimini değiştir",
    source: guides[8].source.replace("dilim 2", "dilim 1"),
    instruction:
      "Başlangıçta en uzun bekleme 7, ortalama yaklaşık 6,67 birim. Birer birimlik dilimlerde bekleme ve sayfa hatası nasıl değişiyor? Aynı işlerle farklı çerçeve sayıları dene.",
  },
  {
    title: "Geçiş süresini ölç",
    source: guides[9].source.replace("mesaj", "mesaj 3"),
    instruction:
      "Modelde her ok üç zaman birimi sürsün. Tek okumada 8 × 3 = 24 birim geçer. çağrı 3 ile 18 birim yeter. Ayrı sunucuya geçmenin ek maliyetini ve hatayı bir hizmetle sınırlamanın yararını yaz.",
  },
  {
    title: "Süreçleri adım adım izle",
    source: guides[10].source
      .replace("dilim 1", "dilim 3")
      .replace("adım\nps", "adım\nadım\nps"),
    instruction:
      "Dilim üç komutken iki adımdan sonra ikinci sürecin komut sayacı hâlâ başlangıçta olmalı. Yerel rehberle xv6 çekirdeğinde getpid çağrılarını say. Kaynak değişiminden önce ve sonra aynı programı çalıştır.",
  },
  {
    title: "Kaybolan onayı yeniden iste",
    source: "sipariş 7 2 kayıp\nsipariş 8 3 onay",
    instruction:
      "İlk sipariş sunucuya ulaşır, onayı yolda kaybolur. Aynı numarayla tekrar gönderilince iki ayrı siparişte toplam 5 ürün kalmalı. İlk satırı kopyala ve bu kez miktarı değiştirerek çelişkiyi dene.",
  },
  {
    title: "Çakışmayı çöz",
    source: guides[12].source.replace("yaz fizik 9", "yaz sahne orman"),
    instruction:
      "Ortak ata C1. İki dal sahne dosyasına farklı içerik yazıyor. Aynı metinde anlaşmak için iki satırda da deniz yaz ve çalıştır. Yeni kaydın iki ebeveynini izde bul.",
  },
  {
    title: "İptali ödünç alma ile birleştir",
    source: "ekle A\nekle B\nekle C\noku\nbırak\niptal B\nçıkar\nçıkar\nçıkar",
    instruction:
      "05. projedeki gibi A ve C çıkar. Üçüncü çıkarmada kuyruk boştur. B’yi iki kez ekle ve hatayı bul. Sonra bırak satırını iptalin altına taşıyıp neden yazamadığını incele.",
  },
  {
    title: "Stok programını küçült",
    source: "let stok = 255\nstok = stok + 1\nstok = stok - 2\nprint(stok)",
    instruction:
      "İki işlemci de sonunda 254 yazar. İlk toplama sonrasına print(stok) ekle ve geçici taşmayı bul. Stok defterinde aynı fişleri dene. Sınırdaki hatayı bir arkadaşına göster, nerede duraksadığını yaz ve düzeltmeni yeniden denetle.",
  },
];

// Preserve the original guide tuples for lesson links and existing consumers.
export const projects = guides.map((g) => [g.title, g.problem, g.next, g.href]);
