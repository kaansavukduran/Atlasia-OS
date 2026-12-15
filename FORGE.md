# Atlasia OS 2.2.0 devir notu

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
