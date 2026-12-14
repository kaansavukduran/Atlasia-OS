import { models } from "./historyModels";

export const historyLabs: Record<string, string> = Object.fromEntries(
  Object.entries(models).map(([key, m]) => [key, m.name]),
);
type Source = [string, string];
type Entry = {
  year: string;
  title: string;
  lab: string;
  input: number[];
  source: Source;
  problem: string;
  intro: string;
  head: string;
  detail: string;
  extra: string;
  task: string;
  walk: string;
  depth: string;
  bridge: string;
};

const pascal: Source = [
  "Britannica · Pascaline",
  "https://www.britannica.com/technology/Pascaline",
];
const engines: Source = [
  "Computer History Museum · Babbage’ın makineleri",
  "https://www.computerhistory.org/babbage/engines/",
];
const boole: Source = [
  "George Boole · An Investigation of the Laws of Thought",
  "https://www.gutenberg.org/ebooks/15114",
];
const deck = [9, 5, 14, 10, 6, 1];
const entries: Entry[] = [
  {
    year: "1642",
    title: "Pascaline",
    lab: "pascaline",
    input: [99, 1],
    source: pascal,
    problem:
      "Bir vergi defterinde yüzlerce tutarı topladığını düşün. Bir satırda eldeyi unutursan sonraki bütün toplamlar yanlış çıkar. Bir çark, tam o anda komşusunu ilerletebilir mi?",
    intro:
      "Blaise Pascal, vergi işleriyle uğraşan babasının hesap yükünü hafifletmek için 1642’de bir makine üzerinde çalışmaya başladı. Pascaline’de sayıları kadranları çevirerek giriyor, sonucu küçük pencerelerden okuyordun.",
    head: "Bir tur, bir onluk",
    detail:
      "Sağdan sola üç çarkımız var. Birler tek tek sayar. Onlar onluk paketleri, yüzler yüzlük paketleri tutar. 099 yazısını dokuz onluk ve dokuz birlik diye oku. Baştaki sıfır henüz bir yüzlük olmadığını söylüyor.",
    extra:
      "Her çarkın on konumu var. Sağdaki çark 9’dan sonra 0’a döndüğünde on birlik birikir. Bunları soldaki çarka tek adım olarak devretmeye **elde taşıma** diyoruz.",
    walk: "Çalıştır ile 99 + 1 işlemini izle. Başa al ile 099’a dön. Şimdi Adım’a bir kez bas. Sağ çark 0, elde 1 oldu. İkinci adımda onlar da sıfırlanır. Üçüncü adımda solda 1 belirir. Geri ile bu son hareketi geri sar.",
    task: "Başlangıcı 98 yapıp 1 ekle. Bu kez neden yalnız bir çark ilerledi? Kendi sayını denemek için iki girişten birini değiştir ve Çalıştır’a bas.",
    depth:
      "İlk adımda göstergede 090 okursun. Yoldaki onluğu da sayınca 90 + 10 = 100 eder. İkinci adımda elde artık bir yüzlüktür. Bu çizim işlemi öğrenmek için zamanı yavaşlatır. Pascaline’in para hesaplarında kullanılan örneklerinde farklı sayıda konumu olan çarklar da vardı. Bugünün işlemcisi aynı aktarımı elektrik sinyaliyle yapar.",
    bridge: "En soldaki çark da 9 ise son eldeyi nerede saklayabiliriz?",
  },
  {
    year: "1642",
    title: "Mekanik elde taşıma",
    lab: "pascaline",
    input: [999, 1],
    source: pascal,
    problem:
      "Bir sayaç yalnız üç rakam gösterebiliyor. Üzerinde 000 gördüğünde gerçekten sıfırda mı, yoksa az önce sınırı mı aştı?",
    intro:
      "Pascal’ın düzeninde bir basamağın hareketi başka bir basamağı tetikler. 249’a 1 eklerken iki basamak değişir. 299’da aynı işlem üç basamağa yayılır. Taşımanın ne kadar uzağa gideceğini başlangıç belirler.",
    head: "Gösterge ile toplamı ayır",
    detail:
      "En soldaki yüzler çarkından çıkan elde 1.000 değerindedir. Onu gösterecek dördüncü çarkı takmadık. Bu yüzden hem üç çarkı hem de son elde bilgisini okumak gerekir.",
    extra:
      "Ekrandaki 1, ara adımlarda bir sonraki çarka giden işarettir. Ancak en soldan da çıkarsa gösterge kapasitesinin aşıldığını kanıtlar.",
    walk: "999 + 1 örneğini Çalıştır. Başa al, Adım ile önce 990’ı, sonra 900’ü, sonunda 000’ı oku. Geri ile son elde çıkmadan önceki konuma dön. Henüz işlenmemiş yüzlüğü hesaba kat.",
    task: "998 + 1 ve 998 + 2 dene. Sonucun görünür bölümü küçülürken gerçek toplam neden büyüdü?",
    depth:
      "Üç onluk basamak 10 × 10 × 10 = 1.000 durum verir. Toplamı 1.000’e böldüğünde kalan, göstergede gördüğün sayıdır. Bölüm dışarıdaki eldededir. Sonuç ve elde için ayrı alan ayırmak, işlemcideki taşıma bayrağının da işlevidir. Sekiz ikili basamaklı bir makinede bu sınır 256 olur.",
    bridge:
      "Çarkları her seferinde yeniden ayarlamadan aynı sayıyı defalarca ekleyebilir miyiz?",
  },
  {
    year: "1670’ler",
    title: "Leibniz’in hesap makinesi",
    lab: "cylinder",
    input: [23, 4],
    source: [
      "Britannica · Step Reckoner",
      "https://www.britannica.com/technology/Step-Reckoner",
    ],
    problem:
      "Bir kumaşçı dört müşteriye 23’er metre kumaş satıyor. 23’ü dört kez girmek hem yavaş hem de yanlış bir rakam çevirme ihtimalini artırıyor.",
    intro:
      "Gottfried Wilhelm Leibniz, 1670’lerde bir ayarı birçok kez kullanacak bir çarpma düzeni geliştirdi. Kademeli silindirin farklı uzunluktaki dişleri sayesinde bir turda kaç dişin karşı çarka değeceği seçilebiliyordu.",
    head: "Ayarlamak ve yürütmek",
    detail:
      "23 için onlar basamağına iki, birler basamağına üç adım gerekiyor. Ayarı sabit tutup kolu çevir. Her tur aynı miktarı ekler. Çarklarda o ana kadar biriken toplamı okursun.",
    extra:
      "Bu deney kolun tam turlarını sayar. Gerçek bir silindirin diş teması ve mekanik sürtünmesi çizimde yer almıyor.",
    walk: "Çalıştır ile dört turu izle. Başa alıp Adım ile 23, 46, 69, 92 sırasını yeniden kur. Geri ile son turu çıkar. 92’den eksilen miktar neden yine 23?",
    task: "Tur sayısını 3 yap. Ardından 8 × 3 ile 3 × 8’i karşılaştır. Sonuç aynı kalırken kol kaç tur döndü?",
    depth:
      "Bu yöntemin maliyeti ikinci çarpan kadar turdur. Çok basamaklı bir çarpan için düzeneği kaydırmak büyük kazanç sağlar. 23 × 14 için dört kez 23, sonra bir basamak sola kaydırıp bir kez 230 eklemek yeter. Toplam 322. Bugün ikili çarpma algoritmalarında da basamak kaydırma ve toplama birlikte kullanılır.",
    bridge:
      "Leibniz’in makinesi onluktu. Hesap yapmak için gerçekten on ayrı rakama ihtiyacımız var mı?",
  },
  {
    year: "1703",
    title: "İkili sayı sistemi",
    lab: "binaryWheel",
    input: [13],
    source: [
      "Leibniz · İkili aritmetiğin açıklaması, İngilizce çeviri",
      "https://www.leibniz-translations.com/binary",
    ],
    problem:
      "Bir telden yalnız açık ya da kapalı bilgisi alabildiğini düşün. Bu iki işareti yan yana koyarak 13 gibi bir sayıyı nasıl iletirsin?",
    intro:
      "Leibniz 1703 tarihli çalışmasında yalnız 0 ve 1 ile hesap yapmayı açıkladı. Buradaki temel fikir, aynı rakamın konumuna göre farklı ağırlık taşımasıdır. Bu gösterime ikili sayı sistemi denir.",
    head: "İkişerli paketler",
    detail:
      "Sağdaki konum birleri, sonra gelen ikileri, sonraki dörtleri sayar. Her iki paket birleşip bir büyük paket eder. Bir konuma yazdığın 1 o büyüklükte bir paket aldığını, 0 ise almadığını gösterir.",
    extra:
      "Tek bir ikili basamağa bugün **bit** diyoruz. Sekiz bit bir bayt eder. Kullanmadığımız soldaki konumlara sıfır koyuyoruz.",
    walk: "13 için Çalıştır’a bas. Başa alıp Adım ile 13’ü ikişerli ayır. Altı çift ve bir artan var. Sağa 1 yazdık. Altı çifti tekrar ikiye bölünce artan 0. Sonraki iki artan 1. Böylece 00001101, yani 8 + 4 + 1 çıktı.",
    task: "14’ü dene. Artanları bulduğun sırayla sağdan sola yerleştir. 15 ile 16 arasında kaç konum değişiyor?",
    depth:
      "Sayı = 2 × bölüm + kalan. Kalan yalnızca 0 veya 1 olabilir. Her bölüm bir sonraki adımın girdisidir. Baştaki sıfırları atarsan pozitif bir sayı için ilk sıfır bölüme kadar sürer. Sabit sekiz konumlu model 0 ile 255 arasını ayırt eder.",
    bridge:
      "İki farklı durumu kâğıtta saklayıp bir makineye okutursak hareketi de tarif edebilir miyiz?",
  },
  {
    year: "1804",
    title: "Jacquard tezgâhı",
    lab: "weave",
    input: [12, 18, 33, 33, 18, 12],
    source: [
      "Science and Industry Museum · Jacquard tezgâhı",
      "https://www.scienceandindustrymuseum.org.uk/objects-and-stories/jacquard-loom",
    ],
    problem:
      "Desenli kumaşta her sıra için farklı iplikleri yukarı çekmen gerekiyor. Binlerce sıradan oluşan bir deseni aynı biçimde ikinci kez nasıl dokursun?",
    intro:
      "Joseph Marie Jacquard, kendinden önceki dokuma düzenlerinden yararlanarak 1804’te patentini aldığı sistemde delikli kartlarla iplik seçimini kolaylaştırdı. Kartların sırası, tezgâhın hangi hareketleri tekrarlayacağını belirliyordu.",
    head: "Deliği harekete çevir",
    detail:
      "Dikey ipliğe çözgü, aradan geçirilen yatay ipliğe atkı denir. Modelde bir delik, o sütundaki çözgünün üstte görünmesini sağlar. Kapalı konumda atkının rengini görürsün.",
    extra:
      "Her satır bir kart. Soldan sağa altı konumdan istediğini del. Altı kartı sırayla okutunca küçük bir motif çıkacak.",
    walk: "Önce örneği çalıştırıp baklavayı gör. Başa al. Adım ile ilk karttaki 001100 dizisini oku. Yalnız ortadaki iki iplik üstte. İkinci kartta bu ikisi dışa açılır. Geri ile önceki dokumayı incele.",
    task: "İlk kartın sol köşesine bir delik aç. Çalıştır ve dokumada hangi karenin değiştiğini bul. Kendi baş harfini altı karta dağıtmayı dene.",
    depth:
      "Altı bağımsız delik bir sırada 2⁶ = 64 seçim sunar. Altı sıralık motifte 36 bit taşıyoruz. Aynı kartları döngüye bağlamak, her tekrar için yeni bir deste gerektirmez. Deliği 1 saymak kararımızdır. Okuyucunun mekanizması ters olsa aynı kartın yorumu da değişirdi. Bugünkü yazıcılarda da satır desenleri fiziksel harekete çevrilir.",
    bridge:
      "Dokumada sıradaki deseni sakladık. Bir sayı tablosunda sıradaki satırı makine kendisi bulabilir mi?",
  },
  {
    year: "1822",
    title: "Babbage ve Fark Makinesi",
    lab: "difference",
    input: [0, 1, 2],
    source: engines,
    problem:
      "Denizcinin kullandığı uzun bir hesap tablosunda tek bir yanlış satır bile sorun yaratabilir. Hesaplama ve kopyalama işini elle yapmak hataları çoğaltır.",
    intro:
      "Charles Babbage 1822’de farklar yardımıyla matematik tabloları üretme projesini duyurdu. Amacı çıkan değerleri otomatik olarak basmaktı. Döneminde ilk makinenin yalnızca bir bölümü tamamlandı.",
    head: "Çarpmadan kareleri bul",
    detail:
      "0, 1, 4, 9, 16 sırasındaki sayılar 0 × 0, 1 × 1, 2 × 2 diye gider. İki komşu sayı arasındaki farklar 1, 3, 5, 7. Bu farkların farkı ise hep 2.",
    extra:
      "Başlangıç değerini ve ilk artışı sakla. Değere artışı, sonra artışa ikinci farkı ekle. Böylece çarpma yapacak ayrı bir mekanizma gerekmez.",
    walk: "Çalıştır ile değer sütununu izle. Başa al ve iki adım ilerle. Önce 0 + 1 = 1, sonra 1 + 3 = 4 bulursun. Artış artık 5 olduğu için sıradaki değer 9.",
    task: "İkinci farkı 0 yap. Neden artık 0, 1, 2, 3 diye ilerliyor? İlk artışı 3 seçerek kendi tablonu kur.",
    depth:
      "Artışı yeni değerden önce güncellersen ilk sonuç 3 çıkar. İşlem sırası önemlidir. Gerçek tasarımda birden çok fark sütunu ve onluk çarklar vardı. Biz iki farkla sınırlıyız. Eşit aralıklı girdilerde ikinci dereceden ifadeler bu yöntemle tam izlenebilir. Başka işlevler için yaklaşım ya da daha fazla sütun gerekir.",
    bridge:
      "Yalnız bir tür tabloyu üretebilen düzeni farklı işlemler için nasıl programlarız?",
  },
  {
    year: "1837",
    title: "Analitik Makine",
    lab: "mill",
    input: [7, 4, 0],
    source: engines,
    problem:
      "Bir hesapta iki sayıyı topluyor, ötekinde onları çarpıyorsun. Her yeni hesap için dişlileri söküp bağlamak yerine neyi değiştirebilirsin?",
    intro:
      "Babbage’ın 1837’de tarif ettiği Analitik Makine tasarımında veriyi tutan depo ile aritmetiği yapan değirmen ayrılmıştı. Makine bütünüyle inşa edilmedi. Burada bu ayrımı küçük bir modelle çalıştıracağız.",
    head: "Sayı nerede, işlem nerede?",
    detail:
      "Depoda A ve B adlı iki yer ayır. İçlerine 7 ve 4 koy. Bir işlem kartı toplama ya da çarpmayı seçsin. Hangi sayılarla çalışılacağını belirten kartlar ise bu yerleri işaret etsin.",
    extra:
      "Değirmen sayıları alır ve bir sonuç üretir. C’ye yaz komutuyla bu sonuç daha sonra kullanılmak üzere saklanır. Bugünkü işlemci ve bellek ayrımını düşünmek için iyi bir örnektir.",
    walk: "Çalıştır ile C’nin 11 olduğunu gör. Başa al. Adım’a iki kere basınca 11 yalnızca değirmendedir. Üçüncü adımda C’ye aktarılır. Geri ile yazma öncesine dön.",
    task: "Aynı A ve B için işlem kartını Çarp yap. Hangi adımda ilk kez farklı bir sayı belirdi? Yeni bir ikili seçip iki işlemi de tekrarla.",
    depth:
      "Sayıların nereden okunacağı, hangi işlemin uygulanacağı ve sonucun nereye konacağı ayrı kararlardır. Model A ve B’yi korur. Bu, aynı veriyi tekrar okumayı kolaylaştırır fakat C için ek yer gerektirir. Tarihsel tasarımda denetim kartlardan geliyordu. Bugünkü saklı programlı bilgisayarlarda komutlar da bellekte yer alabilir.",
    bridge:
      "Bir defalık kart sırasını, ne kadar süreceğine kendisi karar veren bir tarife nasıl dönüştürürüz?",
  },
  {
    year: "1843",
    title: "Ada Lovelace ve algoritmalar",
    lab: "loopCards",
    input: [5, 0],
    source: [
      "Menabrea ve Lovelace · Sketch of the Analytical Engine, Not G",
      "https://www.fourmilab.ch/babbage/sketch.html",
    ],
    problem:
      "Bir hesabı başka birine anlatırken “böyle devam et” diyebilirsin. Makineye hangi değeri saklayacağını ve ne zaman duracağını da söylemen gerekir.",
    intro:
      "Ada Lovelace, Luigi Menabrea’nın Analitik Makine yazısını İngilizceye çevirirken kendi notlarını ekledi. 1843’te yayımlanan G notunda Bernoulli sayıları için işlem sırasını bir tabloda gösterdi.",
    head: "İşlemleri sıraya koy",
    detail:
      "Açık adımlardan oluşan çözüm tarifine algoritma, aynı adımları bir koşula bağlı olarak yeniden uygulamaya döngü denir. Biz daha küçük bir problem seçiyoruz. 1’den başlayarak bir sınıra kadar sayıları toplayacağız.",
    extra:
      "Sayaç kaçıncı sayıda olduğunu, toplam ise şimdiye kadar bulduğun miktarı tutar. Her turda önce sayacı bir artır, sonra onu toplama ekle. Sınıra erişince dur.",
    walk: "Örneği çalıştır. 5 için toplam 15. Başa alıp üç adım ilerle. Sayaç 3, toplam 6 olur. Bir adım geri gittiğinde toplamın 3’e düştüğüne dikkat et. Son eklenen sayı da 3’tü.",
    task: "Sınırı 6 yap. Yeni toplam ne kadar arttı? Ardından başlangıç toplamına 10 yazarak hazır bir birikim üzerine çalış.",
    depth:
      "Üçüncü turun sonunda ilk üç sayı toplanmış olmalı. Her turdan sonra doğru kalmasını istediğimiz böyle bir ilişkiye döngü değişmezi denir. Sıfırdan başlayan örnekte n tur sonunda toplam n × (n + 1) / 2 olur. Formül kısa, döngü ise terimlerin ayrı ayrı izlenmesine izin verir.",
    bridge:
      "Sayaç sınıra geldi mi? Makinenin bu soruya vereceği evet veya hayırı bir sayı gibi kullanabilir miyiz?",
  },
  {
    year: "1854",
    title: "George Boole ve sınıflar",
    lab: "booleanTable",
    input: [1, 0, 0],
    source: boole,
    problem:
      "Bir kutudan yalnız yuvarlak ve mavi parçaları ayıracaksın. Kurala uymayan parçaları tek tek adlandırmadan seçimini nasıl yazarsın?",
    intro:
      "George Boole, 1854’te yayımladığı düşünce yasaları çalışmasında nesne sınıfları arasındaki ilişkileri cebirle ifade etti. Bir nesnenin belirli bir sınıfta bulunmasını bugün 1, bulunmamasını 0 ile gösterebiliriz.",
    head: "İki özelliği birleştir",
    detail:
      "A yuvarlakları, B mavileri göstersin. Her bir parçanın önce A’ya, sonra B’ye üyeliğine bak. İki sınıfın kesişimi, her ikisinde bulunan parçalardan oluşur.",
    extra:
      "VE işlemi bu seçimi yapar. Birinci özellik yanlışsa ikinciyi bilmesen de parçanın kesişime girmediğini söyleyebilirsin.",
    walk: "Yuvarlak fakat mavi olmayan örneği çalıştır. Çıkış 0. B’yi Evet yap ve Adım ile önce özellikleri, sonra ifadeyi, sonunda seçimi gör. İki koşul da sağlandığından çıkış 1.",
    task: "A’yı Hayır yapıp B’yi değiştir. Sonucun hep 0 kaldığını izle. Kendi kutunda aradığın iki özelliği A ve B olarak düşün.",
    depth:
      "0 ve 1 için çarpma, VE ile aynı sonucu verir. A × A = A olduğundan aynı ölçütü iki kez uygulamak seçimi daraltmaz. Boole’un özgün cebirindeki toplama işaretini her durumda bugünkü VEYA ile eşitleyemeyiz. Modern tablolarda iki koşul bir arada sağlansa da tek satır döner.",
    bridge:
      "İki özelliğin de bulunmasını istemediğimizde aynı işaretlerle hangi seçimleri tarif edebiliriz?",
  },
  {
    year: "1854",
    title: "Mantıksal işlemler",
    lab: "booleanTable",
    input: [1, 1, 3],
    source: boole,
    problem:
      "Mavi olmayan yuvarlakları ayırmak istiyorsun. Elinde yalnız yuvarlak mı ve mavi mi sorularını sorabilen iki gözlemci var.",
    intro:
      "Boole’un sınıfları üzerinde düşünürken bir özelliğin bulunmamasını da tarif edebiliriz. Laboratuvarda 1854’teki metinden yola çıkan bugünkü mantık gösterimini kullanıyoruz.",
    head: "Önce parantezin içi",
    detail:
      "DEĞİL, 1’i 0’a ve 0’ı 1’e çevirir. VEYA iki değerden en az biri 1 ise 1 üretir. A VE (DEĞİL B) yazdığında önce maviliği tersine çevirir, sonra yuvarlaklığı da şart koşarsın.",
    extra:
      "Her girişin iki olasılığı olduğu için iki giriş birlikte dört farklı durum oluşturur. Bütün durumlarla sonuçları yan yana yazdığında bir doğruluk tablosu elde edersin.",
    walk: "İki özellik de Evet iken çalıştır. Çıkış 0. Geri ile ifade adımına dön. Mavi bilgisi ters çevrildiği için 1 VE 0 kaldı. B’yi Hayır seçip yeniden çalıştır. Bu kez 1 VE 1 görürsün.",
    task: "VEYA’yı seç. Dört girişi sırayla dene. Ardından DEĞİL A’ya geçip B’nin neden etkisiz olduğunu incele.",
    depth:
      "A VE (DEĞİL B) ifadesi, DEĞİL ((DEĞİL A) VEYA B) ile aynı sonucu verir. Her ikisi yalnız A = 1 ve B = 0 iken doğrudur. Bu tür eşdeğerlikler daha sonra elektrikli anahtarlarla aynı işi daha az parçayla kurmaya yardım edecektir.",
    bridge:
      "Doğru ve yanlış bilgisini kartlara yazarsak her kaydı bir insan okumadan sayabilir miyiz?",
  },
  {
    year: "1890",
    title: "Herman Hollerith ve sayım",
    lab: "tabulator",
    input: [0, ...deck],
    source: [
      "IBM arşivi · Delikli kart",
      "https://www.ibm.com/history/punched-card",
    ],
    problem:
      "Milyonlarca kişinin yanıtlarını elle saydığını düşün. Aynı kâğıtlardan bir de kaç kişinin hem okuduğunu hem çalıştığını çıkarmak istersen ne kadarını yeniden okursun?",
    intro:
      "Herman Hollerith’in 1890 ABD nüfus sayımında kullanılan düzeni veriyi kartlara aktarıyordu. Bir delikten geçen iletken pim elektrik bağlantısını tamamlayınca ilgili sayacın ilerlemesi mümkün oluyordu.",
    head: "Kart artık bir kayıt",
    detail:
      "Jacquard örneğinde bir kart tezgâha hangi iplikleri kaldıracağını söylüyordu. Bu kez bir kart bir kişiyi anlatıyor. Her sütun aynı özelliğe ayrılmıştır. Bir deliğin ne anlama geldiği sütun başlığına bağlı.",
    extra:
      "Bizim altı kişilik hayalî destemizde ilk iki delik bağımsızdır. Son iki konumda köy veya kent seçilir. Bunlar tarihsel sayım formunun kopyası değildir.",
    walk: "Hepsi ile desteyi çalıştır. Altı kayıt sayılır. Başa alıp Adım ile 1001 kartını oku. Öğrenci, çalışmıyor, kentte yaşıyor. Bir sonraki kartta kişi çalışıyor. Geri ile yalnız ilk kişinin sayıldığı duruma dön.",
    task: "İlk karttaki Köy konumunu da del. Neden yalnız beş kişi sayıldı? Kent deliğini kapat ve yeniden çalıştır.",
    depth:
      "Birlikte geçerli olamayacak iki seçeneğin ikisi de işaretlenirse veri tutarsızdır. Bu denetimi eğitim modeline biz ekledik. Tek bir bit de köy ile kenti ayırt edebilir, fakat o zaman “hiç seçilmedi” durumunu ayrıca saklamak gerekir. Veri tabanlarında bu ayrım hâlâ önemlidir.",
    bridge:
      "Kartları değiştirmeden aynı desteden farklı toplamlar nasıl üretilebilir?",
  },
  {
    year: "1890",
    title: "Otomatik veri işleme",
    lab: "tabulator",
    input: [3, ...deck],
    source: [
      "Hollerith · İstatistikleri derleme patenti, 1889",
      "https://patents.google.com/patent/US395782A/en",
    ],
    problem:
      "Üç okuyan, üç çalışan kişi varsa altı farklı kişiden mi söz ediyoruz? Grupların nerede kesiştiğini bilmezsek birini iki kez sayabiliriz.",
    intro:
      "Hollerith’in istatistikleri derleme patenti, kartlar üzerindeki belirli özellik birleşimlerine göre kayıt tutma fikrini anlatır. Burada aynı işi küçük bir süzgeçle deneyeceğiz.",
    head: "Oku, doğrula, seç, say",
    detail:
      "Süzgeç, sayaca ulaşabilmek için kaydın karşılaması gereken koşuldur. Önce yerleşim alanını denetliyoruz. Ardından Okur VE Çalışır koşulunu uyguluyoruz. Sayacı yalnızca eşleşme varsa artırıyoruz.",
    extra:
      "Kayıt geçerli olsa da aradığımız gruba girmeyebilir. Hatalı kayıt ile seçilmeyen kayıt bu nedenle ayrı değerlendirilir.",
    walk: "Örneği çalıştır. Altı kişinin yalnız biri hem okuyor hem çalışıyor. Başa al ve Adım ile ilk üç satırı izle. Sayaç üçüncü kart olan 1110’da ilk kez artar. Okuyanlar seçimiyle tekrar çalıştırınca üç bulursun.",
    task: "İlk kayıtta Çalışır deliğini aç. Ortak grubu yeniden say. Kişi sayısı değişmeden iki grubun kesişimi neden arttı?",
    depth:
      "İki grubun birleşiminde 3 + 3 − 1 = 5 ayrı kişi var. Ortak kişiyi iki kez eklediğimizden birini geri çıkardık. Tek sayaçla her yeni koşul için desteyi yeniden tarıyoruz. Aynı anda üç sayaç tutarsak kartları bir kez okumak yeter. Daha fazla saklama alanı karşılığında zamandan kazanırız.",
    bridge:
      "Bugüne kadar her makine belirli bir iş için tasarlandı. Kuralları değiştirerek farklı işleri yapabilen bir makinenin sınırlarını nasıl tarif ederiz?",
  },
  {
    year: "1969",
    title: "Apollo Guidance Computer",
    lab: "executive",
    input: [3, 2, 0],
    source: [
      "Apollo 11 · Luminary 099 görev yönetimi kaynak kodu",
      "https://www.ibiblio.org/apollo/listings/Luminary099/EXECUTIVE.agc.html",
    ],
    problem:
      "Ekranı yenilemek de konumu hesaplamak da gerekli. İkisi birden hazırsa hangisi bekleyebilir? Bir hesap doğru sonucu geç verirse iniş sırasında kullanılamayabilir.",
    intro:
      "MIT Enstrümantasyon Laboratuvarının geliştirdiği Apollo rehberlik bilgisayarı, 1969’da Apollo 11’in Ay görevinde kullanıldı. Astronotlar DSKY adlı göstergeli tuş takımıyla sayısal kodlar giriyordu.",
    head: "Bir iş ne kadar bekleyebilir?",
    detail:
      "Öncelik, birden çok iş hazırken hangisini seçeceğimizi anlatır. Son süre ise sonucun en geç ne zaman hazır olması gerektiğidir. Yüksek öncelik tek başına zamanında bitirme güvencesi vermez.",
    extra:
      "E ekranı, H hesabı gösterir. Hayalî işlerde her kare eşit süre alıyor. Hesabı dördüncü karenin sonuna kadar bitirmek istiyoruz.",
    walk: "Ekran önce ayarıyla çalıştır. İlk üç kare E olunca H beşinci adımda biter. Hesap önce seçip iki Adım ilerle. Ekran daha başlamamışken hesap hazır. Toplam süre yine beş adım.",
    task: "Hesap süresini 5 yap. Sıralamayı değiştirmek bu kez neden işe yaramıyor?",
    depth:
      "Block II’de 36.864 sabit, 2.048 değiştirilebilir sözcük vardı. Her sözcükte 15 veri biti ve hata denetiminde kullanılan bir bit bulunuyordu. Kaynakta NEWPRIO yeni işin önceliğiyle ilişkilidir. Deney iki işi baştan hazır sayar, gerçek kesmeleri veya Apollo’nun yeniden başlatma mekanizmasını canlandırmaz. Benzer süre bütçeleri bugün ses işlemede karşımıza çıkar.",
    bridge:
      "Zaman sınırına göre işleri düzenledik. Aynı işlerin oluşturduğu binlerce kaydı, bilgisayarda durdukları yere bağlı kalmadan nasıl düzenleriz?",
  },
  {
    year: "1971",
    title: "Intel 4004",
    lab: "digit4004",
    input: [8, 7],
    source: [
      "Intel arşivi · 4004 ve Busicom",
      "https://www.intel.com/content/www/us/en/history/virtual-vault/articles/the-intel-4004.html",
    ],
    problem:
      "Bir hesap makinesinde 8 + 7 tuşlarına basıyorsun. İşlemci tek seferde dört bit işliyor. 1111 sonucu ikilikte doğru, ama göstergede hangi rakam yanmalı?",
    intro:
      "Busicom’un hesap makinesi projesi için Intel’de geliştirilen 4004, 1971’de duyurulan dört bitlik bir mikroişlemciydi. Hesap adımlarını programla belirlemek farklı işler için aynı işlem birimini kullanmayı kolaylaştırdı.",
    head: "İkilik toplamdan onluk rakama",
    detail:
      "İkili kodlanmış onluk gösterimde her rakam ayrı dört bit alır. 0’dan 9’a kadar on geçerli kod var. 1010 ile 1111 arasında kalan altı kod rakam olarak kullanılmaz.",
    extra:
      "Onluk sonuç 15 ise iki alan gerekir. Onlar için 0001, birler için 0101. Pascaline’deki onluğa geçişi bu kez ikili aritmetikle kuruyoruz.",
    walk: "Çalıştır ve sonucu oku. Başa alıp Adım ile ikili toplamı gör. 1111, yani 15, 9’dan büyük. Bir sonraki adımda 6 eklenince 10101 olur. Düşük dört bit 5, elde 1.",
    task: "9 + 9 dene. Alt dört bit 2 gösterdiği halde neden düzeltme yapılıyor? 4 + 5 ile karşılaştır.",
    depth:
      "Dört bit 16’da, onluk basamak 10’da devreder. Aradaki fark 6’dır. Düzeltme kararı hem düşük rakama hem ikili eldeye bakar. 18 önce 16 + 2 olur. Eldeyi koruyup 2’ye 6 eklemek 8 verir. Model geçerli iki rakamla başlar ve 4004’ün DAA düzeltmesinin bu kullanımını inceler.",
    bridge:
      "Dört bitlik grupları birleştirerek sayı ürettik. Bellekte yan yana duran bu değerlerden birini adresiyle nasıl seçeriz?",
  },
  {
    year: "1973",
    title: "Xerox Alto",
    lab: "bitmap",
    input: [12, 18, 33, 63, 33, 33],
    source: [
      "Computer History Museum · Xerox Alto",
      "https://www.computerhistory.org/revolution/input-output/14/347",
    ],
    problem:
      "Bir yazı tipi tasarlamak istiyorsun. Ekran sana yalnız önceden seçilmiş harfler sunarsa her çizginin yerini değiştiremezsin.",
    intro:
      "Xerox PARC ekibinin 1973’te geliştirdiği Alto, fareyi ve noktalardan oluşan bir ekranı kişisel çalışma ortamında bir araya getirdi. Bir araştırma bilgisayarıydı. Ekrandakini kâğıtta benzer biçimde görmek önemli bir hedefti.",
    head: "Her noktaya bir bit",
    detail:
      "Ekranın adreslenebilen küçük parçasına piksel denir. Bir bit eşlemi, bu noktaların açık ya da kapalı bilgisini bellekte saklar. Aynı düzen hem harf hem çizim gösterebilir.",
    extra:
      "Atlas’ta altı satırın her biri altı pikselden oluşuyor. Dolu konumlar 1. Bu küçültülmüş kare, Alto’nun tam ekran ölçüsünü temsil etmiyor.",
    walk: "Çalıştır ile A harfini gör. Geri ile son satırı kaldır. Dördüncü satırdaki ortadaki iki noktayı kapat ve yeniden çalıştır. Değiştirdiğin bellek konumları harfin yatay çizgisinde iki boşluk açtı.",
    task: "Kendi harfini çiz. İlk ve son satırdaki desenleri Adım ile karşılaştır. Düz bir çizgi için hangi bitler aynı kalmalı?",
    depth:
      "36 noktaya sıkı paketlemede beş bayt yeter, dört bit artar. Her satırı ayrı baytta başlatırsak altı bayt gerekir. Buna karşılık satır konumu kolay bulunur. Çok renkli ekranlarda nokta başına daha çok bit ayırırız. Çözünürlük büyüdükçe görüntü aktarmanın maliyeti de büyür.",
    bridge: "Bir baytı aşan bilgiyi sekiz bitlik bir işlemci nasıl işler?",
  },
  {
    year: "1974",
    title: "Intel 8080",
    lab: "wide8080",
    input: [255, 1, 0],
    source: [
      "Intel 8080 · ADD ve ADC komut tablosu",
      "https://www.pastraiser.com/cpu/i8080/i8080_opcodes.html",
    ],
    problem:
      "Bir sayaç 255’i geçtiğinde başa dönmesini istemiyorsun. İşlemcinin tek baytlık toplama sonucunu daha geniş bir sayıya nasıl bağlarsın?",
    intro:
      "Intel’in 1974’te çıkan 8080 işlemcisi sekiz bitlik verilerle çalışıyor, 16 bitlik adresleri sayesinde 65.536 baytlık bir alanı seçebiliyordu. İşlenen sayı genişliği ile adres genişliği aynı olmak zorunda değildir.",
    head: "Eldeyi ikinci işlemde kullan",
    detail:
      "Bir sayıyı iki bayta ayır. Alt bayt kalan birimleri, üst bayt 256’lık paketleri sayar. ADD komutu iki baytı toplar. ADC aynı işleme önceki eldeyi de katar.",
    extra:
      "Onaltılık gösterimde FF, 255’tir. 00 FF sonrasında 01 00 gelmelidir. Soldaki 01 bir tane 256’lık paket demek.",
    walk: "255 ve 1’i çalıştır. Başa alıp Adım ile FF + 01 sonrasına bak. Alt bayt 00, elde 1. ADC ile üst bayt 01 olur. Üst bayt komutunu ADD yaparak aynı toplamı tekrarla. Eksik paket sonucu 0’a indirdi.",
    task: "511 + 1 ve 65.535 + 1 dene. Son elde hangi durumda üçüncü baytı gerektiriyor?",
    depth:
      "Alt toplamı 256’ya böldüğünde bölüm elde, kalan düşük bayttır. İki baytı birleştirmek için üst baytı 256 ile çarpıp alttakini eklersin. Bu bir komut dizisi modeli. 8080’in tüm yazmaçlarını ve zamanlamasını çalıştırmıyor. Çok büyük sayılar için aynı zincir daha fazla sözcüğe uzatılabilir.",
    bridge:
      "İşlemci aynı kaldığında farklı bilgisayarlara takılan ekranlar için uygulama yeniden mi yazılmalı?",
  },
  {
    year: "1974",
    title: "CP/M",
    lab: "bdos",
    input: [65, 0],
    source: [
      "Computer History Museum · Digital Research CP/M kaynakları",
      "https://computerhistory.org/blog/early-digital-research-cpm-source-code/",
    ],
    problem:
      "İki bilgisayar aynı programı çalıştırabiliyor fakat biri ekran, diğeri seri bağlantılı bir terminal kullanıyor. Tek bir harf yazdırmak için iki ayrı uygulama mı gerekir?",
    intro:
      "Gary Kildall 1974’te Intel Intellec-8 için CP/M üzerinde çalıştı. Farklı bilgisayarlara taşınan sistemde donanıma bağlı kod ile ortak hizmetler arasındaki sınır özellikle değerliydi.",
    head: "Aygıtı değil işi tarif et",
    detail:
      "CP/M’in klasik arayüzünde uygulama, BDOS adlı ortak hizmet katmanından konsola bir karakter göndermesini ister. BIOS katmanı belirli makinenin aygıtlarına nasıl ulaşılacağını bilir.",
    extra:
      "C ve E işlemcinin küçük veri yerleri, yani yazmaçlardır. C = 2 konsola çıktı işini seçer. E = 65, ASCII karakter tablosundaki A harfini taşır.",
    walk: "Örneği çalıştır. Başa alıp Adım ile CALL 0005h satırına gel. Bu, 5 adresindeki sistem girişini çağırır. Son adımda A ekrana çıkar. Seri uçbirimi seçip girişlerin aynı kaldığını gör.",
    task: "Kod alanına 90 yaz. Her iki hedefte Z görünürken hangi katmanın sorumluluğu değişiyor?",
    depth:
      "Model daha sonraki CP/M-80 çağrı düzenini örnekliyor. İşlev ve parametre konumları bir sözleşmedir. Donanımı değiştirmek için yalnız aygıta yakın kodu uyarlamak yeterli olabilir. Uygulama cihazın özel bağlantısına doğrudan yazıyorsa bu taşınabilirlik kaybolur. Modern sistem çağrılarında da benzer bir ayrım bulunur.",
    bridge:
      "Ortak ekran çağrısı hazır. Peki bir programda hangi koşullarda bu çağrıya gidileceğini derleyici nasıl belirler?",
  },
  {
    year: "1976–1977",
    title: "Apple I ve Apple II",
    lab: "textpage",
    input: [39, 0],
    source: [
      "Computer History Museum · Apple-1",
      "https://www.computerhistory.org/timeline/1976/",
    ],
    problem:
      "Klavyeden arka arkaya beş harf yazarken her birinin ekran adresini sen mi hesaplayacaksın? Son sütuna gelince de yeni satıra geçmek gerekiyor.",
    intro:
      "Steve Wozniak’ın tasarladığı 1976 tarihli Apple I, hobi kullanıcılarına tek kart üzerinde sunuldu. 1977’de Apple II, klavyeyi ve güç kaynağını da içeren bir sistemle daha geniş bir kullanıcı kitlesine ulaştı.",
    head: "İmleç de bir durumdur",
    detail:
      "MOS 6502 ailesini kullanan bu bilgisayarlarda metin göstermek farklı donanım düzenlerine dayanıyordu. Ortak ihtiyacı kırk sütunlu basit bir imleçle inceliyoruz. İmleç yazılmış son karakteri değil sıradaki boş yeri işaretler.",
    extra:
      "İlk sütunu 1 diye sayıyoruz. Kırkıncı konuma yazınca sütun yeniden 1, satır bir fazla olur. Kaydırma gerektirecek kadar uzun metin vermiyoruz.",
    walk: "Örneği çalıştır. ATLAS sözcüğü 39. sütundan başlar. Başa alıp iki Adım ilerle. A ve T ilk satıra sığdı. İmleç artık ikinci satırın başında. L oraya yerleşir.",
    task: "Başlangıcı 36 yap. Sözcüğün tamamı ilk satıra sığsa bile imleç neden ikinci satırda?",
    depth:
      "Sıfırdan sayılan uzaklık, başlangıç sütunu − 1 + yazılan harf sayısıdır. Uzaklığı 40’a böl. Bölüm geçilen satırları, kalan yeni satırdaki uzaklığı verir. Bu mantıksal konum hesabıdır. Apple II’nin metin ekranındaki satırlar bellekte basitçe art arda dizilmez.",
    bridge:
      "Ekran gibi belleğe bağlı aygıtlarda iki komşu bayt her zaman aynı hızda okunur mu?",
  },
  {
    year: "1978–1979",
    title: "Intel 8086 ve 8088",
    lab: "bus86",
    input: [0, 32],
    source: [
      "Ken Shirriff · 8086 adres ve veri bağlantıları",
      "https://www.righto.com/2023/07/8086-pins.html",
    ],
    problem:
      "Aynı iki baytlık komşu veriyi okumak, başlangıç adresi yalnız bir arttığında neden daha fazla aktarım gerektirebilir?",
    intro:
      "Intel 1978’de 8086’yı, ertesi yıl 8088’i sundu. İkisi de 16 bitlik yazmaçlar kullanıyordu. Dışarıyla bayt alışverişi yaptıkları veri yolu 8086’da 16, 8088’de 8 bit genişliğindeydi.",
    head: "Sözcüğü hizalamak",
    detail:
      "16 bitlik yolun belleği 30–31, 32–33, 34–35 gibi çiftler halinde aldığını düşün. 32’den başlayan iki bayt tek çifte sığar. 33’ten başlayanlar ise iki ayrı çifte dağılır.",
    extra:
      "İşlemcinin elverişli gördüğü sınıra yerleştirmeye hizalama denir. Bir değerin programdaki büyüklüğü değişmeden erişim maliyeti değişebilir.",
    walk: "8086 seçiliyken 32 adresini çalıştır. Tek aktarım yeter. 33 yazarak Adım ile önce 33, sonra 34 adresini gör. Şimdi 8088’de 32’yi çalıştır. Adres çift olsa bile iki aktarım gerekir.",
    task: "Aynı iki işlemci için 100 ve 101 adreslerini karşılaştır. Hangi makinede başlangıcı kaydırmak sonucu değiştirmiyor?",
    depth:
      "Her iki işlemci de 20 adres hattıyla 1 MiB fiziksel adres alanı seçebilir. Deney yalnız veri aktarımlarını sayar. Gerçek süre ayrıca bekleme durumlarına ve komut getirme işine bağlıdır. Bugünkü işlemcilerde de önbellek satırını aşan okumaların ayrı bir maliyeti olabilir.",
    bridge:
      "Aynı komutlar iki işlemcide çalışabiliyor. Başka bir işletim sisteminin programlarını da kendi araçlarımızla derleyebilir miyiz?",
  },
  {
    year: "1981",
    title: "IBM PC ve MS-DOS",
    lab: "dos",
    input: [64000, 1024],
    source: [
      "Microsoft Press · Advanced MS-DOS Programming, COM biçimi",
      "https://www.pcjs.org/documents/books/mspl13/msdos/advdos/",
    ],
    problem:
      "65.536 baytlık bir bölüme tam o büyüklükte bir program sığar mı? Programın başlaması için işletim sisteminin koyacağı bilgiler ve çalışırken kullanacağı yığın da yer ister.",
    intro:
      "IBM 1981’de 8088 tabanlı PC’yi piyasaya çıkardı. Microsoft’un sağladığı DOS’un IBM sürümü PC DOS adıyla sunuldu. MS-DOS ailesindeki küçük COM programlarını tek bir bölümde inceleyebiliriz.",
    head: "İlk komut neden sıfırda değil?",
    detail:
      "Bölüm içindeki uzaklığa ofset denir. DOS burada ilk 256 bayta program bölüm önekini, yani PSP’yi yerleştirir. Komut satırı bilgisi gibi veriler bu alanda bulunur. COM dosyası 0100h ofsetinde başlar.",
    extra:
      "0100h sayısı onaltılıktır ve onluk 256 anlamına gelir. Yığın ise geri dönüş adreslerini ve geçici verileri saklamak üzere yüksek konumlardan aşağı büyür.",
    walk: "Çalıştır. 64.000 bayt program ve 1.024 bayt yığın sonrası 256 bayt boşluk kalır. Geri ile önek sonrası 65.280 bayt kaldığını gör. Programı 64.500 yapıp eksik 244 baytı bul.",
    task: "Yığını büyütüp boşluğu tam sıfıra getir. Çalışma sırasında daha derin bir çağrı yapılırsa hangi bölgenin bozulma tehlikesi var?",
    depth:
      "Modelde kapasite 2¹⁶ bayt. Dosya, önek ve planlanan yığın payının toplamını bununla karşılaştırıyoruz. Gerçekte her çağrının yığın tüketimi aynı olmayabilir. Bu bir yerleşim hesabıdır. Programı çalıştırıp belleğinin güvende olduğunu kanıtlamaz.",
    bridge:
      "Sınırlı bellekte hareketli bir görüntünün her konumu için yeni bir kopya tutmak gerekir mi?",
  },
  {
    year: "1982",
    title: "Commodore 64",
    lab: "sprite",
    input: [1, 2],
    source: [
      "C64-Wiki · VIC-II hareketli görüntüleri",
      "https://www.c64-wiki.com/wiki/Sprite",
    ],
    problem:
      "Bir oyun karakterini sağa kaydırırken eski yerindeki zemini yeniden çizmek ve yeni kareyi boyamak zaman alır. Şekli yalnız bir kez saklayabilir miyiz?",
    intro:
      "Commodore 64, 1982’de 64 KiB ana bellekle çıktı. 6510 işlemcisinin yanında VIC-II görüntü yongası da çalışır. Bu yonga, arka planın üzerine konumu ayrı ayarlanabilen şekiller koyabilir.",
    head: "Şekli konumdan ayır",
    detail:
      "Bu tür bağımsız görüntüye sprite denir. Ekrandaki örnekte birler boyanan noktalar. Şeklin satırları 010, 111 ve 101. X değeri soldan kaç nokta ötelendiğini gösterir.",
    extra:
      "Gerçek donanımı küçülterek on iki sütunlu bir alan kullandık. Her karede şeklin verisini sabit tutup X’e yatay adımı ekliyoruz.",
    walk: "Çalıştır ile şeklin 1, 3, 5, 7 ve 9 konumlarını izle. Geri ile bir önceki konuma dön. Şekil alanındaki bitler aynı kalırken yeri değişiyor.",
    task: "Başlangıcı 8, adımı 2 seç. X = 10’da sağdaki sütun neden kayboldu? Geri ile aynı bitlerin yeniden göründüğünü doğrula.",
    depth:
      "VIC-II aynı anda sekiz donanım sprite’ı tanımlar. Yüksek çözünürlüklü tek desen 24 × 21 = 504 bit, yani 63 bayttır. Desen başlangıçları 64 baytlık sınırlara hizalanır. Çizim işini özel donanıma vermek işlemciyi rahatlatır, fakat sayı ve boyut kısıtları getirir.",
    bridge:
      "Şekil numarası ekranda bir nesneyi seçiyor. Birden çok makine bağlandığında verinin hangi cihaza gittiğini nasıl belirleriz?",
  },
  {
    year: "1985",
    title: "Amiga",
    lab: "blit",
    input: [170, 85, 240],
    source: [
      "Amiga Hardware Reference Manual · Blitter Hardware",
      "https://www.theflatnet.de/pub/cbm/amiga/AmigaDevDocs/hard_6.html",
    ],
    problem:
      "Bir pencerenin köşeleri saydam kalsın istiyorsun. Bütün dikdörtgeni kopyalamak arkadaki çizimi siler. Hangi noktaların üzerine yazılacağını nasıl seçersin?",
    intro:
      "Commodore’un 1985’te sunduğu Amiga 1000’de Motorola 68000’in yanında görüntü belleğinde blok işlemleri yapan özel donanım vardı. Blitter adı verilen birim kaynakları okuyup mantıksal işlemlerle birleştirebiliyordu.",
    head: "Maske bir seçim haritasıdır",
    detail:
      "Karar için üçüncü bir satır ayır. Maske denilen bu satırın 1 olduğu yerde ön planı, 0 olduğu yerde arka planı al. Bir bütün resim yerine sekiz noktalık tek satırla çalışıyoruz.",
    extra:
      "170 sayısı 10101010, 85 ise 01010101 biçimindedir. 240 maskesi 11110000 olduğundan değişiklik yalnız soldaki dört noktayı etkileyecek.",
    walk: "Örneği çalıştır. 01011010 sonucunu oku. Geri ile 00001010 ve 01010000 parçalarını incele. VEYA işlemi bu iki parçanın açık noktalarını bir araya getirir.",
    task: "Maskeyi 0, ardından 255 yap. İki uçta hangi kaynak tümüyle kayboluyor? Ortadaki dört noktayı seçmek için 60 dene.",
    depth:
      "Sonuç = (ön VE maske) VEYA (arka VE ters maske). Gerçek blitter üç girişten mantıksal işlev üretebilir ve 16 bitlik sözcüklerle çalışır. İşlemci her noktaya ayrı komut vermese de kaynak okuma ve hedef yazma bellek yolunu meşgul eder.",
    bridge:
      "Özel birim yerine işlemcinin tek komutunda iki küçük işlemi birleştirebilir miyiz?",
  },
  {
    year: "1985",
    title: "ARM mimarisi",
    lab: "shiftArm",
    input: [1024, 3, 2],
    source: [
      "Acorn Assembler · ARM komutları ve kaydırma",
      "https://www.riscos.com/support/developers/asm/instrset.html",
    ],
    problem:
      "Dört baytlık sayı dizisindeki dördüncü değeri arıyorsun. Her defasında önce çarpma sonra toplama yapmak yerine bunları tek komutla anlatabilir misin?",
    intro:
      "Acorn’da Sophie Wilson ve Steve Furber’ın da yer aldığı ekip 1985’te ilk ARM1 işlemcisine ulaştı. Bu 32 bitlik tasarımın ilginç yönlerinden biri, birçok veri işleminde bir girdinin önce kaydırılabilmesiydi.",
    head: "İndisi uzaklığa dönüştür",
    detail:
      "Dizinin ilk baytı taban adresidir. Sıfırdan numaralandırınca dördüncü öğenin indisi 3 olur. Her öğe dört baytsa ilk üçü 12 bayt tutar. Uzaklığı tabana eklediğinde aradığın adresi bulursun.",
    extra:
      "LSL mantıksal sola kaydırmadır. Sağdan iki sıfır eklemek, taşma yoksa dörtle çarpar. R1 ve R2 sayı tutan yazmaçlardır.",
    walk: "1024 ve 3 ile çalıştır. Sonuç 1036. Geri ile 12 baytlık ara değeri gör. Eleman genişliğini ikiye indir. Artık tek kaydırma yeter ve adres 1030 olur.",
    task: "İndisi sıfır yapınca neden bütün genişlikler aynı adresi veriyor? Kendi taban adresinde 8 baytlık bir dizi dene.",
    depth:
      "ADD R0, R1, R2, LSL #2 ifadesi kaydırılmış R2 ile R1’i toplar. R0 sonucu alır. Adımlar burada tek komutun parçalarını gösterir, saat çevrimi saymaz. Üç bayt gibi ikinin kuvveti olmayan genişlikler tek kaydırmayla hesaplanamaz. Modern ARM komut kümelerinde ayrıntılar değişir.",
    bridge:
      "İki hesabı aynı komuta sığdıran fırsatı her programcı tek tek mi bulacak, yoksa bu seçimi derleyiciye bırakabilir miyiz?",
  },
  {
    year: "1990",
    title: "Plan 9",
    lab: "namespace",
    input: [0, 1],
    source: [
      "Rob Pike ve ekibi · Plan 9 from Bell Labs",
      "https://9p.io/sys/doc/9.html",
    ],
    problem:
      "Bir uygulama yerel dosyayı, diğeri ağdaki bir dosyayı açacak. İkisi de aynı yolu kullanabilse uygulama koduna makine adı yazman gerekmez.",
    intro:
      "Bell Labs’te 1980’lerin sonlarında başlayan Plan 9 çalışmaları 1990 UKUUG toplantısında da anlatıldı. Rob Pike, Dave Presotto, Ken Thompson ve çalışma arkadaşları bilgisayar ağına dağılmış kaynaklara ortak bir görünüm vermeyi araştırdı.",
    head: "Dosya yolu bir bakış açısına bağlıdır",
    detail:
      "Bir sürecin gördüğü dosya ağacına ad alanı denir. Bir dizini başka bir konuma bağlayarak bu görünümü değiştirebilirsin. Aynı yolun iki ayrı ad alanında aynı dosyayı göstermesi gerekmez.",
    extra:
      "Deneyde iki bağımsız görünüm kurduk. /ders/ad dosyasının içeriğini yerel ağaçta yerel.txt, uzak ağaçta uzak.txt olarak belirledik.",
    walk: "Çalıştır. A yerel.txt, B uzak.txt okur. Geri ile yalnız A’nın sonucu varken dur. B’nin bağını Yerel yapıp yeniden dene. Dosya yolunu değiştirmeden iki okuma aynı oldu.",
    task: "A’nın bağını Uzak yap. B’nin sonucu neden değişmedi? İkisinin de uzak ağacı okuduğu bir düzen kur.",
    depth:
      "Plan 9’da bind var olan bir adı başka bir konuma bağlayabilir. mount ise dosya hizmetini ad alanına katar. 9P dosya işlemlerini taşıyan iletişim kurallarıdır. Model ağ sunucusu başlatmaz ve erişim izni vermez. Görünürlüğü, yetkilendirmeyi ve veri taşımayı birbirinden ayırmak gerekir.",
    bridge:
      "Hizmetlerin görünümünü işletim sistemi kuruyor. Peki henüz hiçbir hizmet yokken ilk çekirdek komutu nereden gelir?",
  },
  {
    year: "1993",
    title: "Windows NT",
    lab: "nt",
    input: [1, 0],
    source: [
      "Microsoft Learn · Kullanıcı kipi ve çekirdek kipi",
      "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode",
    ],
    problem:
      "Bir uygulamadaki yanlış bellek adresi bütün sistemi durdurabilse aynı anda birçok program çalıştırmak güvenilir olmazdı. Uygulama sisteme nasıl istek iletebilir?",
    intro:
      "Dave Cutler’ın yönettiği ekibin geliştirdiği Windows NT’nin ilk sürümü 1993’te yayımlandı. Sistemin önemli ayrımlarından biri, uygulamaların kullanıcı kipinde, çekirdeğin ise daha geniş yetkili bir kipte çalışmasıdır.",
    head: "Adres bilmek yetki vermez",
    detail:
      "Sayfa, belleğin erişim izni belirlenebilen bir parçasıdır. İşlemci doğrudan bir okumaya izin vermeden önce içinde bulunulan kip ile sayfanın izinlerini karşılaştırır.",
    extra:
      "Bir uygulama kontrollü bir hizmet de isteyebilir. Örnekteki hizmet yalnız çağıranın kendi verisini getiriyor. Çekirdek yetkisiyle çalışması her isteği kabul edeceği anlamına gelmez.",
    walk: "Çekirdek verisini doğrudan okumayı çalıştır. Erişim ihlalini gör. Sistem hizmetini seçip Adım ile ilerle. İstek hizmette reddedildi. Hedefi Kendi verim yapınca örnek değer 42 okunur.",
    task: "Kendi verini iki yoldan oku. Sonuç aynıyken denetimi hangi bileşen yaptı?",
    depth:
      "Ayrı sanal adres alanları süreçlerin birbirinin özel verisini yanlışlıkla değiştirmesini zorlaştırır. Bazı sayfalar açıkça paylaşılabilir. İstisna yönetimi ve gerçek Windows çağrı numaraları bu modelde bulunmuyor. Hizmet sınırının maliyeti kip geçişi ve doğrulama işidir.",
    bridge:
      "Yetkili bir hizmete başvuran program, gelen veriyi başka bir bilgisayarla nasıl paylaşır?",
  },
  {
    year: "1992",
    title: "1990’larda gerçek zamanlı oyun grafikleri",
    lab: "zbuffer",
    input: [70, 20, 0],
    source: [
      "Khronos · OpenGL 1.0, Depth Buffer Test",
      "https://registry.khronos.org/OpenGL/specs/gl/glspec10.pdf",
    ],
    problem:
      "İki yüzey ekrandaki aynı noktaya düştüğünde son çizilen hep önde görünürse arkadaki duvar öndeki nesneyi örtebilir. Görünür olanı nasıl seçersin?",
    intro:
      "1990’ların gerçek zamanlı grafiklerinde her yeni kare kısa sürede hazırlanmalıydı. 1992 tarihli OpenGL 1.0 belgesi daha önce geliştirilmiş derinlik sınamasının nasıl kullanılacağını tarif ediyordu.",
    head: "Rengin yanında uzaklığı sakla",
    detail:
      "Derinlik tamponu her piksel için bir sayı tutar. Modelde küçük sayı bize daha yakın. Yeni parçanın uzaklığı kayıtlı olandan küçükse hem rengi hem uzaklığı yenileriz.",
    extra:
      "Deney tek piksele düşen iki opak parçayı izler. Başlangıç derinliği 100. Gerçek grafik işlemlerindeki izdüşüm ve saydamlık adımlarını dışarıda bırakıyoruz.",
    walk: "A = 70 ve B = 20 ile çalıştır. İlk adımda A, ikincide B görünür. Sırayı tersine çevir. B önce gelir ve A bu kez pikseli değiştiremez. Sonuç yine B.",
    task: "İki uzaklığı 50 yapıp çizim sırasını değiştir. Eşitlikte neden ilk gelen kalıyor?",
    depth:
      "Sınamamız kesin küçüklük arar. Eşit değerleri de kabul etsek son gelen kazanırdı. 640 × 480 noktada 16 bit derinlik tutmak 614.400 bayt ister. Bellek sınırlı olduğunda başka çizim yöntemleri de kullanıldı. Bu model dönemin bütün oyunlarının aynı tekniği kullandığını varsaymaz.",
    bridge:
      "Grafik belleği ve başka kaynaklar birden fazla uygulama tarafından kullanıldığında sınırları kim belirler?",
  },
  {
    year: "2008",
    title: "Android",
    lab: "activity",
    input: [17, 0],
    source: [
      "Android Developers · Activity yaşam döngüsü",
      "https://developer.android.com/guide/components/activities/activity-lifecycle",
    ],
    problem:
      "Telefonda 17. satırı seçip ekranı çevirdiğinde uygulama başa dönüyor. Veri dosyası değişmediğine göre kaybolan bilgi nerede tutuluyordu?",
    intro:
      "2008’de Android 1.0 yazılım geliştirme paketi yayımlandı. Android’de bir ekranı yöneten Activity nesnesi yapılandırma değiştiğinde yeniden oluşturulabilir. Aynı uygulamanın açık kalması aynı ekran nesnesinin çalıştığını garanti etmez.",
    head: "İçerik ile görünümü ayır",
    detail:
      "Bir kitabın metni içerik, seçilen satır görünüm durumudur. Eski nesnede duran alanlar kendiliğinden yenisine taşınmaz. Az miktarda bilgiyi ekran yeniden kurulurken kullanmak üzere saklayabiliriz.",
    extra:
      "Deney, döndürmenin ekranı yeniden oluşturduğu yolu seçer. Sistem sürümü ve uygulamanın ayarları gerçek davranışı değiştirebilir.",
    walk: "Geçici alan ile çalıştır. Satır 17’den 1’e döndü. Geri ile yedek alanına bak. Kaydet ve geri yükle seçeneğiyle Adım’a iki defa bas. Bu kez yeni ekranda 17 kaldı.",
    task: "Satır numarasını değiştirip iki seçeneği tekrar karşılaştır. Başlangıç 1 iken veri kaybını neden fark edemeyebilirsin?",
    depth:
      "Güncel Android’de onSaveInstanceState küçük görünüm bilgilerini saklayabilir. ViewModel yapılandırma değişimlerinde yardımcı olur. Tek başına süreç sonlandırılmasına karşı kalıcı kayıt sağlamaz. Uzun belgeler için her dönüşte metnin tamamını kopyalamak yerine kalıcı dosyayı ve okuma konumunu ayrı yönetmek uygundur.",
    bridge:
      "Bir ekranı oluşturan program başka bir telefon işlemcisine taşınırsa hangi komutları yeniden çevirmemiz gerekir?",
  },
  {
    year: "2020",
    title: "Apple Silicon",
    lab: "unified",
    input: [32, 0],
    source: [
      "Apple · M1 ve birleşik bellek mimarisi",
      "https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/",
    ],
    problem:
      "Bir görüntüyü işlemci hazırlıyor, grafik birimi değiştiriyor, ardından işlemci sonucu kullanıyor. Görüntüyü her devirde başka bir yere taşımak zorunda mıyız?",
    intro:
      "Apple 2020’de Mac için M1’i tanıttı. Merkezi işlemciyi, grafik birimini ve başka işlevleri aynı yongada birleştirdi. Birleşik bellek mimarisi bu birimlerin aynı veri havuzuna erişmesine izin verir.",
    head: "Kopya sayısını izle",
    detail:
      "Geçici veri alanına tampon denir. Ayrı tamponlu deneyde kaynak işlemcide, çalışma kopyası grafik tarafında. Ortak tamponlu düzende tek alan üzerinde sırayla çalışıyorlar.",
    extra:
      "Bir MiB 1.048.576 bayttır. Model, işlemci görüntüyü hazırladıktan sonra iki birim arasında açıkça kopyalanan miktarı sayar. Görüntünün kendi okunma ve yazılma trafiğini ölçmez.",
    walk: "32 MiB için çalıştır. İkinci tamponla en yüksek kullanım 64 MiB. Gidiş ve dönüş kopyaları toplam 64 MiB. Ortak tampon seçip Adım ile devri izle. Bellek 32 MiB, açık kopya 0.",
    task: "Görüntüyü 128 MiB yapıp iki düzeni dene. Bellek tasarrufuyla kopyalanmayan veri miktarı neden farklı?",
    depth:
      "Tek tampon iki birimin yazma sırasını çözmez. Grafik işi bitmeden işlemci okursa önceki sonucu görebilir. Eşzamanlama, hangi işlemin önce tamamlanması gerektiğini belirler. Gerçek sistemde veri biçimi dönüşümü veya ayrı kaynak gereksinimi kopya doğurabilir. Bu bir kapasite hesabıdır, M1 hız ölçümü değildir.",
    bridge:
      "Aynı veriyi paylaşırken bir başkasının yazmasıyla oluşacak hataları dili kullanarak engelleyebilir miyiz?",
  },
];
const modules = [
  "Çarklar ve sayı sistemleri",
  "Desenden programa",
  "Mantık ve sayım",
  "Özel görevlerden mikroişlemciye",
  "Kişisel bilgisayarlar",
  "Grafik ve mimari",
  "Yazılım ve donanım sınırları",
];
export const historyLessons = entries.map(({ input, ...entry }, index) => ({
  ...entry,
  initial: JSON.stringify(input),
  module: modules[Math.floor(index / 4)],
  stage: index < 12 ? 15 : 16,
  j: index < 12 ? index : index - 12,
}));
