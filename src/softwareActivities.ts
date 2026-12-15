import { type Activity, type Move, cells, move, picture, stats } from "./play";

// The imported project file can contain numeric state from another version.
// Cap every index and iteration before using it in a drawing or calculation.
function count(n: number, max: number, fallback = 0) {
  return Number.isInteger(n) && n >= 0 && n <= max ? n : fallback;
}
function clean(v: number[], limits: number[], initial: number[]) {
  return limits.map((limit, i) => count(v[i], limit, initial[i]));
}
function scene(limits: number[], a: Activity): Activity {
  return {
    ...a,
    render(v) {
      return a.render(clean(v, limits, a.initial));
    },
  };
}
// A demonstration follows the same controls as direct interaction. Its
// suggestions stop at the end, or when the learner tries a different path.
function guided(lab: Activity, ...buttons: number[]): Activity {
  const suggestions = new Map<string, number>();
  let at = lab.initial;
  for (const button of buttons) {
    const next = lab.render(at).controls[button]?.next;
    if (!next) break;
    suggestions.set(at.join(","), button);
    at = next;
  }
  return {
    ...lab,
    render(value) {
      const frame = lab.render(value);
      const button = suggestions.get(value.join(","));
      return button === undefined
        ? frame
        : { ...frame, step: frame.controls[button]?.next };
    },
  };
}
const tap = (index: number, art: string, enabled = true) =>
  enabled ? `<g data-move="${index}">${art}</g>` : art;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const teal = "#165950",
  ink = "#252a31",
  tan = "#dfcfb2";
const text = (
  x: number,
  y: number,
  value: number | string,
  color = ink,
  size = 19,
) =>
  `<text x="${x}" y="${y}" dy=".34em" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="600">${value}</text>`;
const line = (x: number, y: number, X: number, Y: number, on = true) =>
  `<path d="M${x} ${y} L${X} ${Y}" stroke="${on ? teal : "#978974"}" stroke-width="${on ? 4 : 2}" fill="none"/>`;
const circle = (
  x: number,
  y: number,
  r: number,
  value: string | number,
  on: boolean,
) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? teal : tan}" stroke="${on ? teal : "#8e8068"}" stroke-width="2"/>` +
  text(x, y, value, on ? "white" : ink);
const chip = (
  x: number,
  y: number,
  width: number,
  value: string | number,
  on = false,
) =>
  `<rect x="${x - width / 2}" y="${y - 18}" width="${width}" height="36" rx="8" fill="${on ? teal : tan}"/>` +
  text(x, y, value, on ? "white" : ink, 17);
const add = (arr: number[]) => arr.reduce((a, b) => a + b, 0);
const letter = (n: number) => String.fromCharCode(65 + (n % 26));
const bits = (n: number) => n.toString(2).padStart(8, "0");

const encoding = scene([255, 7, 1], {
  title: "Aynı bitler, farklı anlamlar",
  prompt:
    "M harfinin bitlerini değiştir. Ardından Ş harfinin kapladığı alanı karşılaştır.",
  initial: [77, 0, 0],
  render([byte, bit, turkish]) {
    const utf8 = Array.from(new TextEncoder().encode("Ş"));
    if (turkish) {
      return {
        art:
          cells(utf8.map(bits)) +
          stats(
            ["Kod noktası", "U+015E"],
            ["UTF-8", utf8.map((x) => x.toString(16).toUpperCase()).join(" ")],
            ["Bayt", utf8.length],
          ),
        note: "Ş tek bir harf. Standart ASCII’de karşılığı yok. UTF-8 ile iki bayta yazılıyor.",
        controls: [
          move("M’yi yükle", [77, 0, 0]),
          move("Baytıma dön", [byte, bit, 0]),
        ],
      };
    }
    const code = bits(byte);
    const name =
      byte > 127
        ? "ASCII dışında"
        : byte < 32 || byte === 127
          ? "Denetim kodu"
          : byte === 32
            ? "Boşluk"
            : String.fromCharCode(byte);
    const next = [byte ^ (1 << bit), bit, 0];
    const ascii = name
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
    const switches = range(8)
      .map((i) => {
        const x = 35 + i * 50,
          w = 7 - i;
        return (
          tap(1, chip(x, 28, 42, code[i], code[i] === "1"), w === bit) +
          text(x, 63, 2 ** w, ink, 16) +
          (w === bit ? `<path d="M${x - 7} 86l7-9 7 9" fill="#ae4a27"/>` : "")
        );
      })
      .join("");
    return {
      art:
        picture(switches, 420, 90) +
        stats(["İşaretsiz", byte], ["ASCII", ascii]),
      note: `${code} · ${name}, sayı değeri ${byte}. Seçili basamağın ağırlığı ${2 ** bit}. Çevirirsen ${next[0]} olur.`,
      controls: [
        move("Basamağı değiştir", [byte, (bit + 1) % 8, 0]),
        move("Biti çevir", next),
        move("Ş’yi yükle", [byte, bit, 1]),
      ],
    };
  },
  why: "Bit iki olasılıktan birini bildirir. Sekiz bit, sıfır dahil 256 desen taşır. Aynı deseni bir değişkende sayı veya bir baytlık karakter kodu olarak yorumlayabilirsin. Standart ASCII yalnız yedi bit kullanır. UTF-8 ise kod noktasına göre bir ile dört bayt kullanır.",
  tryIt:
    "M için sağdaki biti çevirip L’ye ulaş. Ardından en soldaki biti değiştir. Sayı hâlâ geçerliyken standart ASCII eşlemesinin neden bittiğini açıkla.",
});

