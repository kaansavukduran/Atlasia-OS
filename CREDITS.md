# Kaynaklar ve teşekkürler

Dersler Türkçe yazılmış özgün anlatımlar ve çalışan örnekler içerir. Atlas-8, Atlas-32, Atlas ve AtlasFS öğretim modelleridir. Kod örneklerindeki varsayımlar tarihsel donanımın tüm özelliklerini temsil etmez. Uygulamanın Kütüphane bölümünde teknik okuma bağlantıları yer alır.

- [Terminal Kadıköy](https://github.com/kaansavukduran/terminalkadikoy) panel düzeni, ölçüler ve renkler için incelendi.
- Inter Variable ve Ubuntu Mono lisansları sırasıyla [Inter](public/inter-license.txt) ve [Ubuntu Mono](public/ubuntu-license.txt) metinlerindedir.
- [Lucide](public/lucide-license.txt) arayüz simgelerini sağlar.
- [CodeMirror ve yardımcı paketler](public/notices.txt) düzenleyici için kullanılır.

- İlk adımlar bölümündeki özgün çizimler uygulamada SVG olarak hazırlanır. 499 sesli yönerge ve geri bildirim Türkçe metinlerimizden [eSpeak NG](https://github.com/espeak-ng/espeak-ng) 1.52.0 ile üretildi. Sesleri yenilemek için eSpeak NG ve FFmpeg kurulu ortamda `node scripts/child-voice.mjs` çalıştır. Her bölümün sesleri `public/ilk-adim` içinde tek dosyada tutulur. Çizimli etkinlikler tarihsel olgularla ilişkili öğretim örnekleridir.
- İlk 12 etkinliğin 75 Türkçe ses kaydı, özgün metinlerden [eSpeak NG](https://github.com/espeak-ng/espeak-ng) 1.52.0 ile üretildi. Uygulama ses motoru dağıtmaz. Daha ileri deneylerde cihazda yüklü bir Türkçe ses varsa kullanılabilir.
- Baris Dere’nin [Yazılım nasıl öğrenilir](https://www.youtube.com/playlist?list=PLZYKO7600KN-SrrzbLe4dIt1MjR-bIOAY) dizisindeki öğretici konular için özgün açıklama ve deneyler hazırlandı. 12. videonun tanıtım içeriğinin yerine Codd’un 1970 tarihli çalışması kullanıldı. Video dökümü uygulamada dağıtılmaz.
- Başvuru kayıtları [tarih durakları](src/landmarks.json) ve [üniversite, video ve CS2023 eşlemeleri](src/study.json) içinde. Bunlar Atlasia’ya ait öğretim uyarlamalarıdır. Kaynak kurumlarla ortaklık veya akreditasyon iddiası yoktur.

## Matematik

[Matematik dizinindeki](src/math/catalog.ts) her ders kaynaklarını kendi içinde taşır. [MacTutor](https://mathshistory.st-andrews.ac.uk/) tarihleri ve biyografileri, [Clay Matematik Enstitüsü](https://www.claymath.org/millennium-problems/) Milenyum Problemlerinin durumlarını, [LMFDB](https://www.lmfdb.org/zeros/zeta/list?limit=5) Riemann deneyindeki ilk beş yüksekliği ve [First Proof](https://1stproof.org/) 2026 değerlendirmesini belgeliyor. Kaynaklar ve yayımlanan hesap sonuçları, özgün Türkçe derslerin dayanaklarıdır. Çizimler uygulamada hesaplanır.

Matematik yolunun ilk on dersi için 147 kayıt Türkçe metinlerden eSpeak NG 1.52.0 ve FFmpeg ile üretildi. Bu araçlar yüklüyken `node scripts/math-voice.mjs` kayıtları yeniden üretir. Bir metni değiştirirsen yeni kayıtları dinle, ardından `tests/mathPath.test.ts` içindeki metin özetini güncelle.

## Model sınırları

- Klasik devreler mantıksal seviyeleri gösterir. Ek modeller gerilim eşikleri, gürültü ve zamanlamayı örnek sayılarla ele alır. Gerçek elektronik bileşen toleransları ölçülmez.
- Çizelgelerde süreler sanal iş birimidir. Mimari karşılaştırmalar gerçek performans ölçümü değildir.
- Ağ, Git, SQL, C, COBOL, Rust ve FORTRAN örnekleri seçili fikirleri adım adım modeller. Ana bilgisayarın dosyalarına erişmezler.
- Programlar Atlas sanal makinelerinde yürür. QEMU, xv6 ve yerel derleyiciler için bağımsız çalışma rehberleri vardır.
- Tarihsel olaylar öğretim sırasından ayrı sunulur. İlgili teknik kaynaklar birincil metinlere ve yayıncı belgelerine yönlendirir.
