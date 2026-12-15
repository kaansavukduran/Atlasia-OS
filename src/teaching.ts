import { additions, scenes } from "./journey";
import early from "./early.txt?raw";
import middle from "./middle.txt?raw";
import late from "./late.txt?raw";
import { historyLessons } from "./historyLessons";
import { lessons } from "./lessons";

type Reading = { problem: string; walk: string; depth: string; bridge: string };
type Source = [string, string];
export const teaching: Reading[] = [];
for (const text of [early, middle, late]) {
  for (const line of text.trim().split("\n")) {
    const [id, problem, walk, depth, bridge, ...rest] = line.split("|");
    if (
      !/^\d+$/.test(id) ||
      +id > 359 ||
      teaching[+id] ||
      rest.length ||
      !bridge
    )
      throw Error("Ders metnini denetle: " + id);
    teaching[+id] = { problem, walk, depth, bridge };
  }
}
additions.forEach(
  ({ problem, walk, depth, bridge }, i) =>
    (teaching[388 + i] = { problem, walk, depth, bridge }),
);
historyLessons.forEach((lesson, i) => (teaching[i + 360] = lesson));

import { earlySources } from "./earlySources";
import { middleSources } from "./middleSources";
import { lateSources } from "./lateSources";
const bibliography: Record<number, Source> = {
  ...earlySources,
  ...middleSources,
  ...lateSources,
};
const readingCode: Record<string, [string, string]> = {
  cpu: ["Atlas-8 · Çevirici ve işlemci", "machine.ts"],
  gate: ["Mantık ağını değerlendirme", "circuit.ts"],
  compiler: ["Atlas dilini çevirme", "atlas.ts"],
  os: ["Atlas-32 · Kabuk ve görevler", "kernel.ts"],
  alu: ["Atlas-8 · Toplama ve bayraklar", "machine.ts"],
  tape: ["Bant ve okuma kafası", "labs.ts"],
  bits: ["Bayt gösterimi", "labs.ts"],
  ram: ["Bellek hücreleri", "labs.ts"],
  reg: ["Yazmaç ve saat", "labs.ts"],
};
export function references(id: number): Source[] {
  if (additions[id - 388]) return additions[id - 388].sources;
  const { lab } = lessons[id];
  const primary = historyLessons[id - 360]
    ? historyLessons[id - 360].source
    : bibliography[id];
  const [label, file] = historyLessons[id - 360]
    ? ["Tarihsel modeller", "historyModels.ts"]
    : (readingCode[lab] ?? ["Deneyin hesap adımları", "experiments.ts"]);
  return [
    primary,
    [
      label + " · " + file,
      "https://github.com/kaansavukduran/Atlasia-OS/blob/main/src/" + file,
    ] as Source,
  ];
}