const loops = scene([1, 1, 1, 3], {
  title: "Bir döngü ne zaman başlar?",
  prompt:
    "Sepetleri sırayla işle. Eşikte ve boş listede hangi kuralın sonucu değiştirdiğini gör.",
  initial: [1, 0, 1, 0],
  render([full, post, inclusive, pos]) {
    const values = full ? [2, 1, 3] : [];
    const end = Math.max(values.length, post),
      i = Math.min(end, pos);
    const total = add(values.slice(0, i));
    const met = inclusive ? total >= 3 : total > 3;
    const rule = inclusive ? "≥ 3" : "> 3";
    const step = i < end ? [full, post, inclusive, i + 1] : undefined;
    return {
      art:
        cells(values.length ? values : ["Boş liste"], i) +
        stats(["Tur", i], ["Toplam", total], [rule, met ? "Evet" : "Hayır"]),
      note: !full
        ? i
          ? "Önce gövde çalıştı. Okunacak sepet olmadığı için işlem burada durdu."
          : post
            ? "Koşul sonda. İlk turu boş listede bile deneyecek."
            : "Koşul başta. Sepet olmayınca gövde hiç çalışmadı."
        : step
          ? `Sırada ${values[i]} taş var. Topla işlevi ${total} + ${values[i]} hesaplayacak.`
          : "Üç sepet bitti. İşlev her turda eski toplam ile yeni miktarı topladı.",
      step,
      controls: [
        move(full ? "Listeyi boşalt" : "Sepetleri getir", [
          1 - full,
          post,
          inclusive,
          0,
        ]),
        move(post ? "Başta denetle" : "Sonda denetle", [
          full,
          1 - post,
          inclusive,
          0,
        ]),
        move(inclusive ? "> 3 kullan" : "≥ 3 kullan", [
          full,
          post,
          1 - inclusive,
          i,
        ]),
      ],
    };
  },
  why: "Yineleme, aynı işlemi her öğeye sırayla uygulamaktır. Bir işlev iki değeri toplayıp sonucu döndürür. Döngü ise hangi girdinin ne zaman bu işleve gönderileceğini belirler. Koşul başta okunursa hiç öğe olmayan listede hiçbir işlem yapılmaz. Sonda okunursa gövde en az bir kez başlar.",
  tryIt:
    "İkinci sepetten hemen sonra dur. Toplam üçken eşitliği koşuldan çıkar. Sonra listeyi boşaltıp iki denetim yerini karşılaştır.",
});

const feedback = scene([3, 1, 1], {
  title: "Hata bildirimini küçült",
  prompt:
    "Sıfır ürün de geçerli bir ölçüm. Kaybolan satırı en kısa örnekle göster.",
  initial: [3, 0, 0],
  render([extra, hint, fixed]) {
    const records = [0, 2, 5, 8].slice(0, extra + 1);
    const accepted = records.filter((n) => (fixed ? n >= 0 : n > 0));
    return {
      art:
        cells(records, 0) +
        stats(
          ["Beklenen", records.length],
          ["Kaydedilen", accepted.length],
          ["Kayıp", records.length - accepted.length],
        ),
      note: fixed
        ? "Sıfır dahil edildi. Şimdi aynı kuralı daha uzun bir listeyle de kontrol et."
        : hint
          ? "Ekip notu · Koşul yalnız pozitif miktarları kabul ediyor. Boş ölçümle sıfır aynı şey mi?"
          : `Girdi [${records.join(", ")}] iken ${records.length} satır bekledim, ${accepted.length} satır gördüm. Süzen koşulu inceleyebilir miyiz?`,
      controls: [
        extra
          ? move("Bir satır azalt", [extra - 1, hint, fixed])
          : move("Tam liste", [3, hint, fixed]),
        move(hint ? "Gözleme dön" : "Öneriyi oku", [extra, 1 - hint, fixed]),
        move(fixed ? "Eski kural" : "Sıfırı kabul et", [
          extra,
          hint,
          1 - fixed,
        ]),
      ],
    };
  },
  why: "Kısa bir örnek, başkasının sorunu kendi ortamında da görmesini kolaylaştırır. Bir öğeyi çıkardığında hata hâlâ oluşuyorsa bu öğe ilk inceleme için gereksiz olabilir. İyi bir bildirim giriş değerini, beklenen davranışı ve gözlemi ayırır. Öneriyi aynı girdiyle denemek konuşmayı somut bir değişikliğe bağlar.",
  tryIt:
    "Listede yalnızca sıfır kalsın. Düzeltmeden önceki ve sonraki gözlemini bir arkadaşına anlat veya iki küçük resimle kendin kaydet. Bir sonraki denemeye ara verip bu örnekle dönebilirsin.",
});

const objects = scene([99, 99, 1], {
  title: "İki ad, kaç sayaç?",
  prompt: "A ve B sayaçlarını artır. Sonra iki adı aynı nesneye bağla.",
  initial: [0, 0, 0],
  render([a, b, shared]) {
    const other = shared ? a : b;
    const art = picture(
      line(92, 43, 274, 43) +
        line(92, 116, 274, shared ? 43 : 116) +
        tap(0, chip(62, 43, 56, "A")) +
        tap(1, chip(62, 116, 56, "B")) +
        chip(333, 43, 138, `Sayaç 1 · ${a}`, true) +
        chip(333, 116, 138, `Sayaç 2 · ${b}`, !shared) +
        (!shared ? "" : text(180, 135, "Ayrı duruyor", ink, 15)),
      420,
      155,
    );
    const inc = (n: number) => (n + 1) % 100;
    return {
      art,
      note:
        `A = ${a}, B = ${other}. ` +
        (shared
          ? "İki ad da ilk sayacı gösteriyor. İkinci sayaç saklı kaldı."
          : "A ve B ayrı nesneler. Birini artırınca öteki değişmiyor.") +
        " 99’dan sonra sayaç sıfırlanır.",
      controls: [
        move("A’yı artır", [inc(a), b, shared]),
        move("B’yi artır", shared ? [inc(a), b, shared] : [a, inc(b), shared]),
        move(shared ? "B’yi ayır" : "B’yi A’ya bağla", [a, b, 1 - shared]),
      ],
    };
  },
  why: "Sınıf, sayacın hangi bilgiyi tuttuğunu ve hangi işlemleri yaptığını tarif eder. Aynı sınıftan iki nesne oluşturulabilir. Başlangıç değerleri eşit olsa bile her birinin kimliği ayrıdır. Burada bir adın taşıdığı şey bir nesneye nasıl ulaşılacağıdır. Bu bağlantıyı kopyalamak yeni bir sayaç üretmez.",
  tryIt:
    "A’yı iki, B’yi bir kez artır. B’yi A’ya bağlayınca B üzerinden bir daha artır. Bağlantıyı ayırdığında ikinci sayaçta kalan eski değeri bul.",
});

