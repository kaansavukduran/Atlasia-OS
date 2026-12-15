import { cells, move, picture, stats, type Activity } from "./play";

// Scene inputs are compact integers. Validate them before a saved experiment
// can reach a loop, array index or SVG. Timing estimates use idealized models.
type Scene = Activity & { limits: number[] };
function activity({ limits, render, ...spec }: Scene): Activity {
  return {
    ...spec,
    render(state) {
      const safe =
        state.length === limits.length &&
        limits.every(
          (max, i) =>
            Number.isInteger(state[i]) && state[i] >= 0 && state[i] <= max,
        );
      return render(safe ? state : spec.initial);
    },
  };
}
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const bits = (n: number, w: number) => n.toString(2).padStart(w, "0");
const fmt = (n: number, digits = 2) =>
  n.toLocaleString("tr-TR", { maximumFractionDigits: digits });
const shade = "#176459",
  ink = "#242932",
  rust = "#aa4725",
  sand = "#dfcaa8";
function line(
  x: number,
  y: number,
  x2: number,
  y2: number,
  color = ink,
  w = 3,
) {
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
}
function dot(x: number, y: number, r: number, color = shade) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
}
function label(
  x: number,
  y: number,
  t: number | string,
  color = ink,
  size = 18,
) {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${color}" text-anchor="middle">${t}</text>`;
}
function block(x: number, y: number, w: number, h: number, c: string) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`;
}
function hit(index: number, art: string) {
  return `<g data-move="${index}">${art}</g>`;
}
const threshold = (n: number, lim: number, next: number[]) =>
  n < lim ? next : undefined;
const letters = ["A", "B", "C", "D"];
function countOnes(x: number) {
  return [...x.toString(2)].filter((c) => c === "1").length;
}

const tape = activity({
  title: "Gecikme mi, sonsuz döngü mü?",
  prompt:
    "İki kafayı birlikte ilerlet. Adım sınırından sonra bir kez daha bak.",
  initial: [0, 4],
  limits: [6, 5],
  why: "İlk okuyucu, 1 gördükçe sağa gider. 0 okuyunca durur. İkincisi ilk iki kare arasında gider gelir. Makinenin aynı durumu, aynı kafa konumu ve aynı bant içeriği yeniden oluştuğunda aynı kurallar aynı geleceği üretir. Yalnız adım sayısına bakarak bu sonuca varamayız.",
  tryIt:
    "Gözlem sınırını üçe indir. İlk okuyucu sınırı geçtikten sonra hangi adımda duruyor? Bant değişseydi sadece kafa konumunun tekrarlanması neyi gösterirdi?",
  render([t, cap]) {
    const n = cap || 4;
    const source = [1, 1, 1, 1, 1, 0];
    const row = (y: number, tit: string, pos: number, c: string) =>
      label(47, y + 6, tit) +
      source
        .map(
          (v, i) =>
            block(92 + 52 * i, y - 20, 45, 40, pos === i ? c : sand) +
            label(114 + 52 * i, y + 6, v, pos === i ? "white" : ink),
        )
        .join("");
    return {
      art:
        picture(
          row(26, "Tara", Math.min(5, t), shade) + row(78, "Dön", t % 2, rust),
          410,
          104,
        ) +
        stats(
          ["Adım", t],
          ["Sınır", n],
          ["Tekrar", t < 2 ? "Bekle" : "2 adım"],
        ),
      note:
        (t === 6
          ? "Üst kafa 0 okudu ve durdu."
          : t >= n
            ? "Süre doldu. Üst kafa için karar veremeyiz."
            : "Üst kafa sağa gidiyor.") +
        (t >= 2
          ? " Alt kafa iki adım önceki durumuna döndü."
          : " Alt kafa " + ((t % 2) + 1) + ". karede."),
      controls: [
        move("3 adım sınırı", [0, 3], n === 3),
        move("5 adım sınırı", [0, 5], n === 5),
        move("Sınıra git", [n, n]),
      ],
      step: threshold(t, 6, [t + 1, n]),
    };
  },
});

const relay = activity({
  title: "İki anahtar, sekiz bit",
  prompt:
    "A ve B anahtarlarını çevir. Seri ve paralel düzende lambaları izle. Sayacı 255’e getirip artır.",
  initial: [0, 0],
  limits: [255, 1],
  why: "Seri yolda iki bağlantı da tamamlanınca akım geçer. Paralelde tek kapalı bağlantı yeter. Sağdaki iki bit A ve B’yi sürüyor. Sekiz ikili konumun her biri iki seçenek sunar. Sıfırla birlikte 256 ayrı desen oluşur. Bir sonraki artış sekiz bitin dışına taşar.",
  tryIt:
    "Değeri 2’den 3’e çıkar. Birler basamağını kapatıp açarken hangi lamba sabit kalıyor? 255 ile 0 arasındaki geçişte elde bitini kontrol et.",
  render([n, c]) {
    const a = (n >> 1) & 1,
      b = n & 1;
    const sw = (x: number, y: number, bit: number, t: string) =>
      hit(
        t === "A" ? 0 : 1,
        block(x - 5, y - 22, 62, 47, "transparent") +
          dot(x, y, 4, ink) +
          line(x, y, x + 52, y - (bit ? 0 : 20), bit ? shade : rust, 5) +
          dot(x + 52, y, 4, ink) +
          label(x + 26, y + 22, t),
      );
    const lamp = (x: number, y: number, on: number) =>
      dot(x, y, 19, on ? shade : sand) +
      label(x, y + 6, on, on ? "white" : ink);
    const plus = [(n + 1) & 255, Number(n === 255)];
    const fig =
      label(99, 18, "Seri · VE") +
      label(316, 18, "Paralel · VEYA") +
      line(10, 78, 21, 78) +
      sw(21, 78, a, "A") +
      line(73, 78, 90, 78) +
      sw(90, 78, b, "B") +
      line(142, 78, 171, 78) +
      lamp(175, 78, a & b) +
      line(220, 78, 245, 78) +
      line(245, 47, 245, 108) +
      line(336, 47, 336, 108) +
      [47, 108]
        .map(
          (y, i) =>
            line(245, y, 265, y) +
            sw(265, y, i ? b : a, i ? "B" : "A") +
            line(317, y, 336, y),
        )
        .join("") +
      line(336, 78, 370, 78) +
      lamp(380, 78, a | b);
    return {
      art: picture(fig, 410, 138) + cells([...bits(n, 8)]),
      note: `Değer ${n} · Elde ${c}. A = ${a}, B = ${b}. Seri çıkış ${a & b}, paralel çıkış ${a | b}.`,
      controls: [
        move("A", [n ^ 2, 0], !!a),
        move("B", [n ^ 1, 0], !!b),
        move("255 yap", [255, 0]),
        move("1 ekle", plus),
      ],
      step: n < 4 || n === 255 ? plus : undefined,
    };
  },
});

const memory = activity({
  title: "Yazmayı ne zaman açalım?",
  prompt:
    "Giriş 1 ve yazma açıkken saat darbesi ver. Yazmayı kapatıp girişi sıfırla.",
  initial: [0, 1, 1, 0, 0],
  limits: [3, 1, 1, 15, 2],
  why: "Adresi bir dolabın çekmece numarası gibi düşün. Saat darbesinde yalnız seçili çekmece, yazma izni de açıksa girişteki biti alır. Diğer üç hücre önceki içeriklerini saklar. Bu ideal bellek modeli bir değeri okumayı ve aynı konuma başka bir değer yazmayı ayrı işlemler yapar.",
  tryIt:
    "İlk hücreye 1 yaz. Üçüncü hücreyi de değiştir. Yazma kapalıyken iki adres arasında gez. Giriş ve okunan değer her zaman aynı mı?",
  render([i, d, we, m, last]) {
    const next = [i, d, we, we ? (m & ~(1 << i)) | (d << i) : m, we ? 1 : 2];
    const guide =
      last === 1
        ? [i, d, 0, m, 0]
        : last === 2
          ? undefined
          : !we && d
            ? [i, 0, 0, m, 0]
            : next;
    return {
      art:
        picture(
          seq(4)
            .map((j) =>
              hit(
                4 + j,
                label(50 + j * 100, 22, "Adres " + j) +
                  block(13 + j * 100, 34, 75, 64, i === j ? shade : sand) +
                  label(
                    50 + j * 100,
                    76,
                    (m >> j) & 1,
                    i === j ? "white" : ink,
                    32,
                  ),
              ),
            )
            .join(""),
          400,
          110,
        ) +
        stats(
          ["Giriş", d],
          ["Yazma", we ? "Açık" : "Kapalı"],
          ["Okunan", (m >> i) & 1],
        ),
      note:
        last === 1
          ? `Adres ${i} şimdi ${d} tutuyor. Diğer hücreler korunuyor.`
          : last === 2
            ? "Yazma izni kapalıydı. Saat darbesi tek bir biti bile değiştirmedi."
            : "Darbe gelmeden saklanan bit değişmez.",
      controls: [
        move("Adres değiştir", [(i + 1) % 4, d, we, m, 0]),
        move("Girişi çevir", [i, 1 - d, we, m, 0]),
        move(we ? "Yazmayı kapat" : "Yazmayı aç", [i, d, 1 - we, m, 0]),
        move("Saat darbesi", next),
        ...seq(4).map((j) => move("Adres " + j, [j, d, we, m, 0], i === j)),
      ],
      step: guide,
    };
  },
});

const timing = activity({
  title: "Geçerli sinyal, doğru zaman",
  prompt: "Gerilimi oynat, ardından iki kapı için ayrılan süreyi değiştir.",
  initial: [5, 4, 3],
  limits: [10, 8, 5],
  why: "Alıcı bu modelde 0,3 V altında 0, 0,7 V üstünde 1 okur. Arada hiçbir sonuca güvenemeyiz. Birinci kapıdan çıkan işaret ikincinin girişine gider. Yol gecikmeleri toplanır. Gerçek devrelerde hat gecikmesi ve veriyi kararlı tutma gereksinimi için de süre gerekir.",
  tryIt:
    "Gerilimi 0,8 V yap. İkinci kapıyı hızlandırmak ile saat aralığını uzatmak aynı sonucu verir mi? Sinyali tekrar 0,5 V düzeyine indir.",
  render([v, b, g]) {
    const state = v < 3 ? "0" : v > 7 ? "1" : "Belirsiz",
      delay = 2 + g;
    const fig =
      block(10, 25, 118, 12, shade) +
      block(130, 25, 158, 12, sand) +
      block(290, 25, 120, 12, shade) +
      dot(10 + v * 40, 31, 9, rust) +
      label(130, 16, "0,3 V") +
      label(290, 16, "0,7 V") +
      block(10, 66, 99, 32, ink) +
      block(110, 66, g * 50, 32, shade) +
      label(60, 88, "2 ns", "white") +
      label(110 + 25 * g, 88, g + " ns", "white") +
      line(10 + 50 * b, 56, 10 + 50 * b, 110, rust, 4);
    return {
      art:
        picture(fig, 420, 114) +
        stats(
          ["Gerilim", fmt(v / 10) + " V"],
          ["Giriş", state],
          ["Süre", b + " ns"],
        ),
      note: `Yol ${delay} ns. ${b < delay ? `${delay - b} ns eksik.` : `${b - delay} ns kaldı.`} ${state === "Belirsiz" ? "Gerilim de belirsiz bölgede." : b >= delay ? "İdeal modelde sinyal zamanında ulaşır." : "Geçerli giriş tek başına yeterli olmaz."}`,
      controls: [
        move("−0,1 V", [Math.max(0, v - 1), b, g]),
        move("+0,1 V", [Math.min(10, v + 1), b, g]),
        move("Süreyi değiştir", [v, b === 8 ? 3 : b + 1, g]),
        move("Kapıyı değiştir", [v, b, g === 3 ? 1 : 3]),
      ],
      step:
        v >= 3 && v <= 7
          ? [v + 1, b, g]
          : b < delay
            ? [v, b + 1, g]
            : undefined,
    };
  },
});

const allocation = activity({
  title: "İki sınır, tek hedef",
  prompt:
    "x + y ≤ 6 ve 2x + y ≤ 8 koşullarında 3x + 2y değerini büyüt. Sonra ikinci sınırı değiştir.",
  initial: [0, 0, 8],
  limits: [6, 6, 10],
  why: "Her nokta iki işe ayrılan miktarları verir. Bir iş birinci kaynaktan bir, ikinciden iki pay kullanır. Diğeri ikisinden de birer pay alır. İki sınırı da aşmayan noktalar uygundur. Doğrusal bir hedefin bu kapalı çokgen üzerindeki en iyi değerlerinden birini köşelerde bulabilirsin.",
  tryIt:
    "Önce (2,4) noktasını kur. İkinci kaynak artınca aynı nokta yine en iyi seçim mi? Yalnız ilk işin getirisiyle karar vermeyi dene.",
  render([x, y, limit]) {
    const cap = limit === 10 ? 10 : 8;
    const allowed = (i: number, j: number) => i + j <= 6 && 2 * i + j <= cap;
    const best = [cap - 6, 12 - cap];
    const valid = allowed(x, y);
    const grid = seq(7)
      .map(
        (i) =>
          label(i * 41 + 38, 187, i) +
          label(14, 163 - 24 * i, i) +
          seq(7)
            .map((j) =>
              dot(38 + 41 * i, 157 - 24 * j, 5, allowed(i, j) ? shade : sand),
            )
            .join(""),
      )
      .join("");
    const corners = [[0, 0], [0, 6], best, [cap / 2, 0]];
    const pick = corners.findIndex(([a, b]) => x === a && y === b);
    const next = [...corners[(pick + 1) % 4], cap];
    return {
      art: picture(
        grid +
          dot(38 + 41 * x, 157 - 24 * y, 11, rust) +
          dot(38 + 41 * x, 157 - 24 * y, 4, "white") +
          label(354, 47, "x + y") +
          label(354, 71, x + y + " / 6") +
          label(354, 116, "2x + y") +
          label(354, 140, 2 * x + y + " / " + cap),
        407,
        195,
      ),
      note: `x = ${x}, y = ${y}. ${valid ? `Getiri ${3 * x + 2 * y}.` : "Kaynak aşıldı."} ${x === best[0] && y === best[1] ? "İki sınır burada kesişiyor. Bu en yüksek getiri." : "Yeşil noktalar iki koşula da uyar."}`,
      controls: [
        move("x artır", [(x + 1) % 7, y, cap]),
        move("y artır", [x, (y + 1) % 7, cap]),
        move("Köşe seç", next),
        move("Sınır " + (cap === 8 ? 10 : 8) + " olsun", [x, y, 18 - cap]),
      ],
      step: pick < 3 ? next : undefined,
    };
  },
});

const compression = activity({
  title: "Kısa kod, uzun tablo",
  prompt:
    "Önce dört harfi kodla. En kısa sözcüğü başka bir harfe ver ve mesajı çöz.",
  initial: [0, 0, 1, 0],
  limits: [2, 1, 4, 1],
  why: "Bir harfe 0, diğerlerine 10 ve 11 veriyoruz. Hiçbir kod başka bir kodun başlangıcı olmadığı için bitler soldan sağa tek anlamlı çözülür. Sık gelen harfe kısa kod vermek yararlıdır. Alıcı iki tabloyu da biliyorsa hangisini kullanacağını belirtmenin de bir bedeli olabilir.",
  tryIt:
    "Yeni tabloyu iletmek için örnekte üç bitlik başlık kullan. Tek mesajda kazanç kaldı mı? Dört mesajı aynı başlık altında göndererek farkı karşılaştır.",
  render([first, show, k, header]) {
    const times = k || 1;
    const words = seq(3).map((i) => ["0", "10", "11"][(i - first + 3) % 3]);
    const stream = [0, 0, 1, 2].map((i) => words[i]).join("");
    const decoded: string[] = [];
    let tmp = "";
    for (const bit of stream) {
      tmp += bit;
      const j = words.indexOf(tmp);
      if (j !== -1) {
        decoded.push(letters[j]);
        tmp = "";
      }
    }
    const total = times * stream.length + 3 * header;
    return {
      art:
        stats(["A", words[0]], ["B", words[1]], ["C", words[2]]) +
        cells(show ? decoded : [...stream]) +
        stats(["Sabit", 8 * times + " bit"], ["Değişken", total + " bit"]),
      note: `AABC için bir ileti ${stream.length} bit. ${times} ileti ve ${3 * header} bit başlıkla fark ${8 * times - total} bit. ${total > 8 * times ? "Başlık tasarrufu aştı." : "Pozitif fark yer kazandırır."}`,
      controls: [
        move("Kısa kodu değiştir", [(first + 1) % 3, 0, times, header]),
        move(show ? "Bitleri gör" : "Geri çöz", [
          first,
          1 - show,
          times,
          header,
        ]),
        move(header ? "Başlığı çıkar" : "3 bit başlık ekle", [
          first,
          show,
          times,
          1 - header,
        ]),
        move(times === 1 ? "4 ileti" : "1 ileti", [
          first,
          show,
          times === 1 ? 4 : 1,
          header,
        ]),
      ],
      step: show ? undefined : [first, 1, times, header],
    };
  },
});

// A small interpreter for two nested calls. PC is the next instruction.
// Stack entries are return addresses, independent of the values being added.
function callTrace(n: number) {
  const commands = [
    "Topla’yı çağır",
    "Dur",
    "Ekle’yi çağır",
    "Sayacı artır",
    "Sınırdaysa dön",
    "Topla’ya dön",
    "Toplama kat",
    "Geri dön",
  ];
  const stack: number[] = [];
  let pc = 0,
    total = 0,
    k = 1;
  const frames = [];
  while (true) {
    frames.push({ pc, next: commands[pc], total, k, stack: [...stack] });
    if (pc === 1) break;
    switch (pc) {
      case 0:
        stack.push(1);
        pc = 2;
        break;
      case 2:
        stack.push(3);
        pc = 6;
        break;
      case 3:
        k++;
        pc = 4;
        break;
      case 4:
        pc = k > n ? stack.pop()! : 5;
        break;
      case 5:
        pc = 2;
        break;
      case 6:
        total += k;
        pc = 7;
        break;
      case 7:
        pc = stack.pop()!;
        break;
    }
  }
  return frames;
}

const calls = activity({
  title: "Yordamdan geri dönüş",
  prompt:
    "Göster düğmesiyle çağrıları izle. Yığında en sağdaki sayı ilk dönüş adresi.",
  initial: [5, 0],
  limits: [6, 40],
  why: "Program sayacı bir sonraki komutun adresini tutar. Topla yordamı Ekle’yi çağırınca iki dönüş adresi birikir. Ekle önce en son bırakılan adrese döner. Topla bitince baştaki çağrının dönüş adresini kullanır. Bu küçük modelde her komuta tek bir adres ayrılmıştır.",
  tryIt:
    "Sınırı üç yap. İlk toplama işlenmeden hemen önce yığında hangi iki sayı var? Son toplama adımında toplamı ve ana programa dönüldüğünde yığını tekrar incele.",
  render([limit, t]) {
    const n = limit || 5,
      trace = callTrace(n),
      end = trace.length - 1;
    t = Math.min(t, end);
    const { pc, next, total, k, stack } = trace[t];
    return {
      art:
        stats(["Komut", pc], ["Sayaç", k], ["Toplam", total]) +
        cells(stack.length ? stack : ["Boş yığın"], stack.length - 1),
      note:
        t === end
          ? `Program durdu. 1 ile ${n} arasındaki sayıların toplamı ${total}.`
          : `Sırada “${next}” var. ${pc === 7 ? "Ekle en üst adresi alacak." : pc === 4 ? "Sayaç " + n + "’i aşarsa ana programa dön." : "Yığında " + stack.length + " adres bekliyor."}`,
      controls: [
        move("1 ile 3", [3, 0], n === 3),
        move("1 ile 5", [5, 0], n === 5),
        move("Son toplam", [n, end - 3]),
        move("Dönüşü bitir", [n, end]),
      ],
      step: threshold(t, end, [n, t + 1]),
    };
  },
});

function parityWord(n: number) {
  const w = [0, 0, 0, n >> 3, 0, (n >> 2) & 1, (n >> 1) & 1, n & 1];
  for (const p of [1, 2, 4])
    w[p] = w.reduce((a, v, i) => a ^ (i & p ? v : 0), 0);
  return w.slice(1);
}
const hamming = activity({
  title: "Yedi hücrede hata avı",
  prompt:
    "Seçili biti ters çevir. Denetim sonucunu oku. Bir bit daha değiştir.",
  initial: [11, 0, 4],
  limits: [15, 127, 6],
  why: "Birinci, ikinci ve dördüncü hücreler eşlik bitidir. Her biri, konum numarasında kendi basamağı açık olan hücrelerin toplamını çift tutar. Değişen denetimlerin ağırlıkları toplandığında tek bozuk bitin yeri bulunur. İki bit değişirse aynı hesap başka bir hücreyi işaret edebilir.",
  tryIt:
    "Önce beşinci biti boz ve onar. Sonra beşinci ve altıncıyı birlikte boz. İşaretlenen üçüncü konum neden gerçek hatalardan biri değil?",
  render([n, mask, cursor]) {
    const w = parityWord(n).map((b, i) => b ^ ((mask >> i) & 1));
    const syndrome = w.reduce((s, b, i) => s ^ (b ? i + 1 : 0), 0);
    const errors = countOnes(mask);
    const fig = w
      .map((b, i) => {
        const content =
          label(30 + i * 57, 21, i + 1 + ([0, 1, 3].includes(i) ? " P" : "")) +
          block(7 + i * 57, 31, 46, 48, (mask >> i) & 1 ? rust : sand) +
          label(30 + i * 57, 63, b, (mask >> i) & 1 ? "white" : ink, 24) +
          (i === cursor ? line(8 + i * 57, 86, 52 + i * 57, 86, shade, 5) : "");
        return i === cursor
          ? hit(1, content)
          : i === (cursor + 1) % 7
            ? hit(0, content)
            : content;
      })
      .join("");
    return {
      art:
        picture(fig, 402, 94) +
        stats(
          ["Veri", bits(n, 4)],
          ["Denetim", bits(syndrome, 3) + "₂"],
          ["Konum", syndrome || "Yok"],
        ),
      note:
        errors > 1
          ? `${errors} bit değişti. Sonuca güvenemeyiz. Onarımı denersen kalan hataları izle.`
          : syndrome
            ? `Tek hata ${syndrome}. hücrede. Denetim bitleri P ile gösterildi.`
            : "Denetimler tutarlı. Alt çizgi seçilen hücreyi gösteriyor.",
      controls: [
        move("Sonraki bit", [n, mask, (cursor + 1) % 7]),
        move("Ters çevir", [n, mask ^ (1 << cursor), cursor]),
        move("Veriyi değiştir", [(n + 1) % 16, 0, 4]),
        ...(syndrome
          ? [move("Onar", [n, mask ^ (1 << (syndrome - 1)), cursor])]
          : []),
      ],
      step: mask === 0 ? [n, 1 << cursor, cursor] : undefined,
    };
  },
});

// Each of the nine pairs is a node. Search for a shortest path to (0, 2).
function neighbors(id: number) {
  const a = Math.floor(id / 3),
    b = id % 3;
  return [
    a > 0 ? id - 3 : -1,
    a < 2 ? id + 3 : -1,
    b > 0 ? id - 1 : -1,
    b < 2 ? id + 1 : -1,
  ];
}
function plan(id: number) {
  const todo = [[id]],
    seen = new Set([id]);
  for (const path of todo) {
    const last = path.at(-1)!;
    if (last === 2) return path;
    for (const adj of neighbors(last))
      if (adj >= 0 && !seen.has(adj)) {
        seen.add(adj);
        todo.push([...path, adj]);
      }
  }
  return [id];
}
const puzzle = activity({
  title: "İki taş için bir plan",
  prompt:
    "A solda, B sağda olsun. Bir taşı birer bölme kaydır. Ortada buluşabilirler.",
  initial: [6, 64, 0],
  limits: [8, 511, 1],
  why: "Her taş için üç olası yer var. Birlikte dokuz düzen oluşur. Bir taşı tek bölme kaydırmak iki düzen arasında bağlantı kurar. Bilgisayar bir adımda, ardından iki adımda erişilen düzenleri inceler. Ziyaret edilen düzenleri hatırlamak aynı yolu tekrar tekrar incelemeyi önler.",
  tryIt:
    "Bir taşı ileri ve geri götür. Tekrar uyarısını gör. Ardından sıradaki adımı bilgisayara seçtir. Eşit maliyetli hareketlerde plan en az kaç hamle gerektiriyor?",
  render([id, history, revisit]) {
    const labels = ["A sola", "A sağa", "B sola", "B sağa"],
      path = plan(id);
    const update = (v: number) => [
      v,
      history | (1 << id) | (1 << v),
      (history >> v) & 1,
    ];
    const art =
      seq(3)
        .map(
          (i) =>
            block(12 + i * 134, 36, 121, 72, sand) +
            label(72 + i * 134, 24, ["A hedefi", "Orta", "B hedefi"][i]),
        )
        .join("") +
      [Math.floor(id / 3), id % 3]
        .map(
          (p, i) =>
            dot(44 + 134 * p + 54 * i, 72, 24, i ? rust : shade) +
            label(44 + 134 * p + 54 * i, 79, letters[i], "white"),
        )
        .join("");
    return {
      art:
        picture(art, 412, 118) +
        stats(
          ["Görülen", countOnes(history | (1 << id)) + " / 9"],
          ["En az hamle", path.length - 1],
        ),
      note:
        `A ${Math.floor(id / 3) + 1}. bölmede, B ${(id % 3) + 1}. bölmede. ` +
        (id === 2
          ? "Hedefe ulaştın."
          : revisit
            ? "Bu düzeni daha önce gördün."
            : "Göster düğmesi en kısa planın ilk hareketini uygular."),
      controls: neighbors(id).flatMap((v, i) =>
        v < 0 ? [] : [move(labels[i], update(v))],
      ),
      step: path.length > 1 ? update(path[1]) : undefined,
    };
  },
});

const cooling = activity({
  title: "Isı kaybı ve adım boyu",
  prompt:
    "Başlangıç 80 °C, ortam 20 °C. Yaklaşık hesabı sürekli çözümle karşılaştır.",
  initial: [0, 0],
  limits: [3, 6],
  why: "Euler yönteminde bir adımın başındaki soğuma hızını o aralık boyunca sabit sayarız. Burada her saniyede sıcaklık farkının yarısı kadar değişim öngörülüyor. Adım h saniyeyse fark 1 − h/2 ile çarpılır. Çok büyük bir adım yapay salınım ve büyüme üretebilir.",
  tryIt:
    "Önce birer saniyelik üç adım at. 50, 35 ve 27,5 değerlerini izle. Sonra yarım saniyelik altı adımla aynı üç saniyeyi hesapla. İki hatayı karşılaştır.",
  render([choice, t]) {
    const h = [1, 0.5, 3, 5][choice];
    const approx = (i: number) => 20 + 60 * (1 - h / 2) ** i;
    const exact = (i: number) => 20 + 60 * Math.exp((-h * i) / 2);
    const extent = Math.max(60, ...seq(7).map((i) => Math.abs(approx(i) - 20)));
    const point = (f: (i: number) => number, i: number) => [
      31 + i * 58,
      83 - (65 * (f(i) - 20)) / extent,
    ];
    const graph = (f: (i: number) => number, c: string) =>
      seq(t + 1)
        .map((i) => {
          const [x, y] = point(f, i),
            [x0, y0] = point(f, i - 1);
          return (i ? line(x0, y0, x, y, c, 3) : "") + dot(x, y, 5, c);
        })
        .join("");
    return {
      art:
        picture(
          line(18, 83, 395, 83, ink, 1) +
            graph(exact, shade) +
            graph(approx, rust),
          410,
          165,
        ) +
        stats(
          ["Süre", fmt(t * h) + " s"],
          ["Euler", fmt(approx(t), 3) + " °C"],
          ["Sürekli", fmt(exact(t), 3) + " °C"],
        ),
      note: `Kiremit rengi yaklaşık değer, yeşil sürekli çözüm. Mutlak hata ${fmt(Math.abs(approx(t) - exact(t)), 3)} °C. ${h > 2 ? "Sıcaklık farkı işaret değiştiriyor." : ""}`,
      controls: [1, 0.5, 3, 5].map((k, i) =>
        move(fmt(k) + " s", [i, 0], choice === i),
      ),
      step: threshold(t, 6, [choice, t + 1]),
    };
  },
});

const structures = activity({
  title: "Sıra ile yerleşim farklıdır",
  prompt:
    "A, B ve C’den birini çıkar. Aynı kayıtları başka yapıyla yeniden dene.",
  initial: [0, 0],
  limits: [3, 3],
  why: "Bir yığın en son eklenen kaydı, kuyruk ise en eski kaydı çıkarır. Halka tampon, sırayı korurken baştaki boş yeri yeniden kullanır. Bağlı listede bir öğeyi eklemek komşular arasındaki bağlantıları değiştirir. Dinamik dizi dolduğunda tüm değerleri daha geniş bir alana kopyalamak gerekebilir.",
  tryIt:
    "Üç yuvadan A’yı kaldır, D’yi ekle. Fiziksel sıra ile çıkış sırasını karşılaştır. Listeye B eklerken önce hangi düğümün adresini korumak gerekiyor?",
  render([kind, t]) {
    const modes = ["Yığın", "Halka", "Liste", "Dizi"];
    const data = letters.slice(0, 3);
    let msg = "",
      order: string[] = [],
      head = -1;
    if (kind === 2) {
      const toC = t > 0,
        toB = t > 1;
      order = toB ? data : ["A", "C"];
      msg = toB
        ? "A artık B’ye, B ise C’ye bağlı."
        : toC
          ? "B’den C’ye bağlantı hazır. A hâlâ doğrudan C’ye bağlı."
          : "A ve C arasında yer açmak için B’nin sonraki adresini ayarla.";
      return {
        art:
          stats(
            ["A sonrası", toB ? "B" : "C"],
            ["B sonrası", toC ? "C" : "Boş"],
            ["C sonrası", "Son"],
          ) + cells(order),
        note: msg,
        controls: modes.map((m, i) => move(m, [i, 0], kind === i)),
        step: threshold(t, 2, [kind, t + 1]),
      };
    }
    if (kind === 0) {
      const removed = t ? data.pop() : "";
      if (t > 1) data.push("D");
      order = [...data].reverse();
      head = data.length - 1;
      msg =
        t > 1
          ? "D en üstte, önce o çıkar."
          : removed
            ? "En son eklenen C çıktı. Sıradaki B."
            : "Yığına A, B, C sırayla girdi. Göster düğmesiyle üsttekini al.";
    } else if (kind === 1) {
      head = t ? 1 : 0;
      if (t) data[0] = t > 1 ? "D" : "·";
      order = seq(t === 1 ? 2 : 3).map((i) => data[(head + i) % 3]);
      msg =
        t > 1
          ? "İlk hücrede artık D var. Okuma B’den başlar."
          : t
            ? "A çıktı, okuma konumu B’ye geçti."
            : "Göster düğmesi ilk kaydı çıkarır. Yazma başa saracak.";
    } else {
      if (t) data.push("·", "·", "·");
      if (t > 1) data[3] = "D";
      order = data.filter((v) => v !== "·");
      msg =
        t > 1
          ? "D dördüncü yuvaya eklendi. İki yuva boş."
          : t
            ? "Üç kayıt altı yuvalı diziye kopyalandı."
            : "Dizi dolu. D için Göster düğmesiyle kapasiteyi ikiye katla.";
    }
    return {
      art: cells(data, head) + stats(["Çıkış sırası", order.join(" ")]),
      note: msg,
      controls: modes.map((m, i) => move(m, [i, 0], kind === i)),
      step: threshold(t, 2, [kind, t + 1]),
    };
  },
});

const typeView = activity({
  title: "Bir kodu sayı sanınca",
  prompt:
    "Ürün kodunu sayıya dönüştür. Bir iç blok aç ve aynı adı yeniden tanımla.",
  initial: [0, 0, 0],
  limits: [1, 1, 1],
  why: "Ürün kimliğindeki her karakter ayırt edici olabilir. Sayıya dönüşüm, baştaki sıfırların kaç tane olduğunu saklamaz. Bir blok içindeki yeni isim önce dışarıdaki ismi gölgeler, blok kapanınca önceki değer tekrar görülür. Bir değerin türüyle o değerin bayt gösterimi farklı konulardır.",
  tryIt:
    "Dış değeri sayıya dönüştür. Aynı adı iç blokta kullan ve dışarı çık. Ş harfinin UTF-8 baytlarını incele. Tek bir harfi saklamak kaç bayt gerektirdi?",
  render([numeric, inner, show]) {
    const outer = numeric ? 12 : "0012",
      visible = inner ? "Ş" : outer;
    const bytes = [...new TextEncoder().encode(String(visible))];
    return {
      art:
        stats(
          ["Dış ad", outer],
          ["İç ad", inner ? "Ş" : "Kapalı"],
          ["Okunan", visible],
        ) +
        (show
          ? cells(
              bytes.map((x) => x.toString(16).toUpperCase().padStart(2, "0")),
            )
          : ""),
      note: show
        ? `Görünür değerin metin biçimi UTF-8 ile ${bytes.length} bayt. Her kutu onaltılık bir baytı gösteriyor.`
        : inner
          ? "İç bloktaki ürün adı, dışarıdaki adı gölgeliyor."
          : numeric
            ? "Sayısal değer 12. Kodun baştaki iki sıfırı kayboldu."
            : "Metin değeri dört karakter tutuyor.",
      controls: [
        move(numeric ? "Özgün kodu getir" : "Sayıya çevir", [
          1 - numeric,
          inner,
          show,
        ]),
        move(inner ? "Bloktan çık" : "İç blok aç", [numeric, 1 - inner, show]),
        move("UTF-8", [numeric, inner, 1 - show], !!show),
      ],
      step: !numeric
        ? [1, inner, show]
        : !inner
          ? [1, 1, show]
          : !show
            ? [1, 1, 1]
            : undefined,
    };
  },
});

function schedule(quantum: number) {
  const left = [4, 2],
    out: number[] = [];
  while (left.some((v) => v > 0))
    for (let i = 0; i < 2; i++) {
      const run = Math.min(quantum, left[i]);
      out.push(...Array(run).fill(i));
      left[i] -= run;
    }
  return out;
}
const scheduling = activity({
  title: "Yanıt ve bekleme",
  prompt:
    "Görevler aynı anda hazır. A dört, B iki birim ister. Bekletme kuralını değiştir.",
  initial: [0, 0],
  limits: [2, 6],
  why: "İlk yanıt bir görevin ilk kez işlemciyi gördüğü andır. Bekleme, görev bitene kadar hazır olduğu halde çalışamadığı bütün aralıkları kapsar. Küçük zaman dilimleri ilk yanıtı hızlandırabilir ama görevler arasında daha sık geçiş gerekir. Burada geçiş maliyeti sıfır varsayıldı.",
  tryIt:
    "A bitene kadar B’yi beklet. Sonra birer birim sırayla çalıştır. B ilk kez ne zaman başlıyor, ne zaman bitiyor? Her geçiş bir birim sürse sonuç değişir miydi?",
  render([k, t]) {
    const list = schedule([4, 1, 2][k]),
      b = list.indexOf(1),
      end = list.lastIndexOf(1) + 1;
    const wait = list.slice(0, Math.min(t, end)).filter((x) => x === 0).length;
    const switches = list
      .slice(0, t)
      .filter((x, i) => i > 0 && list[i - 1] !== x).length;
    return {
      art:
        cells(
          list.map((x, i) => (i < t ? letters[x] : "·")),
          t - 1,
        ) +
        stats(
          ["B ilk yanıt", t > b ? b : "Bekliyor"],
          ["B bekleme", wait],
          ["B bitiş", t >= end ? end : "Sürüyor"],
        ),
      note: `${t} birim geçti. ${switches} görev değişimi oldu. ${t < 6 ? `Sırada ${letters[list[t]]} var.` : "İki görev de bitti."}`,
      controls: ["İlk gelen", "1 birim", "2 birim"]
        .map((m, i) => move(m, [i, 0], k === i))
        .concat(move("Sona git", [k, 6])),
      step: threshold(t, 6, [k, t + 1]),
    };
  },
});

const objects = activity({
  title: "Bir nesneye iki yoldan ulaşmak",
  prompt:
    "İki sayacı ayrı ayrı artır. B adını A’nın sayacına bağla ve yeniden artır.",
  initial: [0, 0, 0],
  limits: [99, 99, 1],
  why: "İki örneğin başlangıç değerleri aynı olsa bile kimlikleri ayrıdır. B adını A’nın gösterdiği nesneye bağladığımızda her iki görünüm de aynı değeri okur. Ayrı bir kopya oluşturursak o andaki değer korunur ama sonraki değişiklikler yalnız hedef nesneye gider.",
  tryIt:
    "A’yı iki kez artır. B’yi aynı nesneye bağla, sonra B’yi artır. Şimdi B’ye kopya ver ve deneyi tekrarla. A’nın değeri hangi adımda sabit kaldı?",
  render([a, b, shared]) {
    const arrow = (x: number, y: number) =>
      line(x, 45, y, 88, shade, 4) + dot(y, 88, 6);
    const inc = (n: number) => (n === 99 ? 0 : n + 1);
    return {
      art: picture(
        label(100, 28, "A") +
          label(300, 28, "B") +
          arrow(100, 92) +
          arrow(300, shared ? 108 : 300) +
          hit(
            0,
            block(35, 93, 130, 46, shade) +
              label(100, 122, "N1 · " + a, "white"),
          ) +
          hit(
            shared ? 2 : 1,
            block(235, 93, 130, 46, sand) +
              label(300, 122, shared ? "Kopyala" : "N2 · " + b),
          ),
        400,
        149,
      ),
      note: `A = ${a}, B = ${shared ? a : b}. ${shared ? "İki ad da N1’i okuyor." : "Her ad ayrı bir nesne okuyor."} Sayaçlar 99’dan sonra 0’a döner.`,
      controls: [
        move("A +1", [inc(a), b, shared]),
        move("B +1", shared ? [inc(a), b, 1] : [a, inc(b), 0]),
        move(
          shared ? "B’ye kopya ver" : "B’yi A’ya bağla",
          shared ? [a, a, 0] : [a, b, 1],
        ),
      ],
      step: !shared ? [a, b, 1] : a === 0 ? [1, b, 1] : undefined,
    };
  },
});

const cost = activity({
  title: "Bulmak ve denetlemek",
  prompt:
    "Son sayıyı iki yöntemle ara. Üçgene geçip komşulara farklı renkler ver.",
  initial: [0, 0, 0, 0, 0],
  limits: [1, 2, 1, 32, 26],
  why: "Doğrusal arama baştan yürür. İkili arama sıralı verinin ortasına bakar, olası aralığın yaklaşık yarısını eler. Saydığımız şey her iki yöntemde de incelenen eleman sayısı. Üçgende ise bir çözüm önerisini denetlemek için yalnız üç kenara bakıyoruz. Bu küçük deney P ve NP sorusunu çözmez.",
  tryIt:
    "Listeyi iki katına çıkar. Son elemanı bulma maliyeti ne kadar arttı? Şimdi ilk elemanı ara. Üçgende 27 atamanın kaç tanesi geçerli?",
  render([mode, k, first, t, c]) {
    if (mode) {
      const colors = [shade, rust, ink],
        points = [
          [75, 125],
          [176, 30],
          [277, 125],
        ];
      const code = [Math.floor(c / 9), Math.floor(c / 3) % 3, c % 3],
        wrong = 3 - new Set(code).size;
      const edges = points
        .map(([x, y], i) => {
          const j = (i + 1) % 3;
          return line(
            x,
            y,
            points[j][0],
            points[j][1],
            code[i] === code[j] ? rust : shade,
            5,
          );
        })
        .join("");
      const graph = points
        .map(([x, y], i) =>
          hit(
            i,
            dot(x, y, 23, colors[code[i]]) +
              label(x, y + 6, code[i] + 1, "white"),
          ),
        )
        .join("");
      const change = (i: number) => c + (code[i] === 2 ? -2 : 1) * 3 ** (2 - i);
      return {
        art: picture(edges + graph, 352, 154),
        note: `Atama ${c + 1}/27. Sol, üst ve sağ renk numaraları ${code.map((x) => x + 1).join(", ")}. ${wrong ? "Aynı renkte iki komşu var." : "Üç kenar da geçerli."}`,
        controls: [
          ...["Sol", "Üst", "Sağ"].map((s, i) =>
            move(s, [1, k, first, t, change(i)]),
          ),
          move("Liste", [0, k, first, t, c]),
        ],
        step: threshold(c, 26, [1, k, first, t, c + 1]),
      };
    }
    const n = 8 * 2 ** k,
      target = first ? 1 : n;
    let lo = 1,
      hi = n;
    const trace: number[] = [];
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      trace.push(mid);
      if (mid === target) break;
      if (mid < target) lo = mid + 1;
      else hi = mid - 1;
    }
    const length = Math.max(target, trace.length);
    t = Math.min(t, length);
    const comparisons = trace.slice(0, t),
      a = Math.min(target, t),
      b = comparisons.length;
    const row = (y: number, arr: number[]) =>
      seq(n)
        .map((i) =>
          block(
            5 + (i * 400) / n,
            y,
            400 / n - 2,
            29,
            arr.includes(i + 1) ? (target === i + 1 ? rust : shade) : sand,
          ),
        )
        .join("");
    return {
      art:
        picture(
          row(
            5,
            seq(a).map((x) => x + 1),
          ) + row(42, comparisons),
          410,
          77,
        ) + stats(["Eleman", n], ["Doğrusal", a], ["İkili", b]),
      note: `Hedef ${target}. Üst sıra baştan gidiyor. Alt sırada incelenenler ${comparisons.join(", ") || "yok"}. ${t === length ? "İkisi de buldu." : ""}`,
      controls: [
        move("Boyut " + (k === 2 ? 8 : n * 2), [0, (k + 1) % 3, first, 0, c]),
        move(first ? "Sonu ara" : "Başı ara", [0, k, 1 - first, 0, c]),
        move("Bitir", [0, k, first, length, c]),
        move("Üçgen", [1, k, first, t, c]),
      ],
      step: threshold(t, length, [0, k, first, t + 1, c]),
    };
  },
});

type Link = { v: string; next: Link | null };
function queueTrace() {
  const a: string[] = [];
  let front: Link | null = null,
    tail: Link | null = null,
    size = 0;
  const linked = () => {
    const data: string[] = [];
    for (let p = front; p; p = p.next) data.push(p.v);
    return data;
  };
  return ["", "A", "B", "C", "D", "−", "D", "−", "−", "−", "−"].map(
    (item, i) => {
      let arrStatus = "Hazır",
        listStatus = "Hazır";
      if (item === "−") {
        arrStatus = a.shift() ?? "Boş";
        if (front) {
          listStatus = front.v;
          front = front.next;
          if (!--size) tail = null;
        } else listStatus = "Boş";
      } else if (i) {
        if (a.length === 3) arrStatus = "Dolu";
        else {
          a.push(item);
          arrStatus = "Eklendi";
        }
        if (size === 3) listStatus = "Dolu";
        else {
          const p: Link = { v: item, next: null };
          if (tail) tail.next = p;
          else front = p;
          tail = p;
          size++;
          listStatus = "Eklendi";
        }
      }
      const b = linked();
      return {
        item,
        a: [...a],
        b,
        arrStatus,
        listStatus,
        ok: a.join("") === b.join("") && arrStatus === listStatus,
      };
    },
  );
}
const modules = activity({
  title: "Aynı kuyruk, iki uygulama",
  prompt:
    "Dördüncü eklemeyi dene. Diziyi ve bağlı listeyi aynı işlemlerle sına.",
  initial: [0, 0],
  limits: [10, 2],
  why: "Kuyruk ilk geleni ilk çıkarır. Burada dizi sırayı konumlarla, liste sonraki öğenin adresiyle korur. Arayüz dışarıya ekleme ve çıkarma sözü verir. Kullanıcı kodu bu sözün yazıldığı başlık dosyasına bağlıdır. İç işlemin değişmesiyle başlığın değişmesinin derleme maliyeti farklı olabilir.",
  tryIt:
    "D reddedilince A’yı çıkar. D’yi tekrar ekle. Boş kuyruktan çıkarmayı dene. Sonra ortak başlığı değiştirdiğinde hangi dosyalar yeniden derleniyor?",
  render([t, change]) {
    const trace = queueTrace(),
      { item, a, b, ok, arrStatus } = trace[t];
    const row = (title: string, items: string[]) =>
      cells([title, ...seq(3).map((i) => items[i] ?? "·")]);
    return {
      art: row("Dizi", a) + row("Liste", b),
      note: `${!item ? "Başla" : item === "−" ? "Çıkar" : item + " ekle"} → ${arrStatus}. ${ok ? "İkisi eşleşti." : "Fark var."} ${["Kapasite üç.", "Başlık değişti. Dizi, liste ve kullanıcı yeniden derlenir.", "Dizi kodu değişti. Yalnız dizi yeniden derlenir."][change]}`,
      controls: [
        move("D eklemesini gör", [4, change]),
        move("Boşa kadar çıkar", [10, change]),
        move("Başlığı değiştir", [t, 1], change === 1),
        move("Diziyi değiştir", [t, 2], change === 2),
      ],
      step: threshold(t, trace.length - 1, [t + 1, change]),
    };
  },
});

const bitmap = activity({
  title: "Bir piksel kaç bit?",
  prompt:
    "Sağa ve Aşağı ile ilerle. Simgeye dokunarak veya düğmeyle seçili kareyi değiştir. Sekiz bitlik grubu izle.",
  initial: [
    7,
    7,
    ...seq(16).map((y) =>
      y === 2 || y === 13
        ? 0x3ffc
        : y > 2 && y < 13
          ? y === 7 || y === 8
            ? 0x2ff4
            : 0x2004
          : 0,
    ),
  ],
  limits: [15, 15, ...seq(16).map(() => 65535)],
  why: "Her sırada soldan sağa on altı kare var. Bir karenin kapalı veya açık olması için tek bit yeterli. Sekiz bit bir bayt eder. Her satır iki, bütün simge otuz iki bayt tutar. Dokunma, metin komutu ve klavye aynı seçim olayını üretebilir.",
  tryIt:
    "Sekizinci sütundan dokuzuncuya geç. Bayt adresi neden değişti? Klavyeyle düğmelere odaklanıp boşluk tuşuyla bir kareyi değiştir. Sesli anlatımdaki konum bilgisini denetle.",
  render([x, y, ...rows]) {
    const bit = (rows[y] >> (15 - x)) & 1,
      addr = 2 * y + (x >> 3),
      byte = (rows[y] >> (x < 8 ? 8 : 0)) & 255;
    const draw = rows
      .map((r, j) =>
        seq(16)
          .map(
            (i) =>
              `<rect x="${8 + i * 11}" y="${6 + j * 11}" width="10" height="10" fill="${i === x && j === y ? rust : (r >> (15 - i)) & 1 ? ink : sand}"/>`,
          )
          .join(""),
      )
      .join("");
    const next = [
      x,
      y,
      ...rows.map((r, j) => (j === y ? r ^ (1 << (15 - x)) : r)),
    ];
    const note = `Satır ${y + 1}, sütun ${x + 1}. Kare ${bit ? "açık" : "kapalı"}. Bayt ${addr} içinde ${7 - (x % 8)}. bit. Toplam 32 bayt.`;
    return {
      art: picture(
        hit(2, draw) +
          label(298, 36, "Bayt " + addr) +
          label(298, 74, bits(byte, 8), shade, 25) +
          label(298, 114, "Seçim " + bit) +
          hit(
            0,
            block(200, 131, 91, 44, shade) + label(245, 159, "Sağa", "white"),
          ) +
          hit(
            1,
            block(295, 131, 101, 44, shade) + label(346, 159, "Aşağı", "white"),
          ),
        406,
        189,
      ),
      note,
      speak:
        note +
        " Satırdaki açık kareler " +
        countOnes(rows[y]) +
        ". Seçilen bayt " +
        [...bits(byte, 8)].join(" ") +
        ".",
      controls: [
        move("Sağa", [(x + 1) % 16, y, ...rows]),
        move("Aşağı", [x, (y + 1) % 16, ...rows]),
        move("Kareyi çevir", next),
        move("Merkeze git", [7, 7, ...rows]),
      ],
      step: x === 7 ? [8, y, ...rows] : undefined,
    };
  },
});

const clocks = activity({
  title: "Mesajın izi",
  prompt:
    "A’dan gönder. B’nin duvar saatini geri al, ardından mesajı teslim et.",
  initial: [3, 1, 0, 0, 0],
  limits: [99, 99, 99, 1, 1],
  why: "Her yerel olay mantıksal sayacı bir artırır. Gönderici yeni değerini mesaja yazar. Alıcı önce kendi sayacı ile gelen değerin büyüğünü seçer, sonra bir ekler. Böylece mesajın alınması, gönderilmesinden sonraya düşer. Küçük bir sayaç değeri tek başına iki olay arasında mesaj geçtiğini kanıtlamaz.",
  tryIt:
    "Göndermeden önce B’yi birkaç kez ilerlet. Paket yoldayken A’yı da ilerlet. Alıcı hesap yaparken A’nın hangi değerini biliyor?",
  render([a, b, s, back, done]) {
    const send = [a + 1, b, a + 1, back, 0],
      receive = [a, Math.max(s, b) + 1, s, back, 1];
    const pending = s > 0 && !done;
    const controls = [];
    if (a < 98) controls.push(move("A +1", [a + 1, b, s, back, done]));
    if (b < 98) controls.push(move("B +1", [a, b + 1, s, back, done]));
    if (pending && b < 99 && s < 99) controls.push(move("B alsın", receive));
    else if (!pending && a < 98 && b < 99)
      controls.push(move("A göndersin", send));
    controls.push(
      move(back ? "B saatini düzelt" : "B saatini geri al", [
        a,
        b,
        s,
        1 - back,
        done,
      ]),
      move("Yeni mesaj dizisi", [3, 1, 0, 0, 0]),
    );
    const arrow = s
      ? line(106, 43, 305, 89, shade) +
        dot(done ? 305 : 206, done ? 89 : 66, 7) +
        label(215, 43, "İleti " + s)
      : "";
    return {
      art: picture(
        block(5, 9, 99, 110, sand) +
          block(310, 9, 99, 110, sand) +
          arrow +
          label(54, 41, "A · " + a) +
          label(359, 41, "B · " + b) +
          label(54, 99, "10.00") +
          label(359, 99, back ? "09.55" : "10.01"),
        415,
        126,
      ),
      note: pending
        ? `Alım sayacı max(${b}, ${s}) + 1 olur. Duvar saati bu hesaba girmez.`
        : done
          ? `Gönderim ${s}. B artık ${b}. Mesajın sırası korundu.`
          : "Üstte mantıksal sayaçlar, altta örnek duvar saatleri var.",
      controls,
      step: pending
        ? receive[1] <= 99
          ? receive
          : undefined
        : !done && a < 98 && b < 99
          ? send
          : undefined,
    };
  },
});

const packets = activity({
  title: "Geciken onay",
  prompt:
    "İkinci paketi önce ilet. İlk paket ulaştıktan sonra onayı beklemeden aynı paketi yeniden gönder.",
  initial: [0, 0, 0, 0],
  limits: [9, 9, 3, 6],
  why: "Paketin ulaşmasıyla göndericinin bunu öğrenmesi farklı olaylardır. Alıcı sıradaki eksik parçayı bekletirken daha önce işlediği işlem kimliğini de saklar. Buradaki tekilleştirme uygulama düzeyindedir. Bir bayt akışının güvenilir taşınması, uygulama isteğinin tam bir kez işleneceğini tek başına garanti etmez.",
  tryIt:
    "İki teslimatın onayını da ver. Aynı isteği yinele. Sonra dosya yolunu seç ve bir okuma için geçen istek ve yanıt mesajlarını say.",
  render([a, b, ack, path]) {
    const steps = [
      "Uygulama → VFS",
      "VFS → Dosya sistemi",
      "Dosya sistemi → Sürücü",
      "Sürücü → Dosya sistemi",
      "Dosya sistemi → VFS",
      "VFS → Uygulama",
    ];
    if (path)
      return {
        art:
          cells(["İstek", 1, 2, 3], path <= 3 ? path : -1) +
          cells(["Yanıt", 4, 5, 6], path >= 4 ? path - 3 : -1),
        note: `${path}. mesaj · ${steps[path - 1]}. MINIX için sadeleştirilmiş okuma yolu. VFS dosya isteklerini yönlendirir.`,
        controls: [
          move(path === 6 ? "Tekrar oku" : "Sonraki mesaj", [
            a,
            b,
            ack,
            path === 6 ? 1 : path + 1,
          ]),
          move("Paketlere dön", [a, b, ack, 0]),
        ],
        step: threshold(path, 6, [a, b, ack, path + 1]),
      };
    const seen = (a ? 1 : 0) | (b ? 2 : 0),
      jobs = a ? (b ? 2 : 1) : 0;
    const receive = (index: number) => [
      Math.min(9, a + Number(index === 1)),
      Math.min(9, b + Number(index === 2)),
      ack,
      0,
    ];
    const confirm = ack | (seen & ~ack & -(seen & ~ack));
    const status = (n: number, i: number) =>
      !n ? "Yolda" : ack & i ? "Onaylı" : "Ulaştı";
    return {
      art: stats(
        ["1 × " + a, status(a, 1)],
        ["2 × " + b, status(b, 2)],
        ["İşlenen", jobs],
      ),
      note: `${!a && b ? "2 bekliyor. Önce 1 gerekli." : jobs === 2 ? "Sıralı çıktı 1, 2." : "Her pakete bir kimlik verdik."} Fazladan gelen kopya ${a + b - countOnes(seen)}. Bekleyen onay ${countOnes(seen & ~ack)}.`,
      controls: [
        move(a ? "1’i yinele" : "1’i ilet", receive(1)),
        move(b ? "2’yi yinele" : "2’yi ilet", receive(2)),
        ...(seen !== ack ? [move("Onay ver", [a, b, confirm, 0])] : []),
        move("Dosya yolu", [a, b, ack, 1]),
      ],
      step: !b
        ? receive(2)
        : !a
          ? receive(1)
          : a === 1
            ? receive(1)
            : ack !== seen
              ? [a, b, confirm, 0]
              : undefined,
    };
  },
});

const web = activity({
  title: "Adresin hangi kısmı gider?",
  prompt:
    "Sayfa işaretini değiştir. Sonra kitap numarasını değiştir ve yeni isteği karşılaştır.",
  initial: [2, 3, 1, 0],
  limits: [3, 4, 99, 2],
  why: "Tarayıcı adresi bileşenlerine ayırır. Soru işaretinden sonraki sorgu kaynak seçimini etkileyebilir. Diyezden sonraki parça tarayıcının alınan içerikte bir konuma gitmesini sağlar. Bu örnekte sunucuya giden varsayımsal GET isteğinin hedefi yol ve sorgudan oluşur. Dışarıya bağlantı kurulmaz.",
  tryIt:
    "Kitap numarasını sabit tutup sayfa işaretini iki kez değiştir. Sonra aynı adresi yeniden yükle. Sunucu günlüğünde hangi iki eylem farklı iz bıraktı?",
  render([q, h, n, last]) {
    const no = q === 3 ? 3 : 2,
      page = h === 4 ? 4 : 3;
    const url = new URL(`https://yerel.test/kitap?no=${no}#sayfa${page}`),
      request = "GET " + url.pathname + url.search;
    const reload = Math.min(n + 1, 99);
    return {
      art: picture(
        label(44, 24, "Adres") +
          block(4, 34, 412, 40, sand) +
          label(
            210,
            60,
            url.host + url.pathname + url.search + url.hash,
            ink,
            19,
          ) +
          label(58, 110, "Son istek") +
          block(4, 120, 412, 40, shade) +
          label(210, 147, request, "white", 21),
      ),
      note: `Günlükte ${n} istek. ${last === 1 ? "Yalnız konum değişti. Yeni istek yok." : last === 2 ? "Bu örnekte her yükleme bir istek üretir." : "#sayfa3 tarayıcıda kaldı."}`,
      speak:
        url.pathname +
        url.search +
        url.hash +
        ". " +
        request +
        ". İstek sayısı " +
        n +
        ".",
      controls: [
        move("Sayfa " + (7 - page), [no, 7 - page, n, 1]),
        ...(n < 99
          ? [
              move("Kitap " + (5 - no), [5 - no, page, reload, 2]),
              move("Yeniden yükle", [no, page, reload, 2]),
            ]
          : [move("Baştan izle", [2, 3, 1, 0])]),
      ],
      step:
        last === 0
          ? [no, 4, n, 1]
          : last === 1 && n < 99
            ? [5 - no, page, reload, 2]
            : undefined,
    };
  },
});

