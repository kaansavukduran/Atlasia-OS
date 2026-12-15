// Local recordings of the authored prompts. Engine: eSpeak NG 1.52.0
// (tr+f3, -p 42 -s 143 -g 1), mono MP3 22.05 kHz at 40 kbps.
// Each filename starts with the first 12 hex digits of SHA-256(UTF-8 text).
// Match exact text so that editing a prompt never replays an older phrase.
const recordings = new Map<string, string>([
  ["Her kâseye bir taş koy.", "883fa24ad98a"],
  ["Bir kâseye dokun. İçine bir taş koy.", "83e70f97b60d"],
  ["Bir taş koydun. Şimdi boş kâselere bak.", "1ee10eb1872b"],
  ["Bir kâse boş kaldı. Son taşı içine koy.", "0723699719c5"],
  ["Her kâsede bir taş var. Birine dokunup taşı geri al.", "1d20ad565402"],
  ["Yuvarlakları bul. Her birini kendi yuvasına gönder.", "146e50fd0999"],
  ["Yuvarlak bir parça seç. Keskin bir köşesi var mı?", "2d82ff145e8d"],
  ["Köşeler dışarı taşıyor. Bir de yuvarlak bir parça dene.", "1a8942c7eb50"],
  ["İki yuvarlak da yerinde. Renkleri değiştir.", "f4fd46edc3f9"],
  ["Bir sırayı yay. Sonra pulları çift çift bağla.", "76e6cd1fa1a8"],
  [
    "Hangi sıra daha uzun görünüyor? Eşleri bağlayınca ne olacak?",
    "384a6668b217",
  ],
  [
    "Her pulun eşi var. Aralarındaki boşluk değişse de sayıları eşit.",
    "cef28446e542",
  ],
  ["Bir pulun eşi yok. Eksik pulu geri koy.", "6f91b619452f"],
  ["Her kuşa bir kez dokun. Bir kuş, bir iz.", "efc6a735727a"],
  ["Bir kuşa dokun. Altına bir iz koy.", "6ff0401248f3"],
  ["Bir kuş. İz bırakmayan ötekilere bak.", "e10f38624e37"],
  ["Bu kuşun zaten bir izi var. İkinci iz koymadık.", "f2ff8dafadd3"],
  ["İki kuş. Bir kuş daha bekliyor.", "c39740bbe6b0"],
  ["Üç kuş, üç iz. Hepsini bir kez saydın.", "4e06abd7459e"],
  ["Bir pul ekle. Sonra o pulu geri al.", "4f520ca50b3b"],
  ["Üstte önceki, altta şimdiki sıra var. Bir pul ekle.", "c73af7b926aa"],
  ["Altta bir fazla var. Birini alırsan ne olur?", "2ad477ee7e9a"],
  [
    "Alttan bir pul gitti. Üstteki sıra nasıl değiştiğini gösteriyor.",
    "d2941fda16d9",
  ],
  ["Bütün pulları kaldır. Boş kaldığını bir çemberle göster.", "aba496e853d2"],
  ["Her çizgi bir pul. Bir pulu kaldır, çizgisine bak.", "f2fa83d51b8a"],
  ["Kutu boş. Bunu da kaydetmek için bir çember çiz.", "9c9c1fba954e"],
  [
    "Çember, burada hiç pul kalmadığını söylüyor. Buna sıfır diyoruz.",
    "f253f3ab81c1",
  ],
  ["Büyük, küçük, büyük, küçük… Aynı sırayı sürdür.", "c1b00a188374"],
  ["Boş yere ne gelsin? Aşağıdan birini seç.", "14561784a24c"],
  ["Bir boş yer daha var. Sırayı nasıl sürdürebilirsin?", "bb9821874b3b"],
  [
    "Son ikiliyi baştaki ikiliyle karşılaştır. Alttan seçerek son ikiliyi yeniden başlat.",
    "97dfc3e76f35",
  ],
  ["Büyük, küçük. Biçimi değiştirince de aynı sıra sürüyor.", "657467e0e0ba"],
  ["Bir adım at, sonra dön. Kartları değiştirip yeniden yürü.", "fd82ddc18282"],
  ["Önce yürü, sonra dön. Kaplumbağaya dokun.", "f9e668b9638c"],
  ["Bir kare ilerledi. Şimdi başını çevirsin.", "2dc1a508b289"],
  ["Önce dön, sonra yürü. Kaplumbağaya dokun.", "225d6cb3db5c"],
  ["Yandaki kareye ulaştı. Kartlara dokunup sırayı değiştir.", "23ebd8e83587"],
  ["Başını çevirdi. Şimdi önündeki kareye geçsin.", "c833a1f05311"],
  ["Üstteki kareye ulaştı. Kartlara dokunup sırayı değiştir.", "42e7fc06a5e4"],
  ["Komşu iki pulu bir bağla sar. Sonra bağı aç.", "e8c0203f4f33"],
  ["Beş pul. Yan yana duran bir çifte dokun.", "b0fafcf43211"],
  ["Bir demet, üç açık pul. Toplam yine beş.", "b69d50c7b5ec"],
  ["İki demet, bir açık pul. İstersen bir bağı aç.", "639a07ae542a"],
  [
    "Her pul için bir çizgi çiz. Üstünü ört ve çizgilerden geri kur.",
    "84c41fab60d9",
  ],
  ["Bir pula bak, yanına bir çizgi koy.", "e69f04bf140f"],
  ["İzlerle eşleştirdin. Kapağı açıp iki sıraya bak.", "30e41d9171b0"],
  ["Üsttekiler gizlendi. Her çizgi için alta bir pul koy.", "14ba12568b31"],
  [
    "İlk sırayla çizgileri karşılaştır. Her pula bir iz düşüyor mu?",
    "a11570f1210e",
  ],
  ["Her pula bir çizgi düştü. Şimdi üstünü ört.", "eda8c6f75016"],
  ["Açıkta bir çizgi var mı? Silmeyi dene.", "be54c489ce4d"],
  ["Çizgileri sayıp alttaki sırayı yeniden kur.", "9f1f6d22322c"],
  ["İki sıra eşit. Çizgiler miktarı hatırlattı.", "5364202a43ea"],
  ["Elmayı ve başağı damgala. Sonra kayıtlara bak.", "d2c8d415902f"],
  ["Çizgiler miktarı söylüyor. Hangi ürün olduğunu da çiz.", "7eb202b2c087"],
  [
    "İzler aynı sayıda. Resimlere bakıp ürünleri ayırabilirsin.",
    "69256b0f70b8",
  ],
  [
    "Miktar değişince izler değişti. Ürünün işareti aynı kaldı.",
    "81bdd028d091",
  ],
  [
    "Güneş iki, yaprak üç pul getirir. Aynı haberi iki kez göster.",
    "069593a7340f",
  ],
  ["Bir karta dokun. Altına getirdiği pulları koyacağız.", "fe11be136eef"],
  [
    "Kutuda 2 pul var. Kartın altındaki benek, haberi gördüğünü söylüyor.",
    "eda40548fe31",
  ],
  [
    "Kutuda 3 pul var. Kartın altındaki benek, haberi gördüğünü söylüyor.",
    "c343327c3a21",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 4 olurdu. Kutuda hâlâ 2 pul var.",
    "371d82d4f1bc",
  ],
  [
    "Kutuda 5 pul var. Kartın altındaki benek, haberi gördüğünü söylüyor.",
    "af10d50618ce",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 6 olurdu. Kutuda hâlâ 3 pul var.",
    "1fbe52c3614a",
  ],
  [
    "Bu kartın üç beneği doldu. Kutuda 2 pul var. Yeniden denemek için kutuyu boşalt.",
    "90a0b235fba1",
  ],
  [
    "Haberlerin toplamı 7 pul. Aynı kartı bir kez sayınca kutuda 5 pul var.",
    "f5cf114cdd21",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 7 olurdu. Kutuda hâlâ 5 pul var.",
    "bcba5b260bf2",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 8 olurdu. Kutuda hâlâ 5 pul var.",
    "f4d3f1454e15",
  ],
  [
    "Haberlerin toplamı 8 pul. Aynı kartı bir kez sayınca kutuda 5 pul var.",
    "8d052037f018",
  ],
  [
    "Bu kartın üç beneği doldu. Kutuda 3 pul var. Yeniden denemek için kutuyu boşalt.",
    "0fdb18b03706",
  ],
  [
    "Haberlerin toplamı 9 pul. Aynı kartı bir kez sayınca kutuda 5 pul var.",
    "25a23e7facfd",
  ],
  [
    "Bu kartın üç beneği doldu. Kutuda 5 pul var. Yeniden denemek için kutuyu boşalt.",
    "87297f3b1595",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 10 olurdu. Kutuda hâlâ 5 pul var.",
    "493ccc1cc23b",
  ],
  [
    "Haberlerin toplamı 11 pul. Aynı kartı bir kez sayınca kutuda 5 pul var.",
    "4572835a0776",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 12 olurdu. Kutuda hâlâ 5 pul var.",
    "36cbf0454db2",
  ],
  [
    "Aynı haber geri geldi. Hepsini saysaydık 13 olurdu. Kutuda hâlâ 5 pul var.",
    "68fca2195b15",
  ],
]);
export function localClip(id: number, text: string) {
  const name = id >= 388 && id < 400 && recordings.get(text);
  return name ? import.meta.env.BASE_URL + "voice/" + name + ".mp3" : undefined;
}