const container = scene([3, 1, 2], {
  title: "Bir kabın dışı ve içi",
  prompt:
    "Üç taşlık kabı doldur. İç düzeni değiştir ve bir taş daha koymayı dene.",
  initial: [2, 0, 0],
  render([size, list, last]) {
    const boxes = range(3).map((i) =>
      chip(70 + 140 * i, 38, 102, i < size ? `Taş ${i + 1}` : "Boş", i < size),
    );
    const nodes = range(size).map(
      (i) =>
        circle(70 + 140 * i, 38, 25, i + 1, true) +
        (i === size - 1
          ? ""
          : line(95 + 140 * i, 38, 178 + 140 * i, 38) +
            text(178 + 140 * i, 37, "›", teal, 30)),
    );
    return {
      art: picture(
        (list
          ? nodes.join("") || text(210, 38, "İlk düğüm yok")
          : boxes.join("")) + text(210, 98, list ? "Bağlı liste" : "Dizi"),
        420,
        121,
      ),
      note:
        last === 1
          ? "Kapasite üç. Yeni taş kabul edilmedi, önceki üç taş korunuyor."
          : last === 2
            ? "Kap zaten boş. Çıkarılacak bir taş yok."
            : `Kapta ${size} taş var. ${3 - size} taş daha sığar.`,
      controls: [
        move("Ekle", [Math.min(3, size + 1), list, Number(size === 3)]),
        move("Çıkar", [Math.max(0, size - 1), list, size === 0 ? 2 : 0]),
        move(list ? "Diziye geçir" : "Listeye geçir", [size, 1 - list, 0]),
      ],
    };
  },
  why: "Kabı kullanan kişi yalnızca ekle ve çıkar işlemlerini bilmek zorunda. Bu sade görünüm soyutlamadır. Taş sayısını içeride tutup her değişimde sıfır ile üç arasında kalmasını sağlamak ise kapsüllemenin bir örneğidir. Bu model eş değerdeki taşlar için yalnız sayıyı saklıyor, iç yerleşimin iki olası gösterimini çiziyor.",
  tryIt:
    "Önce dizide, sonra listede dört ekleme isteği gönder. Gösterim değiştiği halde aynı komutun aynı davranışı üretmesi için korunan kuralı söyle.",
});

const pathChoice = scene([2, 1], {
  title: "En az bağlantı mı, en az mesafe mi?",
  prompt:
    "A’dan C’ye giden iki yolu karşılaştır. Doğrudan yolun uzunluğunu değiştir.",
  initial: [2, 0],
  render([k, weighted]) {
    const direct = [4, 5, 9][k];
    // Search the directed graph. C precedes B to make the tie-break explicit.
    const edges = [
      [
        [2, direct],
        [1, 2],
      ],
      [[2, 3]],
      [],
    ];
    const frontier = [{ at: 0, cost: 0, path: [0] }],
      seen = new Set<number>();
    let chosen = frontier[0];
    while (frontier.length) {
      frontier.sort((a, b) => a.cost - b.cost);
      const node = frontier.shift()!;
      if (seen.has(node.at)) continue;
      seen.add(node.at);
      if (node.at === 2) {
        chosen = node;
        break;
      }
      for (const [to, weight] of edges[node.at])
        frontier.push({
          at: to,
          cost: node.cost + (weighted ? weight : 1),
          path: [...node.path, to],
        });
    }
    const via = chosen.path.includes(1);
    const route = chosen.path.map(letter).join(" → ");
    const art = picture(
      line(47, 110, 373, 110, !via) +
        line(47, 110, 210, 30, via) +
        line(210, 30, 373, 110, via) +
        text(110, 48, 2) +
        text(310, 48, 3) +
        text(210, 133, direct) +
        circle(47, 110, 24, "A", true) +
        circle(210, 30, 24, "B", via) +
        circle(373, 110, 24, "C", true),
      420,
      154,
    );
    return {
      art,
      note:
        `${weighted ? "Mesafe" : "Bağlantı"} seçildi. ${route} · ${chosen.path.length - 1} bağlantı, ${via ? 5 : direct} birim. İnceleme sırası ${[...seen].map(letter).join(", ")}.` +
        (direct === 5 && weighted
          ? " Eşit mesafede ilk bulunan yol kaldı."
          : ""),
      controls: [
        move(weighted ? "Bağlantıyı azalt" : "Mesafeyi azalt", [
          k,
          1 - weighted,
        ]),
        move(`Doğrudan yolu ${[4, 5, 9][(k + 1) % 3]} yap`, [
          (k + 1) % 3,
          weighted,
        ]),
      ],
    };
  },
  why: "Bir çizgeyi noktalar ve aralarındaki bağlantılarla kurarız. Her geçişi bir sayarsan genişlik öncelikli arama en az bağlantıyı bulur. Yolların uzunlukları farklıysa ve negatif uzunluk yoksa Dijkstra yöntemi şu ana kadarki toplam mesafesi en küçük noktadan ilerler. Bu örnekte C, komşular listesinde B’den önce gelir.",
  tryIt:
    "Doğrudan yolu önce dokuz, sonra dört birim yap. Hangi durumda fazladan bir noktadan geçmek mesafeyi azaltıyor? İncelenen nokta sayısıyla gidilen yolu ayır.",
});

const array = scene([7, 5, ...range(8).map(() => 99)], {
  title: "İndisten bellek adresine",
  prompt: "İki baytlık öğeleri gez. Üçüncü öğeyi değiştir ve diziyi büyüt.",
  initial: [0, 0, 7, 13, 21, 0, 0, 0, 0, 0],
  render([cursor, extra, ...tail]) {
    const values = tail.slice(0, 3 + extra),
      n = values.length,
      cap = n <= 4 ? 4 : 8,
      base = cap === 4 ? 100 : 140;
    const i = cursor % n;
    const modified = [i, extra, ...values];
    modified[2 + i] = (values[i] + 1) % 100;
    const controls = [
      move("Sonraki indis", [(i + 1) % n, extra, ...values]),
      move("Değeri artır", modified),
    ];
    if (n < 8)
      controls.push(move("Sona ekle", [n, extra + 1, ...values, 7 * n]));
    else controls.push(move("İlk üçe dön", [0, 0, ...values.slice(0, 3)]));
    const art = picture(
      range(cap)
        .map((j) => {
          const x = 53 + (j % 4) * 104,
            y = 22 + Math.floor(j / 4) * 80;
          return (
            tap(1, chip(x, y, 88, values[j] ?? "–", j === i), j === i) +
            text(x, y + 35, base + 2 * j, ink, 16)
          );
        })
        .join(""),
      420,
      cap === 4 ? 72 : 152,
    );
    return {
      art,
      note:
        `İndis ${i} · değer ${values[i]} · adres ${base} + 2 × ${i} = ${base + 2 * i}. ${n}/${cap} yuva dolu. ` +
        (cap === 8
          ? "Büyürken ilk 4 öğe yeni alana kopyalandı."
          : "Sayıların altındaki adresler ikişer artıyor."),
      controls,
    };
  },
  why: "Burada ilk indisi sıfır kabul ettik. Bütün öğeler aynı boyutta ve ardışık olunca adresi tek çarpmayla ve bir toplamla bulabilirsin. Kullanılan uzunluk ile ayrılmış kapasite farklıdır. Bu model kapasite dolduğunda iki katı büyüklükte başka bir alan ayırıyor. Eski sayılar kopyalanınca başlangıç adresi de değişiyor.",
  tryIt:
    "104 adresindeki öğeyi artır. İki kez ekle ve aynı öğeyi yeni adreste bul. Yeni alana kopyalama hangi eklemede gerekti?",
});

