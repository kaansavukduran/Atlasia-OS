# Atlasia OS

[Türkçe atölyeyi aç](https://kaansavukduran.github.io/Atlasia-OS/)

İlk üç aşamada dijital mantık, mimari ve Assembly üzerine 72 kısa ders yer alıyor. Dersler serbest sırada okunabilir. Bitleri değiştir, taşıma zincirini izle, bir Atlas-8 programı yaz. Projelerim menüsünden notlarını ve deneylerini JSON olarak yedekleyebilirsin.

## Geliştirme

Node.js 24 ile `npm ci`, ardından `npm run dev`. Vite kökü `/Atlasia-OS/`. Üretim için `npm test && npm run build`. Chromium yolu CHROME, yayın kökü URL ile `npm run e2e` çalışır. Üretim sürümünde ilk yükleme çevrimiçi olmalı. Yeni sürüm, önceki sürümün bütün sekmeleri kapatılıp sayfa yeniden açıldığında etkinleşir.

## Atlas-8

Sekiz adet 8 bit yazmaç, 16 bit adresler ve 64 KiB birleşik kod/veri alanı. PC sıfırdan, aşağı büyüyen yığın 0xFFFE'den başlar. 0xFFFF karakter çıkışıdır. Bir adım tam komut yürütür. INT basit bir yordam çağrısıdır. Z/C/N/V bayrakları aritmetik ve mantık işlemlerinde güncellenir. Programlar 10.000 komutta duraklar. Derslerdeki işlemci tarihsel bir donanımın emülasyonu değildir.

## İçerik ve kapsam

0.4 sürümünde ilk üç aşamanın 72 dersi ve sonraki 12 aşamanın 48 giriş dersi var. 24 laboratuvar arasında Atlas derleyicisi, COBOL, Make ve zamanlama bulunur. İleri derslerde kullanılan modeller tarihsel araçların seçilmiş davranışlarını gösterir. Hedef müfredat 360 ders.

[Bilgisayarım](https://kaansavukduran.github.io/Atlasia-OS/#/bilgisayarim) ekranında Atlas-32 eğitim çekirdeğine komut ver. 16 MiB RAM, 64 KiB süreç bölümleri, 32 bit yazmaçlar, Round Robin ve AtlasFS blok modeli kullanılır. Kaynak dosyalar IndexedDB’ye yazılır. Çalışan görevler ve yüklenmiş görüntüler oturumla sınırlıdır. Sanal makine TypeScript ile çalışır, fiziksel donanımda önyüklenmez.

```text
cat merhaba.at
atlasc merhaba.at
./merhaba
```

Atlas dilinde let, atama, tam sayılı +, - ve *, if, while, end ve print desteklenir. Sayısal sabitler 0–255 aralığındadır. Derleyici laboratuvarı Atlas-8 üzerinde çalışır. Atlas-32’ye aktardığında aritmetik 32 bite genişler. Eğitim amaçlı alt kümede fonksiyon tanımı yoktur.

 Kayıt biçimi v1. IndexedDB'ye kaydedilen kodlardan işlemci baştan kurulabilir. Geri alma geçmişi ve canlı işlemci durumu oturumla sınırlıdır.

## Teşekkürler

Arayüz referansı [Terminal Kadıköy](https://github.com/kaansavukduran/terminalkadikoy). Kod düzenleyici CodeMirror 6. Inter, Ubuntu Mono ve Lucide lisansları public dizinindedir. Kaynak bağlantıları uygulamanın Kütüphane bölümünde bulunur.