const introduction: Record<string, string> = {
  tape: "Karelerin üzerindeki simgeler veridir. Vurgulu kareyi okuyan kafanın kuralı sabit. Bir kareye dokunarak simgesini değiştir. Adım, yalnız o anki kuralı uygular.",
  bits: "Her düğme bir basamağı açar veya kapatır. Altında o basamağın değeri yazıyor. Açık olanları toplayarak Onluk satırını kontrol et. Rastgele yeni bir desen seçer.",
  ram: "0x ile başlayan sayılar onaltılıktır. Kutunun üstünde adres, altında içerik var. Hücre seç, Yazılabilir kipte değerini düzenle. Salt okunur kipte yalnız bakabilirsin.",
  reg: "D dışarıdan gelen sayı, Q içeride saklanan sayı. Adım saati bir kez ilerletir. Yükle D’yi kopyalar, Tut eski Q’yu korur, Artır Q’ya bir ekler.",
  gate: "A ve B anahtardır. 1 etkin, 0 kapalı demek. Anahtara basıp çıkışı ve tablodaki satırı izle. Üstten başka bir kural seçebilir veya Devre ile kapıları bağlayabilirsin.",
  alu: "A ve B birer bayt, yani 0 ile 255 arasında iki sayı. ADD toplar. AND ortak 1’leri, OR en az bir tarafta 1 olanları, XOR yalnız bir tarafta 1 olanları seçer.",
  cpu: "Atlas-8 satırları önce sayılara çevirir. R0 ile R7 kısa süreli sekiz sayı kutusudur. MOV R0, 7 ilk kutuya 7 yazar. Adım bir komut işletir. PC sıradaki adresi gösterir. HALT programı durdurur.",
  pointer:
    "İndis, sıfırdan saydığın sıra numarasıdır. Her hücre dört baytlık bir sayı tutuyor. İşaretçi, sayıyı bulman için gereken adresi saklar.",
  structures:
    "Öğeleri soldan sağa yerleştir. Eksi işareti bir öğeyi çıkarır. FIFO en eskiyi, LIFO en yeniyi seçer. Bu sıralamalarla daha karmaşık yapıların işleyişini de izleyebilirsin.",
  sort: "Her sayı bir öğe. İki komşudan soldaki daha büyükse yerleri değişir. Her turda en büyük kalan değer sağa kadar gidebilir.",
  shell:
    "Kabuk, yazdığın satırı komutlara ayırır. Dikey çizginin solundaki çıktı sağdaki komuta girer. Örnekte hangi satırların filtreden geçtiğini izle.",
  orbit:
    "Konum cismin yerini, hız birim zamandaki değişimi gösterir. Model kısa aralıklarla hız ve konumu günceller. Ekrandaki iz hesaplanmış noktalardan oluşur.",
  cobol:
    "Burada tutar bir rakam dizisidir. Kesir basamağı sayısı, sağdan kaç hanenin kuruşa ayrılacağını bildirir. Ön sıfırlar kayıt uzunluğunu korur.",
  compiler:
    "Atlas dilinde let bir değere ad verir, print sonucunu gösterir. Derleyici bu yazıyı küçük işlem adımlarına çevirir. Atlas-8 ve Atlas-32 hedeflerini aynı kaynakla karşılaştırabilirsin.",
  scheduler:
    "Bütün işler aynı anda hazır. Zaman dilimi, bir işin tek turda kullanabileceği en uzun süredir. Kutuları soldan sağa sayarak aynı işin tekrar ne zaman işlemci aldığını bul.",
  paging:
    "Numaralar istenen sayfalar, çerçeveler onları tutacak yerlerdir. Aranan sayfa yoksa getirmen gerekir. Yer kalmayınca ilk gelen çıkar.",
  make: "Bir dosyayı değişmiş sayınca ondan üretilen dosyalar da eskir. Okları izleyerek hangi derleme adımlarının gerekli olduğunu gör.",
  ipc: "İstemci bir iş ister. Hizmet isteği karşılar. Çağrı tek yapı içinde ilerlerken mesaj ayrı bölümler arasında dolaşır. Buradaki adımlar süre ölçmez.",
  fs: "Dosya tam sığmasa bile bir blok daha gerekir. Toplam yer 16 blok. Bir dosya için ayrılan alanla kullanılan baytı ayrı ayrı oku.",
  network:
    "Bir iletiyi numaralı parçalara ayır. Kayıp parça için 0 tümünün geçtiği durumdur. Alıcıda eksik parça kalınca yeniden gönderimi izle.",
  db: "Anahtar aradığın kaydın numarasıdır. Model sayıları sıralar ve ortadan bakar. Hedef daha küçükse sağ taraftaki adaylara bir daha bakmaz.",
  git: "commit bir kayıt oluşturur. branch yeni bir ad ekler. switch çalıştığın dalı değiştirir. merge geçmişleri birleştirir. Kısa kimlikler çizimi okumayı kolaylaştırır.",
  rust: "Başlangıçta a verinin sahibidir. oku paylaşılan, yaz tek başına erişim ister. bırak açık ödünçleri bitirir. taşı yeni sahibi seçer. Bunlar deneyin Türkçe komutlarıdır.",
  os: "yaz ile dosya oluştur. Kaynak satırlarını noktalı virgülle ayırabilirsin. atlasc kodu çevirir, çalıştır Atlas-8’de işletir. Bilgisayarım ayrı bir Atlas-32 oturumudur.",
};
export function guidance(id: number) {
  if (scenes[id])
    return "Çizimdeki nesneye veya alttaki düğmeye dokun. Göster bir hareket yapar. Geri al son hareketini geri çevirir. Başa al ilk duruma döndürür. Deney defterim bölümünde bir denemeyi saklayabilir ve geri çağırabilirsin.";
  const key = lessons[id].lab;
  if (historyLessons[id - 360])
    return "Çalıştır hareketi başlatır. Duraklat ile durup Adım ve Geri ile tek tek incele. Başa al aynı girdiyi korur. Örneğe dön başlangıç değerlerini getirir. Kendi sürümünü saklayıp yeniden açabilirsin.";
  const basic = key in readingCode && !["compiler", "os"].includes(key);
  const controls = basic
    ? (["cpu", "tape", "reg"].includes(key)
        ? "Çalıştır adımları otomatik ilerletir. Duraklat ile incelemeye ara ver. "
        : "") + "Geri al önceki duruma döner. Sıfırla deneyi başa alır."
    : "Çalıştır ile örneği izle, Duraklat ile dur. Adım ve Geri ile tek tek incele. Sonucu gör son duruma atlar. Bu adımı sabitle ile bir değer değiştirmeden önce karşılaştırma noktası koy. Başa dön girdiyi korur. Örneği yükle ilk verileri geri getirir.";
  return (
    introduction[key] +
    " " +
    controls +
    " Sürümümü sakla ile kendi denemeni ayır, Sürümümü aç ile geri çağır."
  );
}