const stack = scene([2, 3, 42, 42, 42, 42], {
  title: "Yığına bakmak ve yığından almak",
  prompt: "11 ve 42’yi sırayla koy. Önce tepeyi oku, sonra öğeyi çıkar.",
  initial: [0, 0, 0, 0, 0, 0],
  render([n, last, out, ...tail]) {
    const a = tail.slice(0, n);
    const top = a.at(-1) ?? 0;
    const controls: Move[] = [];
    if (n < 2)
      for (const value of [11, 42])
        controls.push(move(`${value} koy`, [n + 1, 0, 0, ...a, value]));
    controls.push(
      move("Tepeyi oku", [n, 1, top, ...a]),
      move("Çıkar", [Math.max(0, n - 1), n ? 2 : 3, top, ...a.slice(0, -1)]),
    );
    return {
      art: picture(
        `<path d="M67 19v106h130V19" fill="none" stroke="${ink}" stroke-width="4"/>` +
          a
            .map((v, i) => chip(132, 100 - i * 45, 111, v, i === n - 1))
            .join("") +
          text(302, 48, `Boyut · ${n}`) +
          text(302, 93, `Dönüş · ${out || "–"}`),
        420,
        140,
      ),
      note: [
        n
          ? `Üstte ${top} var. Son konan ilk çıkar.`
          : "İki dönüş adresi için boş bir yığın var.",
        n
          ? `Okuma ${out} verdi. Boyut hâlâ ${n}.`
          : "Yığın boş. Tepede okunacak adres yok.",
        `${out} çıktı. Boyut ${n} oldu.`,
        "Yığın boş olduğu için çıkarma yapılmadı. Boyut sıfırda kaldı.",
      ][last],
      controls,
    };
  },
  why: "Bu modelde bir işlev başka bir işlevi çağırdığında, devam edeceği adresi saklar. İçteki işlev önce döner, dolayısıyla en son saklanan adrese ilk önce ihtiyaç duyulur. İki gözlü bu yığın aynı kuralı kullanıyor. Tepeyi okumanın boyutu değiştirmemesi ve boştan çıkarmanın boyutu eksiye indirmemesi birer yazılım sözleşmesidir.",
  tryIt:
    "42 ve 11’i bu kez ters sırada ekle. İki defa oku ve üç defa çıkar. Son istekten sonra saklanabilecek ilk adresi değiştirip yeniden dene.",
});

const ring = scene([2, 3, 25, 2], {
  title: "Kuyruğu başa sarmak",
  prompt: "A, B ve C’yi ekle. İlkini çıkarıp boşalan yere D’yi koy.",
  initial: [0, 0, 0, 0],
  render([head, n, first, last]) {
    const write = (head + n) % 3,
      order = range(n).map((i) => letter(first + i));
    const addNext: [number, number, number, number] = [
      head,
      Math.min(3, n + 1),
      first,
      n === 3 ? 1 : 0,
    ];
    const takeNext = [
      (head + Number(n > 0)) % 3,
      Math.max(0, n - 1),
      (first + Number(n > 0)) % 26,
      n ? 0 : 2,
    ];
    const art = picture(
      range(3)
        .map((i) => {
          const x = 76 + i * 134,
            j = (i - head + 3) % 3;
          return (
            text(x, 15, `Yuva ${i}`, ink, 16) +
            chip(x, 54, 109, order[j] ?? "–", i === head && !!n) +
            text(
              x,
              93,
              [i === head ? "oku" : "", i === write ? "yaz" : ""]
                .filter(Boolean)
                .join(" · "),
              teal,
              17,
            )
          );
        })
        .join(""),
      420,
      112,
    );
    const guided =
      n === 3
        ? first === 0
          ? takeNext
          : undefined
        : first < 2
          ? addNext
          : undefined;
    return {
      art,
      note:
        (last === 1
          ? "Dolu, eklenemedi. "
          : last === 2
            ? "Boş, çıkarılamadı. "
            : "") +
        `Sıra ${order.join(", ") || "boş"}. ${n}/3 dolu. Sıradaki yazma konumu (${head} + ${n}) mod 3 = ${write}.`,
      controls: [
        move(`${letter(first + n)} ekle`, addNext),
        move("İlkini çıkar", takeNext),
      ],
      step: guided,
    };
  },
  why: "Bir halka tamponu, sıranın başında boşalan yerleri öğeleri kaydırmadan tekrar kullanır. Okuma konumu ilk bekleyeni, yazma konumu sıradaki boş yeri işaretler. Halkanın sonunda konum sıfıra döner. Yazma ve okuma konumları çakışınca üç dolu yuvayla sıfır dolu yuvayı ayırt etmek için öğe sayısını da saklarız.",
  tryIt:
    "B, C, D sırasını kur. D solda görünürken neden ilk çıkan B oluyor? Hepsini çıkar ve iki işaretin yerini yeniden incele.",
});

const chain = scene([1, 2], {
  title: "Bağlantıyı koparmadan araya ekle",
  prompt: "A’dan sonra B’yi yerleştir. C’ye giden tek yolu kaybetmemeye çalış.",
  initial: [0, 0],
  render([changed, bNext]) {
    // Addresses: 0=A, 1=B, 2=C, -1=null. Source of the copy is the current A.next.
    const pointers = [changed ? 1 : 2, bNext || -1, -1];
    const path: number[] = [];
    let current = 0;
    while (current >= 0 && !path.includes(current)) {
      path.push(current);
      current = pointers[current];
    }
    const arrow = (d: string, x: number, y: number) =>
      `<path d="${d}" stroke="${teal}" stroke-width="4" fill="none"/><path d="M${x - 10} ${y - 7}l11 7-11 7Z" fill="${teal}"/>`;
    const art = picture(
      (changed
        ? arrow("M80 86H179", 179, 86)
        : arrow("M52 58V20H316V86H334", 334, 86)) +
        (bNext === 2
          ? arrow("M238 86H334", 334, 86)
          : bNext === 1
            ? arrow("M210 58V20H272V62H237", 237, 62)
            : "") +
        [0, 1, 2]
          .map(
            (i) =>
              circle(52 + i * 158, 86, 27, letter(i), path.includes(i)) +
              text(52 + i * 158, 135, [20, 90, 40][i], ink, 17),
          )
          .join(""),
      420,
      154,
    );
    const copy = [changed, changed ? 1 : 2],
      link = [1, bNext];
    return {
      art,
      note:
        `${path.map(letter).join(" → ")}. ` +
        (current >= 0
          ? "B kendini gösteriyor. Döngüyü fark edip durduk."
          : changed && !bNext
            ? "C’ye artık A’dan erişilemiyor."
            : changed
              ? "C’ye B üzerinden ulaşıldı."
              : bNext === 2
                ? "B, C’nin adresini sakladı. A’yı şimdi güncelle."
                : "A, C’yi gösteriyor. B henüz zincirin dışında."),
      controls: [
        move("B’ye A’nın hedefini kopyala", copy),
        move("A’yı B’ye bağla", link),
      ],
      step: !changed ? (bNext === 2 ? link : copy) : undefined,
    };
  },
  why: "Bir düğümdeki sonraki adres, sırada hangi düğümün olduğunu söyler. Düğümlerin bellekte yan yana durması gerekmez. Burada A, B ve C’nin adresleri 20, 90 ve 40. A’nın hedefini değiştirmeden önce C’nin adresini B’ye geçirmek gerekir. Bağlantı yazmak kısa sürse de doğru düğümü bulmak için listeyi gezmen gerekebilir.",
  tryIt:
    "Önce A’yı B’ye bağla. A’nın artık gösterdiği adresi B’ye kopyalayınca B yeniden kendisine gider. Geri alıp bağlantıları doğru sırayla kur.",
});