const reduce = activity({
  title: "İki parçadan tek sayım",
  prompt:
    "AB ile AA parçalarını ayrı say, sonra ilk parçayı yeniden işle. Kimlik denetimini kapatıp karşılaştır.",
  initial: [0, 0, 1],
  limits: [9, 9, 1],
  why: "Her işçi elindeki kaydı harfine göre gruplar ve küçük bir sayı tablosu yollar. Birleştirici aynı harfin sayılarını toplar. İş başarısız göründüğünde bir işçi aynı sonucu ikinci kez yollayabilir. Her parça için tek sonuç saklamak bu kopyanın toplama yeniden girmesini engeller.",
  tryIt:
    "İlk parçayı üç, ikinciyi bir kez gönder. Kimliği kapat ve hangi harfin ne kadar fazla sayıldığını bul. Kimlikleri tekrar açtığında toplam korunuyor mu?",
  render([a, b, unique]) {
    const parts = ["AB", "AA"].map((s) =>
      ["A", "B"].map((letter) => [...s].filter((x) => x === letter).length),
    );
    const total = ["A", "B"].map((_, index) =>
      [a, b].reduce(
        (sum, n, i) => sum + parts[i][index] * (unique ? Number(n > 0) : n),
        0,
      ),
    );
    const row = (i: number, n: number) =>
      cells([
        i ? "AA" : "AB",
        "×" + n,
        ...parts[i].map((x, k) => letters[k] + " " + x),
      ]);
    return {
      art:
        row(0, a) +
        row(1, b) +
        stats(["A", total[0]], ["B", total[1]], ["Kayıt", total[0] + total[1]]),
      note: `Her satır tek çalışmanın çıktısıdır. ${unique ? "Her parça kimliği bir kez sayılır." : "Her gönderim yeniden eklenir."} ${a && b && total[0] === 3 ? "A = 3 ve B = 1." : ""}`,
      controls: [
        move("AB gönder", [Math.min(9, a + 1), b, unique]),
        move("AA gönder", [a, Math.min(9, b + 1), unique]),
        move(unique ? "Kimliği kapat" : "Kimliği aç", [a, b, 1 - unique]),
        move("Gönderimleri sil", [0, 0, unique]),
      ],
      step: !a
        ? [1, b, unique]
        : !b
          ? [a, 1, unique]
          : a < 2
            ? [2, b, unique]
            : undefined,
    };
  },
});

