# Atlasia OS 5.1.0 devir notu

[Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS) deposunda `main` dalındaki [5.0.0](https://github.com/kaansavukduran/Atlasia-OS/commit/a9d0774e0f627a3c7f36b1682b175d7add401e77) temel alındı. [5.1.0 uygulama kodu](https://github.com/kaansavukduran/Atlasia-OS/commit/f1a6cf6635109d473bebd391731d0a26325cb025) 489 atölye dersini, 150 laboratuvar türünü ve 44 resimli bölümü korur.

[Matematiği aç](https://kaansavukduran.github.io/Atlasia-OS/#/matematik/ilk-es). 180 konunun her birinde **Öykü → Örnek → Birlikte → Dene** sırası var. Öğrenci dilediği adıma doğrudan geçebilir. 540 gözlem ilgili deneyin hesapladığı çizim ve sonuca bağlı. Sınav, cevap sayacı ve başarı koşulu kaldırıldı. 642 terim açıklamasında İngilizce karşılık, görsel örnek ve ilgili kavramlar var. Aynı sözcük farklı derslerde yeniden açıklanabilir. İlk on konuda 147 Türkçe kayıt bulunuyor. Diğer derslerde Türkçe okuma cihazdaki sese bağlı.

`src/math/progress.ts` eski Dene konumunu yeni Dene adımına, eski soru ekranını Birlikte adımına taşır. Eski `passed` kayıtları yedekte korunur, arayüz bunları kullanmaz. `walks`, `values` ve `kept` sırasıyla resim adımını, son deneyi ve elle saklanan değeri tutar. Çalışmaları koruyarak sıfırlamak `kept` alanını korur. Geri al eski oturumu açar. Eski sürümdeki puan bilgisiyle ilgili aşağıdaki 5.0.0 notu yalnızca geçmişe aittir.

Yerel denetimde 184 test, üretim derlemesi, 489 atölye adresi, Atlas-8 ve Atlas-32, kod ve kayıt akışları, 5.0.0’dan çevrimdışı yükseltme, çocuk akışı, sıfırlama ve geri alma geçti. Chromium ve WebKit matematik akışını açtı. Chromium’da 180 konu, üçer gözlem, saklama, karşılaştırma ve geri dönüş sınandı. 2.864 deney değerindeki SVG yazıları ile 3.600 ders görünümündeki taşmalar denetlendi. Fiziksel telefonda ve çocuklarla kullanılabilirlik araştırması yapılmadı.

[Pages iş akışı](https://github.com/kaansavukduran/Atlasia-OS/actions) sonrasında temiz bir profille `URL=https://kaansavukduran.github.io/Atlasia-OS/ node tests/math.mjs` çalıştır. 5.0.0’dan geçişi yeniden sınamak için `LEGACY_DIST=../v50/dist node tests/upgrade.mjs` kullan. Sonraki içerik denetiminde 16 büyük problemin durumunu Clay ve özgün yayınlarla, First Proof’un dördüncü turunu proje sayfasıyla karşılaştır. 1 Aralık 2026 tarihli duyuru bir plandır.

## 5.0.0

[Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS) deposunun `main` dalındaki [4.0.0 kodu](https://github.com/kaansavukduran/Atlasia-OS/commit/ab729c0fc3dd46541178cb3e0d366e354bae99f6) ve [doğrulanan dağıtımı](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49541066873) temel alındı.

**Matematik** resimli ilk adımlardan, atölyeden ve kütüphaneden açılır. Son resimli bölümdeki kuş hedefe ulaştığında Matematik düğmesi aynı yola çıkar. `#/matematik` kayıtlı konuya, `#/matematik/ilk-es` ilk derse gider. Eski 489 atölye adresi ve 44 resimli bölüm korunur.

`src/math/catalog.ts` yedi alandaki 180 konuyu iki şekilde sıralar. Başlangıçta tarih sırası çalışır. Diğer sıra ön bilgileri önce sunar. Tarihler için özgün kaynak ve yayın yılını kontrol et. Ön bilgi zinciri ile açık problem durumlarını `tests/mathPath.test.ts` denetler. Yeni dersler kalıcı kimlik alır. İlerleme, soru başarıları ve deney ayarları aynı sürüm 1 kaydının `math` alanındadır. İçe aktarılan veriler doğrulanır. Sıfırlama öncesi yedek bunları da içerir.

Her konuya bir deney, çözümlü bir örnek ve gerekçeli bir soru eklendi. 107 konu ayrıca toplam 65 farklı atölye dersine bağlı. 16 büyük problem arasında yedi Milenyum Problemi var. Açık soruların durumu, yayınlar ve [Clay listesi](https://www.claymath.org/millennium-problems/) ile 15 Aralık 2026’da karşılaştırıldı. 267 ayrı kaynak adresi tarandı. Lee makalesinin yayıncı yönlendirmesi otomatik isteğe 202 döndürdü. Başlık ve DOI [Crossref kaydı](https://api.crossref.org/works/10.1109/TEC.1961.5219222) üzerinden kontrol edildi. Aynı dersin Princeton bağlantısı da var.

Yerelde 182 birim testi, üretim derlemesi, Chromium ve WebKit’te matematik ve çocuk akışları, 489 atölye adresi, Chromium’da çevrimdışı kullanım, 4.0.0’dan yükseltme, eğitim sıfırlama ve geri alma sınandı. 2.864 deney değerinde çizimler kontrol edildi. 180 konunun dört adımı 1280×768, 390×844, 320×568, 667×320 ve 320×568 büyük metin görünümünde tarandı. Fiziksel telefon ve öğrencilerle öğrenme değerlendirmesi bu kontrollerin kapsamı dışındadır.

[5.0.0 uygulama kodu](https://github.com/kaansavukduran/Atlasia-OS/commit/da3b8bb57d4bf4440e639aecd6e1559e82cbc5c2) için [Pages yayını](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49577875290) tamamlandı. Canlı Chromium’da 180 konunun dört adımı sırayla açıldı. Doğru yanıt sayısı yeniden yükleyince 180 kaldı. Yerel sunucu MP3 için `audio/mpeg`, Pages ise `audio/mp3` döndürdü. Sesin başladığını ve durduğunu kontrol eden test iki etiketi de tanır. Canlı uygulama Chromium’da çevrimdışı, WebKit’te çevrimiçi denendi.

GitHub Pages akışında matematik denetimi de yayın öncesi çalışır. Yayın sonrası temiz tarayıcı profiliyle `URL=https://kaansavukduran.github.io/Atlasia-OS/ node tests/math.mjs` komutunu çalıştır. Açık sekmeler eski çevrimdışı sürümü tutabilir. Onları kapatıp tekrar açınca Ayarlar içinde 5.0.0 görünmelidir. Sonraki içerik güncellemesinde problem durumlarını ve en yeni yapay zekâ çalışmalarını kaynaklarından yeniden incele.

## 4.0.0

[Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS) deposundaki `main` dalında [3.1.0 kodu](https://github.com/kaansavukduran/Atlasia-OS/commit/198c526fe48b6de7765906f2d1b08ccd09cf2e06) ve [doğrulanan dağıtım](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49537147236) temel alındı.

İlk adımlar, ilk açılışta ve eğitim sıfırlanınca devreye girer. `src/child/stories.ts` atölyedeki kalıcı ders kimliklerini kullanır. 44 bölümde 344 resimli adım, 89 ipucusuz deneme ve 499 Türkçe ses bulunur. Son bölümde çalışan üç komutlu programı `src/child/flight.ts` yürütür. İlerleme `guide` alanında, eski ders kayıtlarından ayrı tutulur. Resimlerle öğren düğmesi iki görünümü birbirine bağlar. 489 ders ve eski bağlantılar korunur.

Yerel kontrollerde 175 birim testi, üretim derlemesi, 489 ders, kod sayfaları, 3.1.0'dan çevrimdışı geçiş, sıfırlama ve geri alma geçti. Chromium ve WebKit’te çocuk akışı, mobil dokunma, klavye ve ses sınandı. Resimler ve yanlış seçim yanıtları dokuz ekran ve yazı boyutu birleşiminde kontrol edildi. `tests/guide.mjs` yayın akışına eklendi. Bu kontroller çocukların kavrama düzeyini ölçmez. Özellikle elin çekildiği geçişleri çocuk ve yanında bir yetişkinle gözlemlemek, sonraki içerik düzenlemeleri için yararlı olacaktır.

## 3.1.0

[Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS) deposunun `main` dalındaki [3.0.1 kaydı](https://github.com/kaansavukduran/Atlasia-OS/commit/13bf143e758cea58356b514ec880971919817284) ve [Pages yayını](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49535487452) temel alındı.

Ayarlar içindeki **Eğitimi sıfırla** onaydan sonra kronolojik sıranın ilk dersini açar. Elle saklanan deneyler ve diğer kişisel çalışmalar varsayılan olarak korunur. İki seçenekte de mevcut kayıt ve okuma konumları ayrı bir sürüme aktarılır. Yeni etkin kayıt aynı IndexedDB işlemi içinde yazılır. İşlem başarısız olursa etkin kayıt ve okuma konumları değişmez. Yedek aynı tarayıcıda Projelerim → Proje sürümleri altında saklanır.

Yerelde 169 birim testi, üretim derlemesi, 489 ders bağlantısı, kod sayfaları ve 3.0.1’den çevrimdışı geçiş sınandı. Pages akışına eklenen `tests/reset.mjs` iptal, depolama hatası, iki sıfırlama seçeneği ve yeniden açtıktan sonra geri yüklemeyi denetler. Yayın sonrası Ayarlar içinde 3.1.0 sürümünü ve aynı testi temiz profilde doğrula.

## 3.0.1

[3.0.0 kod kaydı](https://github.com/kaansavukduran/Atlasia-OS/commit/5e7e35bdc04162ac3e04ab0fd3a0a61afaa6fbfa) için [Pages akışı](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49534911993) başarılı. Canlı Chromium kontrolünde 489 adres, çevrimdışı ses ve kayıt, deneyi değiştirme, stok ve Atlas-32 çıktı denetimi geçti.

3.0.1 ile uzun ders adı ve tıklanabilir bağlantı ayrı satırlara alındı. Dar ekranda iki kat yazı boyutuyla okuyanın konumu bölüm içindeki satırla birlikte tutuluyor. 320 × 360 ile 1366 × 768 arasında altı ekran ölçüsünde altı örnek dersin 32 piksel yazıyla sayfa taraması tekrarlandı. Bölünen on bağlantının tamamı düzeldi. Bu durum artık tests/learning.mjs içinde yeniden sınanıyor. 169 birim testi, derleme, 489 adresi açan tarayıcı akışı ve 3.0.0’dan çevrimdışı geçiş yerelde geçti. Yayın akışını bu kaydın Actions sonucundan ve Ayarlar içindeki sürümden denetle.

## Önceki sürümler

Yetkili depo [kaansavukduran/Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS), dal `main`. [2.2.0 yayını](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49532168849) d32e759 üzerinde doğrulandı. Canlı Pages üzerinde 400 adres, çevrimdışı Türkçe ses, kâse hareketlerinin geri gelmesi, Pascaline ve 0/256 karşılaştırması geçti. Bu notun bulunduğu kayıt 3.0.0 adayını ve [yayın akışını](https://github.com/kaansavukduran/Atlasia-OS/actions/workflows/pages.yml) içerir.

## 3.0.0

- 489 ders, 21 teknik aşama, 123 modül, 150 laboratuvar anahtarı, 624 terim ve 15 proje. 2.0.0’ın 388 adresi ve kendi aralarındaki kronolojik sıra SHA-256 testiyle korunuyor. Ek on klasik dersten yeni modele ve geriye geçiliyor.
- 388–399 ilk keşifler, 400–437 matematik ve mantık, 438–469 sistemler, 470–488 yazılım. Tarih, kaynaklar, dönem bilgisi, örnekler ve mühendislik ayrıntıları `journey.ts` üzerinden açılıyor. `dates.ts` MÖ yıllarını negatif sıraya, bitirme çalışmasını sona yerleştiriyor.
- `pages.ts` anlatım, deney ve pencereleri kutu ve satır ölçülerine göre sayfalıyor. Kısa telefonda yeni deneyin araçları sabit. Editör, terminal ve proje alanları kendi sayfalarını yönetiyor.
- Yeni deneylerde v1 JSON içinde trails saklanıyor. Stok kayıtları drafts[1500], proje notları 1501–1515, geri alma 1516 anahtarında. Geçiş ve geri dönüş öncesinde Projelerim üzerinden yedek al. Eski bir uygulamayla yeni alanların üstüne kaydetme.
- Yerel üretim derlemesi, 169 Vitest denetimi, Chromium’da tüm adresler, klavye, çevrimdışı kullanım, yeniden açma ve 500 satırlık editör ve terminal senaryosu geçti. 0.5.0, 2.0.0 ve 2.2.0 derlemelerinden yeni çalışan sürüme sekmeyi kaybetmeden geçiş denendi. Firefox ve WebKit üzerinde temel öğrenme ve proje akışı da çalıştırıldı. Fiziksel cihaz ve çocuklarla anlaşılabilirlik çalışması yapılmadı.
- Yayın doğrulaması için yeni tarayıcıyla Ayarlar içindeki sürümü ve hazır mesajını bekle. `URL=https://kaansavukduran.github.io/Atlasia-OS/ node tests/learning.mjs` ilk deneyi ve son projeyi sınar. Önceki kullanıcılar son derslerinde kalır.

## 2.2.0

2.1.0 [912bfb0](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49531395819) canlıda doğrulandı. 2.2.0 ile ilk 12 ders 388–399 kimlikleriyle eklendi. Yeni kayıt ilk kâseye açılır. Deney hareketlerini v1 kaydının isteğe bağlı trails alanında saklıyoruz. Eski kullanıcı son dersinde kalır.

## 2.1.0

Kütüphane içinde Yazılım mantığı, Üniversite atölyeleri ve Bilgisayar bilimi alanları açılır. Baris Dere’nin dizisinden işlenen 19 konu 61 derse bağlı. 12. video bir eğitim tanıtımı olduğu için bu bölümde Codd’un makalesine dayalı bir kayıt örneği var. 10 akademik başvuru ve CS2023’ün 17 alanı kaynaklarına bağlandı. Ders metinleri ve alıştırmalar çevrimdışı kullanılabilir. Dış bağlantılar internet gerektirir.

Yetkili kaynak [kaansavukduran/Atlasia-OS](https://github.com/kaansavukduran/Atlasia-OS), dal `main`. Uygulama [GitHub Pages](https://kaansavukduran.github.io/Atlasia-OS/) üzerinde, Vite kökü `/Atlasia-OS/`. Tasarım referansı Terminal Kadıköy.

- Başlangıç kaydı `d0551a2d6deb00f982d97c7c34132e5674f5a174` sürüm 0.5.0. 14 test, derleme ve önceki Chromium akışı geçti.
- 2.0.0 kod kaydı [f26f864eea5e119300d8786fee662d9b3f11837a](https://github.com/kaansavukduran/Atlasia-OS/commit/f26f864eea5e119300d8786fee662d9b3f11837a). Bu notun bulunduğu gönderimin [Atlasia Pages çalışması](https://github.com/kaansavukduran/Atlasia-OS/actions) dağıtım sonucunu gösterir. Ayarlar içinde sürümü kontrol et.

## Sürüm kapsamı

- `src/lessons.ts` ilk 360 dersin kalıcı kimliğini, aşama/modül/adım adresini ve girdi biçimini koruyor. Yeni kimlikler 360 ile 387 arasında. Sıralamayı `src/chronology.ts` belirliyor. İki rotada 388 ders, 17 teknik aşama ve 97 modül var.
- `early.txt`, `middle.txt` ve `late.txt` içindeki 360 satırda kimlik, problem, deney, teknik inceleme ve sonraki fikir yer alıyor. Kaynaklar ilgili Sources dosyalarında. `historyLessons.ts` ve `historyModels.ts` 28 ek dersi ve 25 tarihsel deney türünü içeriyor.
- `src/main.ts` bağlantıyı açar. `labs.ts` temel ve tarihsel deneyleri, `workshop.ts` ileri deneyleri çağırır. 49 laboratuvar türüne ek olarak tarihsel bilgisayar karşılaştırması, Atlas-32 terminali, 515 terim ve 15 proje var. Tarayıcı içi öğretim modelleri ile yerel araçları kullanan rehberler ayrıldı.
- IndexedDB konumu `atlasia-os/projects/work`. JSON v1 içinde drafts ve variants ek alanları eski yedeklerde boş kabul edilir. Kimlikleri yeniden numaralandırma. Önceki sürüme döneceksen önce güncel JSON yedeğini al. Eski uygulama yeni alanları tanımaz.

## Doğrulama

Node 24 üzerinde `npm test` ile 45 test geçti. `npm run build` ve üretim derlemesinde `npm run e2e` geçti. Komutlar README içinde.

- İki rotanın tekilliği ve 360 eski bağlantının sırası denetlendi. 388 ders Chromium’da masaüstü ve telefon boyutlarında açıldı. Dar ekran, klavye, panel boyutu, örnek axe denetimleri, çevrimdışı durum, yer imi, not, program, v1 içe ve dışa aktarma denendi.
- `tests/upgrade.mjs` ile gerçek 0.5.0 derlemesinden 2.0.0’a geçildi. Açık eski sekme korundu. Sekme kapanınca eski önbellek temizlendi ve yeni sürüm çevrimdışı açıldı.
- Pascaline 99 + 1 elde adımları, Jacquard kartı, zamanlayıcı ölçümleri, proje örnekleri, derleyici ve 255 + 1 için Atlas-8 sonucu 0, Atlas-32 sonucu 256 doğrulandı. Tarihsel modeller makine emülasyonu iddiası taşımaz.
- Fiziksel telefon, Safari ve Firefox denemeleri yapılmadı. Erişim denetimi akademik hakem incelemesinin yerini tutmaz.

## Yayın denetimi

`main` gönderimi Actions içinde derleme ve Chromium testinden sonra Pages paketini yükler. Yayın sonrasında yeni bir tarayıcıda Pascaline’i, 388 ders bağlantısını, son projenin iki çıktısını, Atlas-32 terminalini ve çevrimdışı yenilemeyi tekrar kontrol et. Gelecek değişikliklerde de aynı kontrolleri kullan.

## İlk yayının ardından

[İlk yayın](https://github.com/kaansavukduran/Atlasia-OS/actions/runs/49353649128) başarılı oldu. Canlı Pages adresinde 2.0.0 sürümünü, 388 bağlantıyı, Pascaline işlemini, iki bit genişliğinde çıktıyı, terminali ve çevrimdışı Jacquard deneyini doğruladık. İlk açılışta Ayarlar hemen açılırsa tarayıcı çevrimdışı kaydı başlatmadan önce hata mesajı gösterebiliyordu. `src/main.ts` artık kayıt sürerken hazırlık durumunu gösterir. `tests/upgrade.mjs` içinde servis çalışanının yanıtını bekleten deneme, önceki derlemede hatayı üretti ve düzeltmeden sonra hazır mesajına otomatik geçişi doğruladı.