const trace = scene([3, 1, 1, 1], {
  title: "Aynı satırı iki kez okuyan program",
  prompt:
    "Her adımda i ve okunan indisi karşılaştır. Hatalı satırı düzeltip aynı girdiyi yeniden işle.",
  initial: [0, 0, 0, 0],
  render([i, fixed, short, explained]) {
    const input = short ? [2, 1] : [2, 1, 3],
      pos = Math.min(input.length, i);
    const indices = range(pos).map((j) => (fixed ? j : Math.max(0, j - 1)));
    const result = add(indices.map((j) => input[j]));
    const last = indices.at(-1);
    const done = pos === input.length;
    const art = picture(
      input
        .map((v, j) => chip(90 + j * 120, 26, 94, `[${j}] = ${v}`, j === last))
        .join("") +
        text(210, 73, fixed ? "k = i" : "k = max(0, i − 1)", teal, 20) +
        text(210, 106, "toplam = toplam + girdi[k]") +
        text(
          210,
          143,
          `i = ${pos ? pos - 1 : "–"}     k = ${last ?? "–"}     toplam = ${result}`,
        ),
      420,
      166,
    );
    return {
      art,
      note:
        (explained
          ? "i = 1 olunca eski satır k = 0 üretir. İlk değer tekrar okunur. "
          : `Okunan indisler ${indices.join(", ") || "henüz yok"}. `) +
        (done
          ? `Beklenen ${add(input)}, bulunan ${result}.`
          : "Bir sonraki turdan önce durduk."),
      controls: [
        move(fixed ? "Eski satıra dön" : "k = i yap", [
          0,
          1 - fixed,
          short,
          explained,
        ]),
        move("Baştan çalıştır", [0, fixed, short, explained]),
        move(short ? "Üç girdi" : "İki girdi", [
          0,
          fixed,
          1 - short,
          explained,
        ]),
        move(explained ? "İzi göster" : "Nedeni göster", [
          pos,
          fixed,
          short,
          1 - explained,
        ]),
      ],
      step: done ? undefined : [pos + 1, fixed, short, explained],
    };
  },
  why: "Hata ayıklarken önce aynı hatayı yeniden üretmek gerekir. Burada her döngü turunun sonunda program duruyor. i turun numarası, k ise veriyi aldığımız konum. max iki sayıdan büyüğünü seçiyor. İlk iki turda k aynı kalınca yanlış toplamın hangi satırdan kaynaklandığını görebilirsin.",
  tryIt:
    "İki adım ilerle. İlk farklılığı not et. Yalnızca k satırını değiştir ve aynı girdiyi yeniden çalıştır. Son öğeyi çıkardığında da toplamı denetle.",
});

const storage = scene([5, 5, 1, 2, 2], {
  title: "Ödünç kaydı nerede kalır?",
  prompt:
    "P7 kodlu ödünç kaydını ekle. Uygulamayı yeniden aç ve aynı kaydı bir kez daha ekle.",
  initial: [0, 0, 0, 0, 0],
  render([memory, file, table, mode, notice]) {
    const values = [memory, file, table],
      names = ["Bellek", "Dosya", "Tablo"];
    const full = values[mode] >= (mode === 2 ? 1 : 5);
    const next = values.slice();
    if (!full) next[mode]++;
    return {
      art: picture(
        names
          .map((name, i) => {
            const x = 73 + i * 137;
            return (
              chip(x, 24, 122, name, mode === i) +
              range(values[i])
                .map((j) => text(x, 60 + 22 * j, "P7", teal, 17))
                .join("") +
              (values[i] ? "" : text(x, 60, "–"))
            );
          })
          .join(""),
        420,
        161,
      ),
      note:
        notice === 1
          ? "Yeniden açıldı. Geçici bellek temizlendi. Dosya ve tablo önceki kayıtları korudu."
          : notice === 2
            ? mode === 2
              ? "P7 zaten var. Benzersiz anahtar ikinci satırı engelledi."
              : "Bu deneyde en çok beş satır var."
            : `${names[mode]} seçili. Bu alanda ${values[mode]} P7 kaydı var. Tüm işlemler bir benzetim.`,
      controls: [
        move("P7 ekle", [...next, mode, full ? 2 : 0]),
        move(`${names[(mode + 1) % 3]} seç`, [...values, (mode + 1) % 3, 0]),
        move("Yeniden aç", [0, file, table, mode, 1]),
      ],
    };
  },
  why: "Bu küçük kütüphanede her ödünç işleminin ayrı bir kimliği var. Bellekteki liste program kapanınca kaybolur. Dosyaya yazılmış satırlar kalır ama satır ekleme işlemi aynı kimliği iki kez kabul eder. Burada kalıcı tablonun kimlik alanına benzersizlik kuralı koyduk. Bu kuralı uygulama koduyla dosyada da sağlayabilirsin.",
  tryIt:
    "Belleğe bir, dosyaya iki, tabloya iki kez P7 ekle. Yeniden açıp üç yerde kaç satır kaldığını karşılaştır. Deney bilgisayarındaki gerçek dosyalara dokunmaz.",
});