const buffer = activity({
  title: "Bir saniyelik tampon",
  prompt:
    "Algılayıcıya bir saniye ver. Sonra kendi süreç sayacını oku. Kapasiteyi ve örnek aralığını değiştir.",
  initial: [0, 0, 0, 0],
  limits: [10, 1, 1, 2],
  why: "Kesme geldiğinde sürücü örneği geçici depoya yazar. Bu deneyde tüketici bir saniye boyunca uyuyor. Tampon dolunca yeni örneği atıyoruz. Süreç çağrı yaptığında çekirdek o sürece ait kabul edilmiş kayıtları sayıyor. Ayrıcalıklı depoya doğrudan erişmeden yalnızca gerekli sayı geri dönüyor.",
  tryIt:
    "On milisaniyelik örneklerde kaybı sıfıra indir. Aralığı yarıya düşür. Aralık değiştiğinde önceki kapasite neden yetmedi? Her kayıt dört bayt olsa kaç bayt gerekirdi?",
  render([t, more, fast, phase]) {
    const dt = fast ? 5 : 10,
      cap = more ? 128 : 64,
      incoming = (t * 100) / dt,
      kept = Math.min(cap, incoming);
    const used = (400 * kept) / cap;
    return {
      art:
        picture(
          block(10, 10, 400, 33, sand) +
            block(10, 10, used, 33, shade) +
            label(210, 68, kept + " / " + cap + " kayıt"),
          420,
          78,
        ) +
        stats(
          ["Zaman", t * 100 + " ms"],
          ["Aralık", dt + " ms"],
          ["Kayıp", incoming - kept],
        ),
      note: [
        `Kaynak saniyede ${1000 / dt} örnek üretiyor. Şimdiye kadar ${incoming} geldi.`,
        "Çekirdek çalışıyor. Yalnız çağıran sürecin sayacına bakıyor.",
        `Kullanıcıya dönüldü. Sürecin sayacı ${kept}. Tampon ${cap * 4} bayt.`,
      ][phase],
      controls: [
        move("1 saniyeye git", [10, more, fast, 0]),
        move(phase === 1 ? "Sürece dön" : "Sayacı oku", [
          t,
          more,
          fast,
          phase === 1 ? 2 : 1,
        ]),
        move((more ? 64 : 128) + " kayıt", [0, 1 - more, fast, 0]),
        move((fast ? 10 : 5) + " ms", [0, more, 1 - fast, 0]),
      ],
      step:
        phase === 1
          ? [t, more, fast, 2]
          : t < 10
            ? [t + 1, more, fast, 0]
            : phase === 0
              ? [t, more, fast, 1]
              : undefined,
    };
  },
});

