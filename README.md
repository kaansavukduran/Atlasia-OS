# Atlasia OS

[Türkçe atölyeyi aç](https://kaansavukduran.github.io/Atlasia-OS/)

İlk üç aşamada dijital mantık, mimari ve Assembly üzerine 72 kısa ders yer alıyor. Dersler serbest sırada okunabilir. Bitleri değiştir, taşıma zincirini izle, bir Atlas-8 programı yaz. Projelerim menüsünden notlarını ve deneylerini JSON olarak yedekleyebilirsin.

## Geliştirme

Node.js 24 ile `npm ci`, ardından `npm run dev`. Vite kökü `/Atlasia-OS/`. Üretim için `npm test && npm run build`. Chromium yolu CHROME, yayın kökü URL ile `npm run e2e` çalışır. Üretim sürümünde ilk yükleme çevrimiçi olmalı. Yeni sürüm, önceki sürümün bütün sekmeleri kapatılıp sayfa yeniden açıldığında etkinleşir.

## Atlas-8

Sekiz adet 8 bit yazmaç, 16 bit adresler ve 64 KiB birleşik kod/veri alanı. PC sıfırdan, aşağı büyüyen yığın 0xFFFE'den başlar. 0xFFFF karakter çıkışıdır. Bir adım tam komut yürütür. INT basit bir yordam çağrısıdır. Z/C/N/V bayrakları aritmetik ve mantık işlemlerinde güncellenir. Programlar 10.000 komutta duraklar. Derslerdeki işlemci tarihsel bir donanımın emülasyonu değildir.

## İçerik ve kapsam

İlk yayındaki modeller öğretim amaçlıdır. Aşama 4–15 geliştirme yol haritasındadır. Kayıt biçimi v1. IndexedDB'ye kaydedilen kodlardan işlemci baştan kurulabilir. Geri alma geçmişi ve canlı işlemci durumu oturumla sınırlıdır.

## Teşekkürler

Arayüz referansı [Terminal Kadıköy](https://github.com/kaansavukduran/terminalkadikoy). Kod düzenleyici CodeMirror 6. Inter, Ubuntu Mono ve Lucide lisansları public dizinindedir. Kaynak bağlantıları uygulamanın Kütüphane bölümünde bulunur.