const writesPerRequest = (version: number) => 1 + version;
const release = scene([1, 6, 1, 1, 1, 1, 1, 1, 1], {
  title: "Sürümü geri alınca",
  prompt:
    "Deneme ortamında bir kayıt oluştur. İkinci sürümdeki hatayı gör ve çalışan paketi geri al.",
  initial: [0, 0, 0, 0, 0, 0, 0, 0, 0],
  render([version, requests, checked, ...all]) {
    const history = all.slice(0, requests);
    const rows = add(history.map(writesPerRequest));
    const extra = rows - requests;
    const next = [version, requests + 1, checked, ...history, version];
    return {
      art: picture(
        line(68, 29, 352, 29) +
          tap(0, chip(68, 29, 117, "Paket 1", !version), !!version) +
          tap(0, chip(352, 29, 117, "Paket 2", !!version), !version) +
          range(requests)
            .map((i) => chip(50 + i * 64, 89, 54, i + 1, true))
            .join("") +
          history
            .map((v, i) => (v ? chip(50 + i * 64, 136, 54, "+1") : ""))
            .join(""),
        420,
        160,
      ),
      note:
        `${requests} istek, ${rows} satır, ${extra} fazla kayıt. ` +
        (checked
          ? writesPerRequest(version) !== 1
            ? "Tek kayıt testi başarısız. Bir istek iki satır yazıyor."
            : "Tek kayıt testi geçti. Eski satırlar ayrıca incelenmeli."
          : !version && extra
            ? "Paket döndü. Yazılmış veriler aynı kaldı."
            : "Yalnızca deneme ortamında çalışıyorsun."),
      controls: [
        move(version ? "Paket 1’e dön" : "Paket 2’yi kur", [
          1 - version,
          requests,
          0,
          ...history,
        ]),
        move("Test et", [version, requests, 1, ...history]),
        requests < 6
          ? move("İstek gönder", next)
          : move("Boş deneme aç", [version, 0, 0, 0]),
      ],
    };
  },
  why: "Deneme ortamında her istek için tek satır bekliyoruz. Paket 2 yanlışlıkla iki satır yazıyor. Önceki pakete dönmek gelecekteki işlemleri düzeltiyor. Eldeki verideki tekrarlar için ayrıca güvenli bir düzeltme gerekiyor. Tek bir testin geçmesi bütün programın doğru çalıştığını göstermez.",
  tryIt:
    "İkinci paketle iki kayıt isteği gönder. Geri dönüp yeni bir istek ekle. Hata sayısı artmasa da eski kayıtlar duruyor. Sürekli teslimde hazır paketin canlıya çıkması insan onayı bekleyebilir.",
});

const tree = scene([1, 7, 6], {
  title: "Aynı anahtarlar, farklı ağaçlar",
  prompt:
    "Yedi sayıyı sırayla ekle. 7’ye giden yolu izle, sonra ekleme sırasını değiştir.",
  initial: [0, 0, 6],
  render([balanced, n, t]) {
    const order = balanced ? [4, 2, 6, 1, 3, 5, 7] : [1, 2, 3, 4, 5, 6, 7];
    type Node = { v: number; x: number; y: number; l?: Node; r?: Node };
    const target = t + 1;
    const nodes: Node[] = [],
      edges: [Node, Node][] = [];
    for (const v of order.slice(0, n)) {
      const node: Node = { v, x: 35 + (v - 1) * 58, y: 23 };
      let p = nodes[0];
      if (p)
        for (;;) {
          const side = v > p.v ? "r" : "l";
          const next: Node | undefined = p[side];
          if (next) {
            p = next;
            continue;
          }
          node.y = p.y + (balanced ? 57 : 20);
          p[side] = node;
          edges.push([p, node]);
          break;
        }
      nodes.push(node);
    }
    let at: Node | undefined = nodes[0];
    const path: Node[] = [];
    while (at) {
      path.push(at);
      if (target === at.v) break;
      at = target > at.v ? at.r : at.l;
    }
    const art = picture(
      n
        ? edges
            .map(([a, b]) => line(a.x, a.y, b.x, b.y, path.includes(b)))
            .join("") +
            nodes
              .map((p) => circle(p.x, p.y, 19, p.v, path.includes(p)))
              .join("")
        : text(210, 75, "İlk sayıyı ekle"),
      420,
      167,
    );
    const controls = [
      move(balanced ? "Küçükten büyüğe" : "Önce ortancayı ekle", [
        1 - balanced,
        n,
        t,
      ]),
      move(`${((t + 1) % 7) + 1} ara`, [balanced, n, (t + 1) % 7]),
    ];
    if (n < 7) controls.push(move("Hepsini ekle", [balanced, 7, t]));
    else controls.push(move("Ağacı boşalt", [balanced, 0, t]));
    return {
      art,
      note: `${target} için ${path.length} ziyaret · ${path.map((p) => p.v).join(" → ") || "boş"}. ${at ? "Bulundu." : "Henüz yok."} ${n < 7 ? "Sıradaki sayı " + order[n] + "." : "Ekleme tamam."}`,
      controls,
      step: n < 7 ? [balanced, n + 1, t] : undefined,
    };
  },
  why: "Bu bir ikili arama ağacı. Her düğümde küçük anahtarları sola, büyükleri sağa yönlendiriyoruz. Bu kural bütün ikili ağaçlar için zorunlu değildir. Küçükten büyüğe eklenen sayılar tek bir uzun dal kurabilir. Önce ortancayı seçerek kurduğumuz dengeli örnekte ise her karşılaştırma çok sayıda adayı eler.",
  tryIt:
    "7’yi ararken ziyaret edilen yedi düğümün nasıl üçe indiğini incele. Sonra 1’i ara. Dengenin her özel aramayı hızlandırmak zorunda olmadığını gözle.",
});

const address = scene([1, 1, 1, 1], {
  title: "Adresin hangi kısmı sunucuya gider?",
  prompt:
    "Önce sayfa işaretini, sonra kitap numarasını değiştir. Alt satırda ne değişti?",
  initial: [0, 0, 0, 0],
  render([fragment, query, path, host]) {
    const u = new URL("https://raf.invalid/kitap?no=2#sayfa3");
    if (fragment) u.hash = "sayfa8";
    if (query) u.searchParams.set("no", "5");
    if (path) u.pathname = "/eser";
    if (host) u.host = "kutup.invalid";
    const request = `GET ${u.pathname}${u.search} HTTP/1.1`;
    return {
      art: picture(
        text(210, 18, "Tarayıcıda", teal, 16) +
          text(210, 48, u.href, ink, 16) +
          line(28, 76, 392, 76, false) +
          text(210, 102, "HTTP/1.1 isteği", teal, 16) +
          text(210, 132, request, ink, 18) +
          text(210, 157, `Host: ${u.host}`, ink, 16),
        420,
        176,
      ),
      note: `${u.hash} sayfanın içinde bir yeri belirtir. İstek hedefi ${u.pathname}${u.search} olarak gider. Burada ağ bağlantısı kurulmaz.`,
      controls: [
        move("Sayfa işareti", [1 - fragment, query, path, host]),
        move("Kitap numarası", [fragment, 1 - query, path, host]),
        move("Yol", [fragment, query, 1 - path, host]),
        move("Sunucu adı", [fragment, query, path, 1 - host]),
      ],
    };
  },
  why: "Bu web adresinde https güvenli bağlantı şemasını, alan adı ulaşılacak sunucuyu belirtir. Eğik çizgiden sonraki yol uygulamanın yorumlayacağı kaynağı seçer. Fiziksel bir klasör olması gerekmez. Soru işaretinden sonra sorgu bilgisi gelir. Kare işaretinden sonraki bölüm tarayıcıda kalır.",
  tryIt:
    "Sayfa işaretini değiştirince üstteki adresi ve alttaki istek satırını karşılaştır. Sunucu adını değiştir. Bu kez istek satırı aynı kalırken Host başlığının değiştiğini gör.",
});