const traffic = activity({
  title: "Üçüncü işçi ne zaman gerekli?",
  prompt:
    "Bir işçiyle üç saniye ilerle. Sonra iki ve üç işçinin kuyruktaki etkisini karşılaştır.",
  initial: [1, 0, 0, 0],
  limits: [3, 60, 240, 180],
  why: "Her saniye sekiz yeni iş gelir. Her işçi o saniyede en çok dört iş tamamlar. İki işçinin kapasitesi geliş hızına eşittir. Eski işleri bitirmek için bir süre daha fazla kapasite gerekir. Her açık işçiye saniye başına bir birim ücret yazıyoruz, boş beklediğinde de.",
  tryIt:
    "Üçüncü işçiyi yalnız birikmiş işler bitene kadar kullan. Tekrar ikiye dön. Aynı sürede sürekli üç işçi kullanmanın maliyetiyle karşılaştır.",
  render([w, t, q, fee]) {
    w = w || 1;
    const delta = 8 - 4 * w,
      after = Math.max(0, q + delta);
    const tick = [w, t + 1, after, fee + w];
    const run = t < 60 && after <= 240 && fee + w <= 180;
    return {
      art:
        stats(["Süre", t + " sn"], ["Kuyruk", q], ["Maliyet", fee]) +
        picture(
          seq(w)
            .map(
              (i) =>
                block(20 + 130 * i, 7, 112, 36, shade) +
                label(76 + 130 * i, 31, "4 iş/sn", "white"),
            )
            .join("") +
            block(20, 64, 372, 18, sand) +
            block(20, 64, 372 * Math.min(1, q / 32), 18, rust),
          410,
          90,
        ),
      note: `Saniyede 8 iş geliyor. Kapasite ${4 * w}. ${run ? "Sonraki kuyruk " + after + "." : "Bir dakikalık deney bitti."} Çubuk ilk 32 işi gösterir.`,
      controls: [
        ...[1, 2, 3].map((n) => move(n + " işçi", [n, t, q, fee], n === w)),
        run ? move("1 sn çalış", tick) : move("Yeni ölçüm", [w, 0, 0, 0]),
      ],
      step: run ? tick : undefined,
    };
  },
});

