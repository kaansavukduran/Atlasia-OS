// Capacity applies to the configuration named here. In a CPU entry we give
// addressable limits separately from RAM fitted by the computer manufacturer.
export const historyMachines = [
  {
    name: "Pascaline",
    year: "1642",
    team: "Blaise Pascal · Fransa",
    lab: 360,
    spec: "Sayılar dişli konumlarında saklanır. Her basamak ayrı bir göstergeye bağlıdır. Bazı örneklerde kadranların bölümleri dönemin para birimlerine uygundur.",
    io: "Sayı elle çevrilen kadranlardan girilir, sonuç pencerelerden okunur. Düzenin yapısı yapabileceği işlemleri belirler.",
    trade:
      "Elde aktarımını hesap yapan kişiden mekanizmaya taşıdı. Çark sayısı sabit olduğundan son basamaktan sonraki değeri saklamak için ek düzen gerekir.",
    url: "https://www.britannica.com/technology/Pascaline",
  },
  {
    name: "Kademeli hesap makinesi",
    year: "1670’ler",
    team: "Gottfried Wilhelm Leibniz",
    lab: 362,
    spec: "On konumlu kadranlarda onluk sayılar. Basamak başına ne kadar ekleneceğini kademeli silindirdeki dişler belirler.",
    io: "Kullanıcı sayıyı ayarlar, kolu döndürür ve basamak konumunu değiştirir. Sonuç biriktirici kadranlarda kalır.",
    trade:
      "Çarpma, aynı miktarı yeniden girme yükünden kurtuldu. Turların ve basamak kaydırmalarının sırasını hâlâ birinin yönetmesi gerekiyordu.",
    url: "https://www.britannica.com/technology/Step-Reckoner",
  },
  {
    name: "Jacquard düzeni",
    year: "1804",
    team: "Joseph Marie Jacquard · Lyon",
    lab: 364,
    spec: "İplik seçimini kartların üzerindeki delik konumları taşır. Bir kartta seçilebilen konum sayısı fiziksel düzene bağlıdır.",
    io: "Sırayla okutulan kartlar ipliklerin hareketini denetler. Deste değiştiğinde aynı tezgâhta başka desen dokunur.",
    trade:
      "Bir deseni yeniden kurma işini azalttı. Bu fikir Babbage’ın işlemleri kartlarla tarif etme tasarımına da ilham verdi.",
    url: "https://www.scienceandindustrymuseum.org.uk/objects-and-stories/jacquard-loom",
  },
  {
    name: "Fark Makinesi No. 1",
    year: "1822",
    team: "Charles Babbage · Fark Makinesi projesi",
    lab: 365,
    spec: "Kapasite tasarımla birlikte değişti. 1830 çizimleri altı fark mertebesi ve on altı onluk basamak öngörüyordu. Her basamak için bir çark gerekiyordu.",
    io: "İlk değerler ve farklar ayarlanır. Ardışık toplama işlemlerinin sonuçlarını bağlı bir baskı düzeneği tabloya geçirecekti.",
    trade:
      "Çarpma düzeneği gerektirmeden tablolar üretmeyi hedefledi. Baskı bölümüyle birlikte on binlerce parça gerektiren proje tamamlanamadı.",
    url: "https://www.computerhistory.org/babbage/engines/",
  },
  {
    name: "Analitik Makine",
    year: "1837",
    team: "Charles Babbage · Birden fazla tasarım sürümü var.",
    lab: 366,
    spec: "Onluk çark sütunları sayıları bir depoda tutar. Bir değirmen dört aritmetik işlemi uygular. Bu bir mekanik bilgisayar tasarımıdır.",
    io: "Delikli kartlar işlemleri ve kullanılacak sütunları belirtir. Ara değerlerin yeniden kullanılabilmesi, aynı hesap dizisinin tekrarına olanak verir.",
    trade:
      "Özel hesap tablosundan genel bir işlem tarifine geçişi gösterir. Lovelace’ın 1843 tarihli notları bu makineyi programlamanın nasıl olacağını tartışır.",
    url: "https://www.fourmilab.ch/babbage/sketch.html",
  },
  {
    name: "Hollerith tabülatörü",
    year: "1890",
    team: "Herman Hollerith · ABD nüfus sayımı",
    lab: 370,
    spec: "Kayıtların özellikleri kart konumlarında tutulur. Elektrik bağlantıları seçilen kayıtların mekanik sayaçlara eklenmesini sağlar.",
    io: "Kart okuyucu deliklere denk gelen pimlerle devreyi tamamlar. Sonuç kadranlardan okunur. Kartın alanlarını ve sayılacak grupları önceden seçmek gerekir.",
    trade:
      "Kayıtları yeniden kullanarak başka istatistikler çıkarmak kolaylaştı. IBM’in daha sonra yaygınlaştırdığı 80 sütunlu kart 1928’e aittir.",
    url: "https://www.ibm.com/history/punched-card",
  },
  {
    name: "Apollo Guidance Computer · Block II",
    year: "1969",
    team: "MIT Enstrümantasyon Laboratuvarı · Apollo 11",
    lab: 372,
    spec: "Sözcük başına 15 veri biti ve bir eşlik biti. 36.864 sabit ve 2.048 yazılabilir sözcük. İşaretli tam sayılar için birin tümleyeni kullanılır.",
    io: "Programcılar simgesel komutlarla çalıştı. Astronotlar DSKY üzerinden işlemleri ve verileri sayısal kodlarla seçti.",
    trade:
      "Kısıtlı adres alanında bellek bankaları kullanıldı. Kritik görevleri zamanında çalıştırma sorunu günümüz gerçek zamanlı sistemlerinde de vardır.",
    url: "https://www.ibiblio.org/apollo/assembly_language_manual.html",
  },
  {
    name: "Intel 4004 · MCS-4",
    year: "1971",
    team: "Intel ve Busicom · Federico Faggin, Ted Hoff, Stan Mazor, Masatoshi Shima",
    lab: 373,
    spec: "Dört bitlik işlem birimi, on altı adet dört bitlik indis yazmacı. 12 bitlik program sayacı 4.096 program baytını seçebilir. Bellek ayrı yongalardadır.",
    io: "Program 4001 sabit bellek yongalarında, değişen veriler 4002’de tutulabilir. Busicom hesap makinesinde tuş ve yazıcı işlemlerini yazılım yönetiyordu.",
    trade:
      "Dört bit bir onluk rakamı taşır. Daha geniş sayılar için birden çok adım gerekir. Program değiştirerek aynı tasarımı başka hesap işlerine uyarlamak mümkün oldu.",
    url: "https://www.4004.com/research/mcs4/",
  },
  {
    name: "Xerox Alto",
    year: "1973",
    team: "Xerox PARC · Charles Thacker ve ekip arkadaşları",
    lab: 374,
    spec: "İlk Alto’da 16 bitlik aritmetik ve 128 KiB ana bellek. Tek renkli nokta ekranının görüntüsü bu belleğin neredeyse yarısını kullanıyordu.",
    io: "Klavye, üç düğmeli fare, dikey ekran, çıkarılabilen disk ve Ethernet. Görüntü belleği üzerinden yazı ve çizgiler aynı sayfada düzenlenebildi.",
    trade:
      "Her nokta üzerinde denetim çıktı biçimini ekranda görmeyi kolaylaştırdı. Daha sonraki grafik arayüzlere esin verdi. Alto II XM gibi sürümlerin bellek miktarı farklıdır.",
    url: "https://www.righto.com/2016/06/y-combinators-xerox-alto-restoring.html",
  },
  {
    name: "Intel 8080",
    year: "1974",
    team: "Intel · Sekiz bitlik mikroişlemci",
    lab: 375,
    spec: "Biriktirici sekiz bit, adresler 16 bit. 64 KiB adreslenebilir alanın ne kadarına bellek takılacağı bilgisayar tasarımına bağlıdır.",
    io: "ADD ve ADC toplamada elde aktarımını denetler. IN ve OUT komutları giriş ve çıkış bağlantı noktalarını seçer. CP/M bu işlemci ailesiyle çalıştı.",
    trade:
      "Tek baytlık işlemlerden daha geniş sayılar kurulabilir. İşlem adımı ve saklanacak ara değer sayısı artar. Atlas-8 ile komut kodları farklıdır.",
    url: "https://www.pastraiser.com/cpu/i8080/i8080_opcodes.html",
  },
  {
    name: "Apple I",
    year: "1976",
    team: "Steve Wozniak · Apple Computer",
    lab: 377,
    spec: "Sekiz bitlik MOS 6502 ve tüm bellek yuvaları dolu kartta 8 KiB dinamik RAM. BASIC yorumlayıcısı bu alanın yaklaşık yarısını kullanabiliyordu.",
    io: "Video çıkışı kartta bulunuyordu. Kullanıcı klavye, ekran ve güç bağlantılarını kendisi sağlıyordu. Küçük bir izleyici programıyla bellek okunup değiştirilebiliyordu.",
    trade:
      "Tek kart üzerinde etkileşimli programlama kolaylaştı. Eksik parçaları temin etme ve kurulum yükü hobi kullanıcılarını aşıp geniş kitleye ulaşmayı sınırlıyordu.",
    url: "https://www.apple2history.org/history/ah02/",
  },
  {
    name: "Apple II",
    year: "1977",
    team: "Apple Computer · Steve Wozniak ve ekip arkadaşları",
    lab: 377,
    spec: "6502, ilk sunulan sistemlerde 4 KiB RAM. Bellek yongalarına bağlı olarak ana kartta 48 KiB’a kadar çıkılabiliyordu.",
    io: "Kasa ve klavye hazırdı. 40 sütun, 24 satır metin, renkli grafikler ve kaset bağlantısı vardı. BASIC sabit bellekte sunuldu.",
    trade:
      "Kullanıcı açılışta program girebiliyordu. Ekran verisi de kıt bellek alanından pay alır. Genişleme yuvaları farklı çevre aygıtlarına geçişi kolaylaştırdı.",
    url: "https://www.apple2history.org/history/ah03/",
  },
  {
    name: "Intel 8086 ve 8088",
    year: "1978–1979",
    team: "Intel · İlk x86 ailesi",
    lab: 378,
    spec: "16 bitlik yazmaçlar ve 20 bitlik adreslerle 1 MiB fiziksel adres alanı. 8086 dışarıda 16, 8088 ise 8 bitlik veri yolu kullanır.",
    io: "Makine komutları bellekte durur. Adres ve veri aynı bağlantıların bazılarını farklı zamanlarda kullanır. 8086 tek adreste başlayan bir sözcüğü iki aktarımda toplar.",
    trade:
      "8088 daha dar donanım yoluna uyum sağladı, ancak sözcük okumaları için iki aktarım gerekti. IBM PC’de bu işlemci kullanıldı.",
    url: "https://www.righto.com/2023/07/8086-pins.html",
  },
  {
    name: "IBM PC · 5150",
    year: "1981",
    team: "IBM · Boca Raton ekibi",
    lab: 379,
    spec: "Yaklaşık 4,77 MHz Intel 8088. İlk yapılandırmalar 16 KiB RAM ile başlayabiliyordu. İşlemcinin seçebildiği toplam adres alanı takılı RAM’den büyüktü.",
    io: "Klavye ve görüntü bağdaştırıcısı yanında yapılandırmaya göre disket sürücüsü ve yazıcı. BASIC ve PC DOS farklı program çalıştırma yolları sunuyordu.",
    trade:
      "IBM teknik bağlantı bilgilerini yayımladı. Başka üreticilerin çevre aygıtı yapabilmesi ve yazılım uyumluluğu yeni bir pazarın büyümesine katkı sağladı.",
    url: "https://www.ibm.com/history/personal-computer",
  },
  {
    name: "Commodore 64",
    year: "1982",
    team: "Commodore · MOS Technology",
    lab: 380,
    spec: "Yaklaşık 1 MHz hızında sekiz bitlik 6510 işlemci ve 64 KiB RAM. VIC-II görüntü, SID ses üretimi görevlerini üstlenir.",
    io: "Klavye, oyun kolu bağlantıları, video ve ses çıkışı. BASIC üzerinden bellek konumlarına değer yazılarak donanım ayarları değiştirilebilirdi.",
    trade:
      "Hareketli şekillerin konumunu donanımda tutmak oyunlarda işlemciyi rahatlattı. Aynı anda kullanılabilen şekil sayısı ve görüntü belleği sınırlıydı.",
    url: "https://www.c64-wiki.com/wiki/C64",
  },
  {
    name: "Amiga 1000",
    year: "1985",
    team: "Commodore Amiga",
    lab: 381,
    spec: "Motorola 68000, 32 bit yazmaçlar ve 16 bit dış veri yolu. Ana kartta özel yongaların da eriştiği 256 KiB bellek, ön genişletmeyle 512 KiB.",
    io: "Fare, klavye, disket, renkli görüntü ve stereo ses. Grafik işlemlerinde blitter denetim yazmaçlarıyla veri alanları ve mantık işlevi seçilebilirdi.",
    trade:
      "Özel yongalar ana işlemciyle eşzamanlı çalışabilir. Paylaşılan belleğe erişim sıraya girebildiği için her aktarım ücretsiz değildir.",
    url: "https://amiga.resource.cx/mod/a1000.html",
  },
  {
    name: "ARM1",
    year: "1985",
    team: "Acorn Computers · Sophie Wilson ve Steve Furber",
    lab: 382,
    spec: "32 bitlik işlem birimi ve 26 bitlik adresler. Seçilebilecek adres alanı 64 MiB. Bu, prototipte takılı bellek miktarını göstermez.",
    io: "Veri yolundan okunan girdiler yazmaçlara alınır. Kaydırma birimi birçok komutta ikinci girdiyi işlemden önce kaydırabilir.",
    trade:
      "Dizi adresi gibi hesapları az sayıda komutta ifade etmeye yardım etti. Günümüzün ARM tabanlı yongaları bu ilk prototipten farklı komut kümeleri ve adres genişlikleri kullanır.",
    url: "https://www.righto.com/2015/12/reverse-engineering-arm1-ancestor-of.html",
  },
  {
    name: "Apple M1",
    year: "2020",
    team: "Apple · Mac için M1 ailesinin ilk sürümü",
    lab: 387,
    spec: "64 bit ARM mimarisi. Dört performans ve dört verimlilik çekirdeği, tümleşik grafik birimi ve birleşik bellek. İlk Mac seçeneklerinde 8 veya 16 GB bellek.",
    io: "İşlemci ve grafik birimi aynı veri havuzunu kullanabilir. Görüntü ve medya işleme birimleri yonga üzerindedir. Haricî aygıt bağlantıları Mac modeline göre değişir.",
    trade:
      "Bazı veri kopyaları ortadan kalkar. Aynı alana eşzamanlı erişim için iş sırasını belirlemek gerekir. Deney yalnızca bir görüntü için açık kopyaları sayar.",
    url: "https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/",
  },
];