const stream = scene([5, 1, 1], {
  title: "İki kez gelen teslimat",
  prompt:
    "Teslimatları sırayla al. A kaydının tekrarını ve geç gelen B’yi toplamda bul.",
  initial: [0, 0, 0],
  render([received, batch, elt]) {
    const events: [string, number | null][] = [
      ["A", 2],
      ["A", 2],
      ["C", 5],
      ["D", null],
      ["B", 3],
    ];
    const seen = events.slice(0, received);
    const consumed =
      batch && received < 5 ? Math.floor(received / 3) * 3 : received;
    const rows = seen.slice(0, consumed);
    const amounts = (list: [string, number | null][]) =>
      list.flatMap(([, value]) => (value === null ? [] : [value]));
    const distinct = [...new Map(rows)];
    const loaded = elt ? rows.length : amounts(distinct).length;
    const missing = rows.filter(([, v]) => v === null).length;
    const art =
      picture(
        events
          .map(([id, v], i) =>
            chip(
              48 + 81 * i,
              28,
              72,
              i < received ? `${id} · ${v ?? "?"}` : "–",
              i < consumed,
            ),
          )
          .join("") +
          text(
            210,
            75,
            elt ? "Al → Yükle → Dönüştür" : "Al → Dönüştür → Yükle",
            teal,
            17,
          ),
        420,
        98,
      ) +
      stats(
        ["Ham toplam", add(amounts(rows))],
        ["Tekil toplam", add(amounts(distinct))],
        ["Eksik", missing],
      );
    return {
      art,
      note:
        `${received} geldi, ${consumed} işlendi. ${elt ? "ELT" : "ETL"} ile ilk yüklemede ${loaded} satır. ` +
        (received === 5
          ? "B en son geldi. D’nin miktarı bilinmiyor."
          : batch
            ? "İlk üç kayıt ve son iki kayıt ayrı gruplar."
            : "Yeni kayıt hemen işleniyor."),
      controls: [
        move(batch ? "Tek tek işle" : "Toplu işle", [received, 1 - batch, elt]),
        move(elt ? "ETL uygula" : "ELT uygula", [received, batch, 1 - elt]),
        move("Akışı başa sar", [0, batch, elt]),
      ],
      step: received < 5 ? [received + 1, batch, elt] : undefined,
    };
  },
  why: "Aynı teslimat iki kez bildirildiğinde ham toplam yüksek çıkar. Bu örnekte her kimlik tek teslimatı gösteriyor. Kimliğe göre tekrarları ayırıp yalnız bilinen miktarları topluyoruz. Eksik ölçümleri ayrıca sayıyoruz. ETL modelinde veriyi hedefe yazmadan önce dönüştürüyoruz. ELT modelinde önce ham satırları hedefe yüklüyoruz.",
  tryIt:
    "İkinci kayıtta dur ve toplu işlemeyi aç. Üçüncü kaydı gönderince biriken satırları izle. B geldikten sonra iki yükleme sırasının satır sayılarıyla sonuç toplamlarını karşılaştır.",
});

const clocks = ["Europe/Berlin", "Europe/Istanbul"].map(
  (timeZone) =>
    new Intl.DateTimeFormat("tr-TR", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }),
);
const time = scene([1, 1], {
  title: "Bir günde iki kez 02.30",
  prompt:
    "27 Ekim 2024’te bir saat ileri git. Berlin ve İstanbul saatlerini karşılaştır.",
  initial: [0, 0],
  render([hour, city]) {
    const rows = [0, 1].map((h) => {
      const epoch = Date.UTC(2024, 9, 27, h, 30);
      const local = clocks[city].format(epoch);
      const [hh, mm] = local.split(":").map(Number);
      const offset = (hh * 60 + mm - h * 60 - 30) / 60;
      return {
        utc: new Date(epoch).toISOString().slice(11, 16),
        local,
        offset,
      };
    });
    const art = picture(
      text(210, 15, "27 Ekim 2024", teal, 17) +
        ["UTC", city ? "İstanbul" : "Berlin", "Fark"]
          .map((s, i) => text(72 + 138 * i, 48, s, ink, 16))
          .join("") +
        rows
          .map(({ utc, local, offset }, i) =>
            [utc, local, `+${offset} saat`]
              .map((s, j) =>
                tap(
                  0,
                  chip(72 + 138 * j, 83 + 44 * i, 129, s, i === hour),
                  i !== hour,
                ),
              )
              .join(""),
          )
          .join(""),
      420,
      151,
    );
    return {
      art,
      note:
        `${rows[hour].utc} UTC, ${city ? "İstanbul’da" : "Berlin’de"} ${rows[hour].local}. ` +
        (rows[0].local === rows[1].local
          ? "Saatler geri alındığı için iki farklı an aynı yerel saatle yazılıyor."
          : "Bu tarihte İstanbul’un UTC farkı sabit. İki gösterim arasında 60 dakika var."),
      controls: [
        move(hour ? "Bir saat geri" : "Bir saat ileri", [1 - hour, city]),
        move(city ? "Berlin’i göster" : "İstanbul’u göster", [hour, 1 - city]),
      ],
    };
  },
  why: "Bir anı UTC ile kaydedip ekranda bölgenin kurallarına göre gösterebilirsin. Bir bölgenin UTC farkı zaman içinde değişebilir. Burada tarayıcının Europe/Berlin ve Europe/Istanbul kurallarını kullanıyoruz. Berlin’de saatler geri alındığında yalnızca tarih ve yerel saati yazmak hangi anı kastettiğini anlatmaya yetmez.",
  tryIt:
    "Berlin’de iki satırın fark sütununa bak. Aynı iki anı İstanbul’da göster. Gerçek geçen süreyi ölçmek için sistem saati ayarlarından etkilenmeyen monoton saat kullanılır.",
});