const events = activity({
  title: "Duvar saati tek başına yetmez",
  prompt:
    "Aynı üç kaydı iki sırada ilet. Sonra iki ayrı anı Berlin ve İstanbul saatleriyle karşılaştır.",
  initial: [0, 0, 0],
  limits: [3, 1, 1],
  why: "Aynı iş yeniden denenince aynı kimlik gelir. İki kopya kayıtları farklı sırada alsa da sonunda aynı kimlik kümesine ulaşır. Yerel saat benzersiz bir kimlik değildir. Bir bölge yaz saatinden çıktığında iki ayrı olay aynı yerel saatte görünebilir. Burada olay anını UTC olarak tutuyoruz.",
  tryIt:
    "İkinci iletimden sonra iki kopyanın tekil sayısını karşılaştır. Son iletimde fark kalıyor mu? Berlin saatinin tekrarladığı aralıkta İstanbul saatini kontrol et.",
  render([n, repeat, swap]) {
    const data = swap ? ["BAA", "AAB"] : ["AAB", "BAA"];
    const totals = data.map((s) => (repeat ? n : new Set(s.slice(0, n)).size));
    const clock = (hour: number, timeZone: string) =>
      new Intl.DateTimeFormat("tr-TR", {
        timeZone,
        hourCycle: "h23",
        hour: "2-digit",
        minute: "2-digit",
      }).format(Date.UTC(2024, 9, 27, hour, 30));
    const row = (s: string, i: number) =>
      cells(
        [
          "K" + (i + 1),
          ...seq(3).map((j) => (n > j ? s[j] : "·")),
          "Σ " + totals[i],
        ],
        n || -1,
      );
    const zones = ["UTC", "Europe/Berlin", "Europe/Istanbul"];
    const pair = (i: number) =>
      [clock(0, zones[i]), clock(1, zones[i])].join(" / ");
    return {
      art:
        row(data[0], 0) +
        row(data[1], 1) +
        stats(["UTC", pair(0)], ["Berlin", pair(1)], ["İstanbul", pair(2)]),
      note: `27 Ekim 2024. ${repeat ? "Her iletiyi sayıyoruz." : "Aynı kimliği bir kez sayıyoruz."} ${totals[0] === totals[1] ? "İki sayı eşit." : "Şimdilik farklı sayılar var."} Saat çiftleri aynı iki anı gösterir.`,
      controls: [
        move(n === 3 ? "Yeni akış" : "İlet", [(n + 1) % 4, repeat, swap]),
        move(repeat ? "Tekil say" : "Tekrarları say", [n, 1 - repeat, swap]),
        move("Sırayı değiştir", [n, repeat, 1 - swap]),
      ],
      step: threshold(n, 3, [n + 1, repeat, swap]),
    };
  },
});