// Only stop speech started by this component. A late audio error or voice-list
// callback must never start a previous instruction after a learner navigates.
let stop: (() => void) | undefined;
export function hush(): void {
  const cancel = stop;
  stop = undefined;
  cancel?.();
}

function speakOnDevice(text: string, onError: () => void, onEnd?: () => void) {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) return onError();
  const read = () => {
    const voice = synth
      .getVoices()
      .find((v) => v.localService && /^tr(?:[-_]|$)/i.test(v.lang));
    if (!voice) return false;
    const line = new SpeechSynthesisUtterance(text);
    line.lang = "tr-TR";
    line.voice = voice;
    line.rate = 0.87;
    const cancel = () => synth.cancel();
    stop = cancel;
    line.onend = () => {
      if (stop === cancel) {
        stop = undefined;
        onEnd?.();
      }
    };
    line.onerror = (e) => {
      if (stop !== cancel) return;
      stop = undefined;
      if (e.error !== "canceled" && e.error !== "interrupted") onError();
    };
    try {
      synth.speak(line);
    } catch {
      stop = undefined;
      onError();
    }
    return true;
  };
  if (read()) return;
  if (synth.getVoices().length) return onError();
  // Some browsers populate the list only after the first call to getVoices().
  const dispose = () => {
    window.clearTimeout(timer);
    synth.removeEventListener("voiceschanged", ready);
  };
  const ready = () => {
    if (stop !== dispose) return;
    hush();
    if (!read()) onError();
  };
  const timer = window.setTimeout(ready, 1400);
  stop = dispose;
  synth.addEventListener("voiceschanged", ready);
}

export function speak(
  id: number,
  text: string,
  onError: () => void,
  clip?: string,
  onEnd?: () => void,
): void {
  hush();
  const url = clip ?? localClip(id, text);
  if (!url || !window.Audio) return speakOnDevice(text, onError, onEnd);
  const sound = new Audio();
  const cancel = () => {
    sound.onended = sound.onerror = null;
    sound.pause();
  };
  const fallback = () => {
    if (stop !== cancel) return;
    hush();
    speakOnDevice(text, onError, onEnd);
  };
  stop = cancel;
  sound.onended = () => {
    if (stop === cancel) {
      stop = undefined;
      onEnd?.();
    }
  };
  sound.onerror = fallback;
  sound.src = url;
  try {
    void sound.play().catch(fallback);
  } catch {
    fallback();
  }
}