const git = scene([2, 2, 2, 1], {
  title: "Git hangi değişikliği kaydeder?",
  prompt:
    "A’yı hazırla. Dosyayı B yap ve hazırlamadan kayıt oluştur. Ardından uzak dalı al.",
  initial: [1, 0, 0, 0],
  render([work, index, commit, fetched]) {
    const version = (v: number) => ["0", "A", "B"][v];
    const art =
      picture(
        (commit ? line(75, 84, 219, 38) : "") +
          (fetched ? line(75, 84, 219, 131) : "") +
          circle(75, 84, 22, 0, true) +
          (commit ? circle(219, 38, 21, version(commit), true) : "") +
          (fetched ? circle(219, 131, 21, "C", true) : "") +
          text(329, 38, `ana · ${version(commit)}`) +
          text(329, 131, `uzak · ${fetched ? "C" : "0"}`),
        420,
        158,
      ) +
      stats(
        ["Dosya", version(work)],
        ["Hazırlanan", version(index)],
        ["Kayıt", version(commit)],
      );
    const controls = [
      move(work === 1 ? "Dosyayı B yap" : "Dosyayı A yap", [
        work === 1 ? 2 : 1,
        index,
        commit,
        fetched,
      ]),
    ];
    if (!commit && index !== work)
      controls.push(move("Hazırla", [work, work, commit, fetched]));
    if (!commit && index)
      controls.push(move("Kayıt oluştur", [work, index, index, fetched]));
    if (!fetched) controls.push(move("Uzak dalı al", [work, index, commit, 1]));
    return {
      art,
      note: commit
        ? `Kayda ${version(commit)} girdi. Dosya ${version(work)}. ` +
          (fetched
            ? "İki dal 0’dan ayrıldı. Alma işlemi yerel dalı birleştirmedi."
            : "Uzak değişikliği alıp dal uçlarını karşılaştır.")
        : index
          ? `Hazırlanan ${version(index)}. Dosyada ${version(work)} var. Kayıt hazırlanan sürümü kullanacak.`
          : "Başlangıçtaki 0 sürümü ortak. Düzenlenen dosyayı hazırlayınca içeriği hazırlama alanına kopyalanır.",
      controls,
    };
  },
  why: "Git, dosyanın son kayıttaki, hazırlama alanındaki ve çalışma klasöründeki hâllerini ayrı izler. Hazırla işlemi o andaki dosyayı seçer. Dosyayı yeniden düzenlemen bu seçimi kendiliğinden değiştirmez. Dal bir kaydı işaret eder. Burada tek bir yerel kayıtla bir uzak kaydı karşılaştırıyoruz. Gerçek bir depoya dokunmuyoruz.",
  tryIt:
    "İlk kayıtta A’yı bırakıp B’yi dosyada tut. Sonra baştan başlayıp B’yi de hazırla. Uzak dalı alma işlemi olan fetch, yerel dosyayı değiştirmeden uzak izleme dalını günceller.",
});

const budget = scene([2, 1, 8, 64, 16, 8, 2], {
  title: "İkinci işçiyi ne zaman açmalı?",
  prompt:
    "Bir saniyede sekiz iş gönder. Kuyruk büyürken ikinci işçiyi aç. Sonra talebi azalt.",
  initial: [2, 0, 0, 0, 0, 0, 1],
  render([level, extra, seconds, queue, cost, idle, prev]) {
    const jobs = [0, 2, 8][level],
      workers = 1 + extra,
      capacity = 4 * workers;
    const done = Math.min(queue + jobs, capacity);
    const shown = seconds ? prev : workers;
    const art =
      picture(
        range(2)
          .map(
            (i) =>
              text(65, 31 + 50 * i, `İşçi ${i + 1}`, ink, 17) +
              range(4)
                .map((j) => {
                  const on = i < shown && 4 * shown - idle > 4 * i + j;
                  return chip(
                    150 + 69 * j,
                    31 + 50 * i,
                    61,
                    i >= shown ? "–" : seconds ? (on ? "✓" : "·") : "·",
                    on && !!seconds,
                  );
                })
                .join(""),
          )
          .join(""),
        420,
        111,
      ) + stats(["Saniye", seconds], ["Kuyruk", queue], ["İşçi · sn", cost]);
    return {
      art,
      note:
        `${jobs} iş/sn geliyor. Kapasite ${capacity} iş/sn. ` +
        (seconds ? `Son turda ${prev} işçide ${idle} boş yer kaldı. ` : "") +
        (seconds === 8
          ? "Sekiz saniyelik ölçüm bitti."
          : `Sonraki saniyede ${done} iş bitecek.`),
      controls: [
        move(extra ? "Bir işçi kullan" : "İkinciyi aç", [
          level,
          1 - extra,
          seconds,
          queue,
          cost,
          idle,
          prev,
        ]),
        move(`Talebi ${[0, 2, 8][(level + 1) % 3]} yap`, [
          (level + 1) % 3,
          extra,
          seconds,
          queue,
          cost,
          idle,
          prev,
        ]),
        move("Yeni ölçüm", [level, extra, 0, 0, 0, 0, workers]),
      ],
      step:
        seconds === 8
          ? undefined
          : [
              level,
              extra,
              seconds + 1,
              queue + jobs - done,
              cost + workers,
              capacity - done,
              workers,
            ],
    };
  },
  why: "Açık kalan her işçi bir saniyede en çok dört bağımsız işi tamamlar. Kullanılmayan kapasiteyi de bütçeye katıyoruz. Giriş hızı toplam kapasiteye eşitken kuyruk büyümez ama eski işler de bütünüyle erimez. Kuyruğun küçülmesi için bir süre girişten hızlı çalışmamız gerekir.",
  tryIt:
    "İlk saniye sonunda ikinci işçiyi aç. İki saniye sonra talebi sıfırla. Kuyruk boşaldığında ikinci işçiyi kapatıp toplam işçi süresini karşılaştır. Gerçekte işçi açmak zaman alabilir ve kota gerektirebilir.",
});

export const softwareActivities: Record<number, Activity> = {
  1: guided(encoding, 1, 2),
  2: loops,
  3: guided(feedback, 0, 0, 0, 1, 2),
  4: guided(objects, 0, 0, 1, 2, 1, 2),
  5: guided(container, 0, 2, 0),
  6: guided(pathChoice, 0, 1),
  7: guided(array, 0, 0, 1, 2, 2, 0, 0, 0),
  8: guided(stack, 0, 1, 0, 1, 3),
  9: ring,
  10: chain,
  11: trace,
  12: guided(storage, 0, 2, 1, 0, 0, 1, 0, 0, 2),
  13: guided(release, 0, 2, 2, 1, 0, 2, 1),
  14: tree,
  15: guided(address, 0, 1, 3),
  16: stream,
  17: guided(time, 0, 1, 0),
  18: guided(git, 1, 0, 2, 1),
  19: budget,
};