const cache = activity({
  title: "Komşu baytlar",
  prompt:
    "Aynı matrisi önce satır, sonra sütun yönünde topla. Önbelleğe kaç blok taşındığını say.",
  initial: [0, 0, 0],
  limits: [16, 1, 1],
  why: "Dört baytlık bir blokta tek satırın dört elemanı bulunur. Bellek başlangıçta boş bir önbelleğe ilk erişimde tüm bloğu getirir. Sonraki erişimin adresi bu bloktaysa veri zaten hazırdır. Yalnız bir blok tutabildiğimizde başka satıra geçiş önceki satırı dışarı çıkarır.",
  tryIt:
    "Sütun boyunca ilerlerken adres farkını bul. Sonra dört blok sakla. İki tarama yönünün sonuç toplamları ve kaçırma sayıları nasıl değişiyor?",
  render([t, column, large]) {
    const addresses = seq(t).map((i) =>
      column ? (i % 4) * 4 + Math.floor(i / 4) : i,
    );
    const resident: number[] = [],
      misses = new Set<number>();
    const capacity = large ? 4 : 1;
    for (const addr of addresses) {
      const id = addr >> 2,
        pos = resident.indexOf(id);
      if (pos === -1) {
        misses.add(addr);
        if (resident.length === capacity) resident.shift();
      } else resident.splice(pos, 1);
      resident.push(id);
    }
    const current = addresses.at(-1),
      sum = addresses.reduce((s, v) => s + v, 0);
    const grid = seq(16)
      .map((i) => {
        const x = 5 + (i % 4) * 52,
          y = 4 + (i >> 2) * 41,
          seen = addresses.includes(i);
        return (
          block(x, y, 48, 37, seen ? (misses.has(i) ? rust : shade) : sand) +
          label(x + 24, y + 25, i, seen ? "white" : ink) +
          (i === current ? dot(x + 40, y + 7, 4, "white") : "")
        );
      })
      .join("");
    return {
      art: picture(
        grid +
          label(314, 29, column ? "Sütun taraması" : "Satır taraması") +
          label(314, 68, "Adres " + (current ?? "·")) +
          label(314, 107, "Kaçırma " + misses.size, rust) +
          label(314, 146, "Toplam " + sum),
        420,
        169,
      ),
      note: `${t}/16 erişim. ${misses.size} kaçırma, ${t - misses.size} isabet. ${misses.size * 4} bayt taşındı. Hücre değeri adresine eşit. Nokta son erişimi gösterir.`,
      controls: [
        move("Satır", [0, 0, large], !column),
        move("Sütun", [0, 1, large], !!column),
        move(large ? "1 blok" : "4 blok", [0, column, 1 - large]),
        move("Toplamı bul", [16, column, large]),
      ],
      step: threshold(t, 16, [t + 1, column, large]),
    };
  },
});

