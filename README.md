# Atlasia OS 2.2.0

Kütüphane içinde Yazılım mantığı, Üniversite atölyeleri ve Bilgisayar bilimi alanları açılır. Baris Dere’nin dizisinden işlenen 19 konu 61 derse bağlı. 12. video bir eğitim tanıtımı olduğu için bu bölümde Codd’un makalesine dayalı bir kayıt örneği var. 10 akademik başvuru ve CS2023’ün 17 alanı kaynaklarına bağlandı. Ders metinleri ve alıştırmalar çevrimdışı kullanılabilir. Dış bağlantılar internet gerektirir.

[Türkçe atölyeyi aç](https://kaansavukduran.github.io/Atlasia-OS/) · [İlk derse git](https://kaansavukduran.github.io/Atlasia-OS/#/ders/18/01/01) · [Final dersini aç](https://kaansavukduran.github.io/Atlasia-OS/#/ders/15/07/04)

Yeni bir tarayıcıda ilk ders Taş Devri’nde kâselere taş koyarak başlar. Eski kullanıcılar kaldıkları derse döner. **Dersler → Kronolojik → İlk derse git** ile kâselere dön. Bir kâseye dokun. Göster ile bir adımı izle, Geri al ile kaldır ve kendin tekrarla. Deney defterim içinde kendi hâlini sakla. Alternatif sıra **Dersler → Teknik sıra** menüsünde. Tarihler dönüm noktalarını gösterir. Deneylerde kullanılan Atlas komutları ve güncel öğretim modelleri o tarihlerde kullanılan donanımı birebir taklit etmez.

İlk 12 derste **Dinle** o anki ipucunu Türkçe okur. 75 kısa ses dosyası kendi metinlerimizden eSpeak NG 1.52.0 ile üretildi. İlk çevrimiçi açılışta Ayarlar içindeki çevrimdışı hazır mesajını bekle.

## İlk deneyden kendi programına

1. [Pascaline](https://kaansavukduran.github.io/Atlasia-OS/#/ders/16/01/01) çarklarında **Adım** düğmesine üç kez bas. 99’a 1 eklerken gösterge önce 90, sonra 0 ve en son 100 olur. Her ara adımda komşu çarka giden eldeyi izle. Başlangıcı 98 yaparak yeniden dene.
2. Dersin içindeki altı çizili terimlere dokun. **Bu ne demek?** o dersin kavramlarını, **Büyük resmi göster** programın işlemciye giden yolunu açar. **Mühendislik ayrıntıları** bölümünde kaynaklara ulaşabilirsin.
3. **Tarih → Tarihsel bilgisayarları karşılaştır** altında 33 sayı seç. Manchester Baby’nin 32 sözcüğüne bir sayı sığmaz. Sayı başına bit sayısını değiştir ve aynı verinin Atlas-8’de kapladığı alanı karşılaştır.
4. **Projelerim → 15 proje rehberi** içinden bir örneği aç, **Çalıştır** ile çıktıyı gör ve metni değiştir. Son projede 255 + 1 için Atlas-8 sonucu 0, Atlas-32 sonucu 256 olur. Kendi programını derleyici laboratuvarından da iki makineye gönderebilirsin.
5. Terminalde bir programı izlemek için aşağıdaki örneği kullan. Kısa komutlar yardım menüsünde de bulunur.

Masaüstünde panel ayırıcısını sürükle veya Tab ile seçip ok tuşlarına bas. Telefonda **Anlatım** ve **Deney** düğmeleriyle iki bölüm arasında geç. Ctrl K veya ⌘ K ile ara. Esc açık pencereyi kapatır.

## Kayıt ve çevrimdışı kullanım

Notlar, yer imleri, kod, denemeler ve dosyalar bu tarayıcıda saklanır. **Projelerim → Dışa aktar** ile JSON yedeği indir. Geri getirmek için **İçe aktar** üzerinden dosyayı seç. İlk ziyaret için internet gerekir. **Ayarlar** içinde çevrimdışı durumunu kontrol et. Bir güncelleme indirilince bütün Atlasia sekmelerini kapatıp tekrar aç. Dış kaynak bağlantıları internet gerektirir.

## Geliştirme ve denetim

Node.js 24 ile `npm ci`, ardından `npm run dev`. Vite kökü `/Atlasia-OS/`. Üretim sürümü için `npm test && npm run build`. Önizleme için `npx vite preview --port 5173`. İkinci terminalde Chromium kurulumuna uygun bir yol kullanarak tarayıcı testini çalıştır.

```sh
CHROME=/usr/bin/chromium URL=http://localhost:5173/Atlasia-OS/ npm run e2e
```

Güncelleme deneyi için `d0551a2` sürümünün ayrı bir klasörde oluşturulmuş dist dizinini göster. Test yerel, geçici bir sunucu ve temiz bir Chromium profili kullanır.

```sh
LEGACY_DIST=../legacy/dist CHROME=/usr/bin/chromium node tests/upgrade.mjs
```

## Atlas-8

Sekiz adet 8 bit yazmaç, 16 bit adresler ve 64 KiB birleşik kod/veri alanı. PC sıfırdan, aşağı büyüyen yığın 0xFFFE'den başlar. 0xFFFF karakter çıkışıdır. Bir adım tam komut yürütür. INT basit bir yordam çağrısıdır. Z/C/N/V bayrakları aritmetik ve mantık işlemlerinde güncellenir. Programlar 10.000 komutta duraklar. Derslerdeki işlemci tarihsel bir donanımın emülasyonu değildir.

## İçerik ve kapsam

Öğretim programında 18 teknik aşama, 100 modül ve 400 ders bulunuyor. 61 ayrı laboratuvar türünün 25’i tarihsel deneylerdir. Bazı dersler farklı başlangıç değerleri ve modellerle aynı laboratuvarı kullanır. Tarihsel bilgisayar karşılaştırması ve Atlas-32 terminali bu sayıya dahil edilmedi. C, FORTRAN, COBOL, Rust, Linux ve xv6 çalışmaları eğitim modelleridir. Uygulama gerçek tarihsel işletim sistemlerini ve bu dillerin tam derleyicilerini çalıştırmaz.

[Bilgisayarım](https://kaansavukduran.github.io/Atlasia-OS/#/bilgisayarim) ekranında Atlas-32 eğitim çekirdeğine komut ver. 16 MiB RAM, 64 KiB süreç bölümleri, 32 bit yazmaçlar, Round Robin ve AtlasFS blok modeli kullanılır. Kaynak dosyalar IndexedDB’ye yazılır. Çalışan görevler ve yüklenmiş görüntüler oturumla sınırlıdır. Sanal makine TypeScript ile çalışır, fiziksel donanımda önyüklenmez.

```text
cat merhaba.at
atlasc merhaba.at
./merhaba
```

Atlas dilinde let, atama, tam sayılı +, - ve *, if, while, end ve print desteklenir. Sayısal sabitler 0–255 aralığındadır. Derleyici laboratuvarı Atlas-8 üzerinde çalışır. Atlas-32’ye aktardığında aritmetik 32 bite genişler. Tek parametreli fonksiyonlar için `fn kare(x) = x * x` kullan. Çağrılacak yordam önce tanımlanmalıdır. Özyineleme desteklenmez.

Kayıt biçimi v1. Eski 360 dersin kimliği ve adresi korunuyor. Yeni kimlikler 360 ile 387 arasında. Taslak ve deney sürümü alanları eski yedeklerde boş kabul edilir. IndexedDB'ye kaydedilen kodlardan işlemci baştan kurulabilir. Geri alma geçmişi ve canlı işlemci durumu oturumla sınırlıdır.

## Teşekkürler

Arayüz referansı [Terminal Kadıköy](https://github.com/kaansavukduran/terminalkadikoy). Kod düzenleyici CodeMirror 6. Inter, Ubuntu Mono ve Lucide lisansları public dizinindedir. Kaynak bağlantıları uygulamanın Kütüphane bölümünde bulunur.