const models = activity({
  title: "Ezber mi, tahmin mi?",
  prompt:
    "Üç yöntemle ayrı tutulan örneklerde hatayı ölç. Ağırlıklara geçip bir sorguyu değiştir.",
  initial: [0, 0, 0, 1],
  limits: [3, 1, 1, 2],
  why: "Üç eğitim örneğinden biri değiştirilince en küçük karelerle öğrendiğimiz doğru da değişir. Sabit tahmin eğitim ortalamasıdır. Elle yazılan kural her zaman girdiyi ikiyle çarpar. Doğrulama hatası görmediğimiz örneklerdeki mutlak farkların ortalamasıdır. Aynı doğrulama örnekleriyle sürekli seçim yapmak da sonucun iyimser görünmesine yol açabilir.",
  tryIt:
    "Son eğitim etiketini değiştir. Modellerin hatası nasıl etkileniyor? Ağırlık deneyinde eşit benzerlik iki değerin tam ortasını verir mi? Yeni bir sınama kümesini neden ayırmalısın?",
  render([mode, noisy, hold, k]) {
    if (mode === 3) {
      const q = [k, 2 - k],
        keys = [
          [1, 0],
          [0, 1],
        ],
        values = [2, 8];
      const scores = keys.map((row) =>
          row.reduce((s, v, i) => s + v * q[i], 0),
        ),
        weights = scores.map(
          (x) => Math.exp(x) / scores.reduce((s, v) => s + Math.exp(v), 0),
        );
      const out = values.reduce((s, v, i) => s + v * weights[i], 0);
      return {
        art:
          stats(["Sorgu", q.join(" · ")], ["Çıktı", fmt(out)]) +
          picture(
            weights
              .map(
                (w, i) =>
                  label(31, 25 + 48 * i, values[i]) +
                  block(57, 4 + 48 * i, 250, 30, sand) +
                  block(57, 4 + 48 * i, 250 * w, 30, shade) +
                  label(366, 26 + 48 * i, "%" + fmt(100 * w, 1)),
              )
              .join(""),
            412,
            90,
          ),
        note: `İç çarpımlar ${scores.join(" ve ")}. Her puanın üstelini toplamlarına böldük. 2 ve 8 bu oranlarda karıştı.`,
        controls: [
          ...["8’e yaklaş", "Eşit", "2’ye yaklaş"].map((s, i) =>
            move(s, [3, noisy, hold, i], i === k),
          ),
          move("Modeli ölç", [2, noisy, hold, k]),
        ],
      };
    }
    const train = [
        [1, 3],
        [2, 5],
        [3, noisy ? 11 : 7],
      ],
      validation = [
        [4, 9],
        [5, 11],
      ];
    const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;
    const mx = mean(train.map((p) => p[0])),
      my = mean(train.map((p) => p[1]));
    const slope =
      train.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) /
      train.reduce((s, [x]) => s + (x - mx) ** 2, 0);
    const pred = (x: number) =>
      mode === 0 ? 2 * x : mode === 1 ? my : my + slope * (x - mx);
    const mae = mean(validation.map(([x, y]) => Math.abs(y - pred(x))));
    const [x, y] = validation[hold];
    return {
      art:
        cells(train.map(([x, y]) => x + " → " + y)) +
        stats(["Gerçek", y], ["Tahmin", fmt(pred(x))], ["Ort. hata", fmt(mae)]),
      note: `${["Kural", "Sabit", "Doğru"][mode]} seçili. Doğrulama girdileri 4 ve 5. Seçilen x = ${x}. ${mode === 0 ? "Kural 2 × x." : mode === 1 ? "Sabit değer eğitim ortalaması." : "Öğrenilen eğim " + fmt(slope) + ". Eğitimde üç nokta kullandık."}`,
      controls: [
        move(["Sabit tahmin", "Doğrusal model", "Kuralı uygula"][mode], [
          (mode + 1) % 3,
          noisy,
          hold,
          k,
        ]),
        move("x = " + (5 - hold), [mode, noisy, 1 - hold, k]),
        move("Etiket " + (noisy ? 7 : 11), [mode, 1 - noisy, hold, k]),
        move("Ağırlıklar", [3, noisy, hold, k]),
      ],
      step: mode < 2 ? [mode + 1, noisy, hold, k] : undefined,
    };
  },
});

const device = activity({
  title: "Resmi tersine çevir",
  prompt:
    "Her gri tonu 255’ten çıkar. İki bellek modelinde aynı sonucu üretmenin süresini karşılaştır.",
  initial: [0, 0, 0],
  limits: [3, 1, 1],
  why: "Bu sanal aygıtta her piksel bir bayt. Bir mikrosaniyede 32 piksel işlenir ya da 16 bayt taşınır. Ayrı bellek kullanan modelde görüntü önce grafik işlemcisine, sonuç ana belleğe kopyalanır. Paylaşımlı bellekte aynı bölgeye erişilir ama işlemciler birbirini bekleyebilir. İki modelin hesap süresi aynıdır. Bu karşılaştırmada işlem ve aktarım sürelerinin üst üste binmediğini varsayıyoruz.",
  tryIt:
    "Görseli büyüt ve beklemeyi uzat. Ortak erişimin her koşulda daha hızlı olup olmadığını incele. Gerçek bir aygıtta hangi ölçümleri tekrar yapardın?",
  render([t, large, busy]) {
    const side = large ? 16 : 8,
      n = side * side;
    const input = Uint8Array.from(seq(n), (i) =>
      Math.round((255 * i) / (n - 1)),
    );
    const separate = input.slice(),
      shared = input.slice();
    if (t >= 2)
      for (let i = 0; i < n; i++) {
        separate[i] = 255 - separate[i];
        shared[i] = 255 - shared[i];
      }
    const dest = t === 3 ? separate.slice() : input;
    const draw = (data: Uint8Array, x: number) =>
      [...data]
        .map((v, i) => {
          const w = 100 / side;
          return `<rect x="${x + (i % side) * w}" y="${3 + Math.floor(i / side) * w}" width="${w}" height="${w}" fill="rgb(${v},${v},${v})" />`;
        })
        .join("");
    const copied = n * (Number(t > 0) + Number(t === 3)),
      wait = t > 0 ? (busy ? 16 : 2) : 0,
      compute = t >= 2 ? n / 32 : 0;
    const a = compute + copied / 16,
      b = compute + wait;
    return {
      art: picture(
        draw(input, 12) +
          draw(dest, 155) +
          draw(shared, 298) +
          label(62, 129, "Girdi") +
          label(205, 129, "Ayrı · " + a) +
          label(348, 129, "Ortak · " + b),
        410,
        137,
      ),
      note: `Sanal µs. Ayrı bellek ${copied} bayt kopyaladı. Ortak erişim ${wait} µs bekledi. ${["Başlangıç.", "Girdi hazır.", "Dönüşüm bitti.", dest.every((v, i) => v === shared[i]) ? "Sonuçlar eşit." : "Sonuç farklı."][t]}`,
      controls: [
        move(large ? "8 × 8" : "16 × 16", [0, 1 - large, busy]),
        move(busy ? "Az bekle" : "Çok bekle", [0, large, 1 - busy]),
        move(t === 3 ? "Başa dön" : "Bitir", [t === 3 ? 0 : 3, large, busy]),
      ],
      step: threshold(t, 3, [t + 1, large, busy]),
    };
  },
});

// The committed ledger is authoritative. Reconstruct the total from the start
// balance and committed quantities after every transition, including a crash.
// A proposal does not change that ledger until its single commit transition.
const deliveries = [
  [7, 2],
  [7, 3],
  [8, 3],
  [9, 1],
];
const inventory = activity({
  title: "Tek teslimat, tek kayıt",
  prompt:
    "7 numaralı teslimatı onayla, tekrar yolla. Aynı numarayla miktarı değiştir. Sonra kesintiyi dene.",
  initial: [0, 0, 0, 0, 0, 0],
  limits: [1, 3, 3, 1, 4, 5],
  why: "Depoya gelen her teslimatın bir kimliği ve miktarı var. Önce ikisini birlikte öneriyoruz. Onay tek adımda kalıcı kayıt modeline işler. Bir kesinti gerçekleşirse yarım öneri atılır, stok yalnız onaylanmış kayıtlardan yeniden hesaplanır. Aynı kimlikle başka miktar gelirse işlemi reddedip uyuşmazlığı gösteririz.",
  tryIt:
    "Boş stokta 7 için iki, 8 için üç birim onayla. Kesintiden sonra beş birim kalmalı. Deneyi 255 ile başlat ve 9’u onayla. Sekiz bitlik sayaç neden sıfıra döndü?",
  render([start, a, b, c, pending, status]) {
    const ledger = [a, b, c],
      base = start ? 255 : 0,
      stock = base + a + b + c;
    const proposal = deliveries[pending - 1];
    const current = [start, ...ledger];
    const offer = (i: number) => {
      const [id, quantity] = deliveries[i],
        saved = ledger[id - 7];
      return saved
        ? [...current, 0, saved === quantity ? 2 : 3]
        : [...current, i + 1, 0];
    };
    let commit: number[] | undefined;
    if (proposal) {
      const [id, n] = proposal,
        slot = id - 7;
      commit = ledger[slot]
        ? offer(pending - 1)
        : [start, ...ledger.map((v, i) => (i === slot ? n : v)), 0, 1];
    }
    const state = proposal
      ? `Öneri ${proposal[0]} → +${proposal[1]}. Onay bekliyor. Stok henüz değişmedi.`
      : [
          "Teslimat seç. Kimlikler 7, 8 ve 9.",
          "Kayıt onaylandı. Stok güncellendi.",
          "Aynı kayıt bulundu. İkinci kez eklenmedi.",
          "Çakışma. Bu kimliğin miktarı farklı. İşlem reddedildi.",
          "Kesinti sonrası onaylı kayıtlar okundu. Bekleyen öneri atıldı.",
          "Kesinti sonrası onaylı kayıtlar geri yüklendi.",
        ][status];
    return {
      art:
        cells([
          "İlk " + base,
          ...ledger.map((v, i) => i + 7 + " → " + (v || "·")),
        ]) +
        stats(
          ["32 bit stok", stock],
          ["8 bit", stock & 255],
          ["Elde", stock >> 8],
        ),
      note: state,
      controls: [
        ...(commit
          ? [move("Onayla", commit), move("Vazgeç", [...current, 0, 0])]
          : deliveries.map(([id, n], i) => move(id + " · +" + n, offer(i)))),
        move("Kesinti", [...current, 0, pending ? 4 : 5]),
        ...(!pending
          ? [
              move(start ? "Yeni · 0" : "Yeni · 255", [
                1 - start,
                0,
                0,
                0,
                0,
                0,
              ]),
            ]
          : []),
      ],
      step: commit ?? (status === 0 ? offer(start ? 3 : 0) : undefined),
    };
  },
});

export const systemActivities: Record<number, Activity> = {
  40: tape,
  41: relay,
  42: memory,
  43: timing,
  44: allocation,
  45: compression,
  46: calls,
  47: hamming,
  48: puzzle,
  49: cooling,
  50: structures,
  52: typeView,
  53: scheduling,
  54: objects,
  56: cost,
  57: modules,
  58: bitmap,
  59: clocks,
  60: packets,
  61: web,
  63: reduce,
  65: buffer,
  66: traffic,
  67: events,
  68: cache,
  69: models,
  70: device,
  71: inventory,
};
