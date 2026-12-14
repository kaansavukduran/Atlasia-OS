import { execute, compileAtlas } from "./atlas";
import { hex } from "./machine";
export const experiments: Record<string, string> = {
  pointer: "C · Bellek ve işaretçiler",
  structures: "Yığın ve kuyruk",
  sort: "Sıralama",
  shell: "UNIX · Veri kanalları",
  orbit: "FORTRAN · Yörünge modeli",
  cobol: "COBOL · Ondalık alanlar",
  compiler: "Atlas derleyicisi",
  scheduler: "Görev zamanlayıcı",
  paging: "Sanal bellek",
  make: "Make · Bağımlılıklar",
  ipc: "Mesajlaşma",
  fs: "Disk blokları",
  network: "Sanal ağ",
  db: "Veritabanı indeksi",
  git: "Sürüm grafiği",
  rust: "Rust · Sahiplik modeli",
  os: "Atlas Shell",
};
export type Frame = {
  title: string;
  body: string;
  point?: number[];
  values?: string[];
  why?: string;
  marked?: number[];
  schedule?: {
    changes: number;
    rows: {
      name: string;
      left: number;
      wait: number;
      first?: number;
      end?: number;
    }[];
  };
  packet?: { total: number; ack: number; length: number; lost?: boolean };
  git?: { id: string; parents: string[]; note: string }[];
  make?: { changed: string[]; target: string };
  syntax?: string[];
};
export const dependencies = {
  "main.o": ["main.c", "math.h"],
  "math.o": ["math.c", "math.h"],
  program: ["main.o", "math.o"],
};
export const letter = (i: number) => String.fromCharCode(65 + i);
function check(valid: boolean, hint: string) {
  if (!valid) throw Error(hint);
}
export function experiment(kind: string, input: string): Frame[] {
  check(input.length <= 4096, "En fazla 4096 karakter kullan.");
  const result: Frame[] = [];
  function add(
    title: string,
    body: string,
    values?: string[],
    details?: Partial<Frame>,
  ) {
    result.push({ title, body, values, ...details });
  }
  const lines = input
    .trim()
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  check(lines.length <= 100, "Bir deneyde en fazla 100 satır kullan.");
  check(
    !!lines.length || kind === "make",
    "En az bir değer veya komut gir. Başlangıç için örneği yükleyebilirsin.",
  );
  const tokens = lines.length ? input.trim().split(/\s+/) : [],
    nums = tokens.map(Number);
  const ints = (min: number, max: number, count = 32) =>
    check(
      nums.length <= count &&
        nums.every((x) => Number.isInteger(x) && x >= min && x <= max),
      "En fazla " + count + " tamsayı kullan. Aralık " + min + "–" + max + ".",
    );
  const [a, b, c] = nums;
  if (kind === "compiler") {
    const { cpu, asm, tree, tokens, program } = execute(input);
    add("1 · Sözcükler", tokens.join("  "), undefined, {
      syntax: tokens,
      why: "İlk aşama metni anlamlı birimlere ayırır. Boşluklar ayraçtır. Tırnak içindeki boşluklar ise metnin parçasıdır.",
    });
    add("2 · İfade ağacı", tree.join("\n"), undefined, {
      syntax: tree,
      why: "İşlem sırasını bulmak için ağacı yapraklardan köke oku. Aynı dalda çarpma daha derinde yer alır. Parantezler bu sırayı değiştirebilir.",
    });
    add("3 · Atlas Assembly", asm, undefined, {
      why: "Her ifade R0 yazmacında sonuç verir. Sağ taraf hesaplanırken sol değer PUSH ile yığında saklanır, POP ile geri gelir.",
    });
    add(
      "4 · Makine kodu",
      program.bytes.map((x) => hex(x).slice(2)).join(" "),
      undefined,
      {
        why:
          "Etiketler komut adreslerine dönüştü. Her iki onaltılık basamak bir bayt. Toplam " +
          program.bytes.length +
          " bayt belleğe yüklenecek.",
      },
    );
    add(
      "5 · " + cpu.ticks + " komut",
      cpu.out + (cpu.halted ? "" : "\n10.000 komut sınırında duraklatıldı."),
      undefined,
      {
        why: cpu.halted
          ? "HALT ile işlemci durdu. Her print komutu sayı ya da metin çıkışına veri gönderir. Atlas-8 aritmetiğinde yalnızca en sağdaki sekiz bit saklanır."
          : "Döngü koşulunu denetle. Her tekrarda koşulun sıfıra yaklaşması gerekebilir.",
      },
    );
  } else if (kind === "pointer") {
    ints(0, 255, 3);
    check(
      nums.length === 3 && b < 4,
      "Başlangıç, indis (0–3) ve yeni değer yaz.",
    );
    const arr = [a, 0, 0, 0],
      snapshot = () =>
        arr.map((x, i) => hex(4096 + i * 4, 4) + " → " + x).join("\n");
    add("int x[4] = {" + a + "};", snapshot(), arr.map(String), {
      why:
        "İlk eleman " +
        a +
        " oldu. Kısmi başlangıç değeri verilen bu dizide kalan üç eleman sıfırla başlıyor.",
    });
    add(
      "int *p = &x[" + b + "];",
      "p = " + hex(4096 + 4 * b, 4) + "\n*p = " + arr[b],
      arr.map(String),
      {
        marked: [b],
        why:
          "Bir int bu modelde 4 bayt. İlk adrese " +
          b +
          " × 4 = " +
          4 * b +
          " bayt eklendi. p adresi, *p o adresteki sayıyı verir.",
      },
    );
    arr[b] = c;
    add("*p = " + c + ";", snapshot(), arr.map(String), {
      marked: [b],
      why:
        "p aynı adresi gösteriyor. *p üzerinden yazdığın " +
        c +
        " değeri artık x[" +
        b +
        "] ile de okunabilir.",
    });
  } else if (kind === "structures") {
    const data: string[] = [];
    check(
      ["FIFO", "LIFO"].includes(tokens[0]) && tokens.length <= 32,
      "FIFO veya LIFO ile başla. En fazla 31 adım kullan.",
    );
    for (const t of tokens.slice(1)) {
      const x =
        t === "-"
          ? tokens[0] === "FIFO"
            ? data.shift()
            : data.pop()
          : data.push(t);
      add(
        tokens[0],
        t === "-" ? "Çıkan · " + (x ?? "Yapı boş") : "Eklenen · " + t,
        [...data],
        {
          why:
            t !== "-"
              ? "Yeni öğe sona eklendi. Yapıda " + data.length + " öğe var."
              : x === undefined
                ? "Boş yapıdan çıkarılabilecek öğe yok."
                : tokens[0] === "FIFO"
                  ? "Kuyruğun başındaki en eski öğe çıkar. Sonradan gelenler sıralarını bekler."
                  : "Yığının tepesindeki en yeni öğe çıkar. Altındaki öğeler yerinde kalır.",
        },
      );
    }
  } else if (kind === "sort") {
    ints(0, 999, 12);
    const d = [...nums];
    let swaps = 0;
    for (let i = d.length - 1; i > 0; i--)
      for (let j = 0; j < i; j++) {
        const change = d[j] > d[j + 1];
        const pair = d[j] + " ve " + d[j + 1];
        if (change) {
          [d[j], d[j + 1]] = [d[j + 1], d[j]];
          swaps++;
        }
        add(
          pair,
          change ? "Komşular yer değiştirdi." : "Sıra korundu.",
          d.map(String),
          {
            marked: [j, j + 1],
            why:
              "Soldaki " +
              pair.split(" ")[0] +
              (change
                ? " daha büyük olduğu için bir sağa ilerledi."
                : " sağdakinden büyük olmadığı için yerini korudu.") +
              " Şimdiye kadar " +
              swaps +
              " takas yapıldı.",
          },
        );
      }
    add(
      "Sıralı dizi",
      result.length + " karşılaştırma · " + swaps + " takas",
      d.map(String),
      {
        why:
          "Her turda karşılaştırma sayısı bir azalır. Bu örnekte " +
          d.length +
          " × " +
          (d.length - 1) +
          " / 2 = " +
          result.length +
          " karşılaştırma yapıldı.",
      },
    );
  } else if (kind === "shell") {
    const stages = lines[0].split("|");
    check(stages.length <= 32, "En fazla 32 komutu boruyla bağla.");
    let stream = lines.slice(1);
    for (const [i, stage] of stages.entries()) {
      const before = stream.length;
      const s = stage.trim();
      if (s.startsWith("grep "))
        stream = stream.filter((l) =>
          l.includes(s.slice(5).replace(/^"|"$/g, "")),
        );
      else if (s === "wc -l") stream = [String(stream.length)];
      else if (s === "sort") stream.sort((x, y) => x.localeCompare(y, "tr"));
      else
        check(
          s === "cat kitap.txt" && i === 0,
          "cat kitap.txt, grep, sort ve wc -l desteklenir.",
        );
      add(s, stream.join("\n") || "(boş akış)", undefined, {
        why: s.startsWith("grep ")
          ? before +
            " satırdan " +
            stream.length +
            " tanesi aranan metni içeriyor. Burada grep sabit metin arar."
          : s === "sort"
            ? "Türkçe sıralama satırların konumunu belirler. Tekrarlanan öğeler korunur."
            : s === "wc -l"
              ? "Bu model her satırın sonunda bir satır sonu olduğunu varsayar. Metin yerine tek bir sayı çıkıyor."
              : "Dosyadaki " +
                stream.length +
                " satır akışa kopyalandı. Dikey çizgi, soldaki komutun çıktısını sağdakine iletir.",
      });
    }
  } else if (kind === "orbit") {
    check(
      nums.length === 3 &&
        a >= 0.001 &&
        a <= 1 &&
        b >= 0 &&
        b <= 2 &&
        Number.isInteger(c) &&
        c >= 1 &&
        c <= 500,
      "Zaman adımı 0.001–1, hız 0–2, adım sayısı 1–500.",
    );
    let x = 1,
      y = 0,
      vx = 0,
      vy = b;
    for (let i = 0; i <= c; i++) {
      const r = Math.hypot(x, y);
      check(r > 1e-6, "Merkeze çok yakın. Zaman adımını küçült.");
      add(
        "t = " + (i * a).toFixed(3),
        "x = " +
          x.toFixed(4) +
          "   y = " +
          y.toFixed(4) +
          "\nYarıçap = " +
          r.toFixed(4) +
          "\nEnerji = " +
          ((vx * vx + vy * vy) / 2 - 1 / r).toFixed(5),
      );
      result[result.length - 1].point = [x, y];
      result[result.length - 1].why = !i
        ? "Merkezden bir birim uzakta başla. Hız 1 iken ideal yol bir çemberdir. Kesikli çizgi bu çemberi gösterir."
        : "Çekim önce hızı değiştirdi. Yeni hızla " +
          a +
          " zaman birimi ilerledik. Başlangıca göre enerji farkı " +
          ((vx * vx + vy * vy - b * b) / 2 + 1 - 1 / r).toFixed(6) +
          ". Bu sapma sayısal yaklaşımın sonucudur.";
      vx -= (a * x) / r ** 3;
      vy -= (a * y) / r ** 3;
      x += vx * a;
      y += vy * a;
    }
  } else if (kind === "cobol") {
    const digits = tokens[0];
    check(
      tokens.length === 2 &&
        /^\d{7}$/.test(digits) &&
        Number.isInteger(b) &&
        b >= 0 &&
        b <= 6,
      "Yedi rakam ve 0–6 arasında kesir basamağı gir.",
    );
    const scale =
      "Kayıttaki tam sayıyı 10 üzeri " +
      b +
      " değerine böl. " +
      (b
        ? "Sağdaki " +
          b +
          " basamak kesir olur. V bu ayrımı belirtir, dosyada yer kaplamaz."
        : "Kesir alanı olmadığı için tüm rakamlar tam kısma aittir.");
    add("Dosyadaki kayıt", "DISPLAY · 7 rakam", digits.split(""), {
      marked: digits.split("").flatMap((_, i) => (i >= 7 - b ? [i] : [])),
      why: scale,
    });
    const value =
      Number(digits.slice(0, 7 - b)).toLocaleString("tr-TR") +
      (b ? "," + digits.slice(-b) : "");
    add(
      "PIC 9(" + (7 - b) + ")" + (b ? "V" + "9".repeat(b) : ""),
      value + " TL",
      undefined,
      { why: scale },
    );
  } else if (kind === "scheduler") {
    ints(1, 30, 7);
    check(nums.length >= 3, "Zaman dilimini ve en az iki görev süresini yaz.");
    const remaining = nums.slice(1),
      gantt: string[] = [],
      first: number[] = [],
      finish: number[] = [];
    let changes = 0;
    const snapshot = () => ({
      changes,
      rows: remaining.map((left, i) => ({
        name: letter(i),
        left,
        first: first[i],
        end: finish[i],
        // Arrival is always t=0. A finished process never waits again.
        wait: (finish[i] ?? gantt.length) - (nums[i + 1] - left),
      })),
    });
    while (remaining.some((x) => x > 0)) {
      remaining.forEach((x, j) => {
        if (!x) return;
        const name = letter(j),
          previous = gantt.at(-1);
        first[j] ??= gantt.length;
        if (previous && previous !== name) changes++;
        remaining[j] -= Math.min(x, a);
        gantt.push(...Array(Math.min(x, a)).fill(name));
        if (!remaining[j]) finish[j] = gantt.length;
        add(
          "t = " + gantt.length + " · Görev " + name,
          "Kalan süreler · " +
            remaining.join(" / ") +
            "\nGörev değişimi · " +
            changes,
          [...gantt],
          {
            schedule: snapshot(),
            why:
              (previous === name
                ? "Diğer görevler bitti. Aynı iş tekrar seçildiği için geçiş sayısı artmadı. "
                : "") +
              name +
              " görevi " +
              Math.min(x, a) +
              " birim çalıştı. " +
              (remaining[j]
                ? "Dilimi doldu, kalan " +
                  remaining[j] +
                  " birim için sıranın sonuna döner."
                : "Tamamlandığı için kuyruktan çıkar."),
          },
        );
      });
    }
    add(
      "Tamamlandı",
      "Bitiş · " +
        finish.join(" / ") +
        "\nBekleme · " +
        finish.map((x, i) => x - nums[i + 1]).join(" / ") +
        "\nGörev değişimi · " +
        changes,
      gantt,
      {
        schedule: snapshot(),
        why: "Hepsi t = 0 anında hazırdı. Bekleme = bitiş − çalışma süresi. Yalnızca harf değiştiğinde görev değişimi sayılır. Bu modelde geçişler zaman almaz.",
      },
    );
  } else if (kind === "paging") {
    ints(0, 255);
    check(
      a > 0 && a <= 8 && nums.length >= 2,
      "1–8 arasında çerçeve sayısı ve en az bir sayfa numarası gir.",
    );
    const frames: number[] = [];
    let misses = 0;
    for (const page of nums.slice(1)) {
      const hit = frames.includes(page);
      let removed;
      if (!hit) {
        misses++;
        if (frames.length === a) removed = frames.shift();
        frames.push(page);
      }
      add(
        "Sayfa " + page + (hit ? " · Bellekte" : " · Sayfa hatası"),
        "FIFO · Birikmiş hata " + misses,
        frames.map(String),
        {
          marked: [frames.indexOf(page)],
          why: hit
            ? "Sayfa zaten bellekte. FIFO, isabet olduğunda yükleme sırasını değiştirmez."
            : (removed === undefined
                ? "Boş çerçeve vardı."
                : "Yer kalmadı. En eski sayfa olan " +
                  removed +
                  " çıkarıldı.") +
              " Sayfa " +
              page +
              " yüklendi. Soldan sağa eskiden yeniye sıralanıyor.",
        },
      );
    }
  } else if (kind === "make") {
    const changed = new Set(tokens);
    check(
      tokens.every((s) =>
        ["main.c", "math.c", "math.h", "main.o", "math.o"].includes(s),
      ),
      "main.c, math.c, math.h, main.o veya math.o seç.",
    );
    for (const [target, deps] of Object.entries(dependencies)) {
      const reasons = deps.filter((x) => changed.has(x));
      if (reasons.length) changed.add(target);
      add(
        target + " ← " + deps.join(" + "),
        reasons.length
          ? reasons.join(", ") +
              " değişti.\n" +
              (target === "program"
                ? "cc main.o math.o -o program"
                : "cc -c " + deps[0])
          : "Mevcut hedef kullanılabilir.",
        undefined,
        {
          make: { changed: [...changed], target },
          why: reasons.length
            ? "Bağımlılıklar arasında daha yeni dosya var. " +
              (target === "program"
                ? "Bağlayıcı nesneleri yeniden birleştirir."
                : "Derleyici bu nesne dosyasını yeniden üretir.")
            : "Bu hedefin hiçbir girdisi değişmedi. Derleme adımı atlandı.",
        },
      );
    }
  } else if (kind === "ipc") {
    check(
      (tokens[0] === "mesaj" || tokens[0] === "çağrı") && tokens.length <= 2,
      "İlk sözcük mesaj veya çağrı olmalı.",
    );
    const path =
      tokens[0] === "mesaj"
        ? [
            "uygulama",
            "çekirdek",
            "dosya sunucusu",
            "çekirdek",
            "disk hizmeti",
            "çekirdek",
            "dosya sunucusu",
            "çekirdek",
            "uygulama",
          ]
        : [
            "uygulama",
            "çekirdek",
            "dosya işlevi",
            "disk işlevi",
            "dosya işlevi",
            "çekirdek",
            "uygulama",
          ];
    path.forEach((s, i) =>
      add(
        "Adım " + (i + 1),
        s +
          " · " +
          (i < path.length / 2 ? "oku " : "yanıt ") +
          (tokens[1] ?? "kitap.txt"),
        path.slice(0, i + 1),
        {
          marked: [i],
          why:
            i === 0
              ? "Uygulama dosya okumak istiyor. Yanıt gelene kadar bu örnekte bekleyecek."
              : i === path.length - 1
                ? "Yanıt uygulamaya döndü. Uygulama artık okuduğu veriyi kullanabilir."
                : tokens[0] === "çağrı"
                  ? "Dosya ve disk işlevleri aynı çekirdek içinde çalışır. Oklar bu bölümde işlev çağrılarını ve dönüşleri gösterir."
                  : s === "çekirdek"
                    ? "Çekirdek ayrı hizmetler arasında mesaj taşır. Fazladan geçiş karşılığında hizmetler birbirinden yalıtılabilir."
                    : s === "disk hizmeti"
                      ? "Disk hizmeti istenen bloğu okur. Bundan sonraki adımlar yanıtı geri taşır."
                      : i === 2
                        ? "Dosya sunucusu dosyayı diskteki blokla eşler."
                        : "Dosya sunucusu diskten gelen veriyi uygulamaya iletir.",
        },
      ),
    );
  } else if (kind === "fs") {
    ints(1, 64, 10);
    check(nums.length >= 2, "Blok boyunu ve en az bir dosyanın boyutunu gir.");
    const blocks = Array(16).fill("·");
    nums.slice(1).forEach((size, i) => {
      const count = Math.ceil(size / a);
      const name = String.fromCharCode(65 + i);
      if (count > blocks.filter((x) => x === "·").length)
        add(
          "Disk dolu",
          name + " için " + count + " boş blok gerekiyor.",
          [...blocks],
          {
            why:
              "Yalnızca " +
              blocks.filter((x) => x === "·").length +
              " blok kaldı. Model, yarım bir dosya bırakmamak için hiçbir bloğu değiştirmedi.",
          },
        );
      else {
        const start = blocks.indexOf("·");
        blocks.fill(name, start, start + count);
        add(
          name + " · " + size + " bayt",
          "Başlangıç " +
            start +
            " · " +
            count +
            " blok · Kullanılmayan " +
            (count * a - size) +
            " bayt",
          [...blocks],
          {
            marked: Array.from({ length: count }, (_, k) => start + k),
            why:
              size +
              " baytı " +
              a +
              " baytlık bloklara ayırıyoruz. Son blok kısmen dolu olsa bile tamamı ayrılır. Ayrılan toplam alan " +
              count * a +
              " bayt.",
          },
        );
      }
    });
  } else if (kind === "network") {
    ints(0, 32, 3);
    check(
      nums.length === 3 && a >= 1 && b >= 1,
      "Veri boyu, parça boyu ve kayıp parça sıra numarası gir.",
    );
    check(
      c <= Math.ceil(a / b),
      "Kayıp parça için 0 (kayıp yok) veya 1 ile " +
        Math.ceil(a / b) +
        " arasında bir sıra seç.",
    );
    let ack = 0;
    for (let i = 1; ack < a; i++) {
      const len = Math.min(b, a - ack);
      if (c === i)
        add(
          "Parça " + i + " kayboldu",
          "Onay gelmedi. Zaman aşımı sonrası aynı aralık gönderilir.",
          undefined,
          {
            packet: { total: a, ack, length: len, lost: true },
            why:
              "Bu model her gönderimde tek bir onay bekler. Eksik parçanın ilk baytı hâlâ " +
              ack +
              ".",
          },
        );
      add("Gönderici → Alıcı", "Sıra " + ack + " · Uzunluk " + len, undefined, {
        packet: { total: a, ack, length: len },
        why:
          (c === i ? "Yeniden gönderiliyor. " : "") +
          "Sıra numarası parçanın ilk baytını gösterir. " +
          (len < b
            ? "Sonda yalnızca " + len + " bayt kaldığından bu parça daha kısa."
            : "Gönderilen aralık " + ack + "–" + (ack + len - 1) + "."),
      });
      ack += len;
      add(
        "Alıcı → Gönderici",
        "ACK " +
          ack +
          (ack === a ? " · Aktarım tamam." : " · Sıradaki bayt bekleniyor."),
        undefined,
        {
          packet: { total: a, ack, length: 0 },
          why:
            "Alıcı 0 ile " +
            (ack - 1) +
            " arasındaki bütün baytları aldı. Onay sayısı ilk eksik baytın numarasıdır.",
        },
      );
    }
  } else if (kind === "db") {
    ints(0, 999);
    const data = nums.slice(1).sort((x, y) => x - y);
    check(!!data.length, "Aranan anahtarı ve en az bir kayıt anahtarını gir.");
    const duplicate = new Set(data).size !== data.length;
    let low = 0,
      high = data.length - 1;
    while (low <= high) {
      const mid = (low + high) >> 1;
      add(
        "Anahtar " + a + " · Orta " + data[mid],
        a === data[mid]
          ? "Kayıt bulundu."
          : a < data[mid]
            ? "Sol aralığı tara."
            : "Sağ aralığı tara.",
        data.slice(low, high + 1).map(String),
        {
          marked: [mid - low],
          why:
            (duplicate
              ? "Tekrarlı anahtar var. Bu sütun bu hâliyle birincil anahtar olamaz. "
              : "") +
            (a === data[mid]
              ? "Ortadaki değer arananla aynı. Eşleşen tek bir konum yeterli."
              : "Dizi sıralı. " +
                (a < data[mid]
                  ? "Aranan değer daha küçük, orta öğeyi ve sağ tarafı eleyebiliriz."
                  : "Aranan değer daha büyük, orta öğeyi ve sol tarafı eleyebiliriz.")),
        },
      );
      if (a === data[mid]) return result;
      if (a < data[mid]) high = mid - 1;
      else low = mid + 1;
    }
    add("Kayıt yok", "Arama aralığı boşaldı.", undefined, {
      why: "Sıralı dizideki tüm adaylar elendi. Eşleşen bir kayıt yok.",
    });
  } else if (kind === "git") {
    const refs = new Map([["main", "∅"]]);
    let branch = "main";
    const graph: string[] = [];
    const nodes: NonNullable<Frame["git"]> = [];
    function contains(start: string, id: string) {
      const reach = new Set([start]);
      for (let i = nodes.length - 1; i >= 0; i--)
        if (reach.has(nodes[i].id))
          nodes[i].parents.forEach((parent) => reach.add(parent));
      return reach.has(id) || id === "∅";
    }
    for (const cmd of lines) {
      const [op, ...words] = cmd.split(/\s+/),
        arg = words.join(" "),
        head = refs.get(branch)!;
      check(!!arg, "Komutun yanına bir ad yaz.");
      check(
        op === "commit" || words.length === 1,
        "Dal adı tek sözcük olmalı.",
      );
      let why = "";
      if (op === "branch") {
        check(head !== "∅", "Dal oluşturmadan önce commit ile bir kayıt ekle.");
        check(!refs.has(arg), "Dal zaten var.");
        refs.set(arg, head);
        why =
          "Yeni dal da " +
          head +
          " kaydını gösteriyor. Geçmiş ortak, henüz yeni bir commit yok.";
      } else if (op === "switch") {
        check(refs.has(arg), "Önce dalı oluştur.");
        branch = arg;
        why =
          "HEAD artık " +
          arg +
          " dalında. Yıldız etkin dalı gösterir. Bir sonraki commit bu dalı ilerletir.";
      } else {
        check(
          op === "commit" || (op === "merge" && refs.has(arg)),
          "commit, branch, switch veya merge kullan.",
        );
        const target = refs.get(arg)!;
        if (op === "merge" && contains(head, target))
          why =
            "Etkin geçmiş karşı dalı zaten içeriyor. Yeni kayıt gerekmiyor.";
        else if (op === "merge" && contains(target, head)) {
          refs.set(branch, target);
          why =
            "Hızlı ilerleme mümkün. " +
            branch +
            " dalını " +
            target +
            " konumuna taşıdık. İki ayrı geçmiş oluşmadığı için yeni kayıt gerekmedi.";
        } else {
          const id = "C" + (graph.length + 1);
          const parents =
            op === "merge" ? [head, target] : head === "∅" ? [] : [head];
          nodes.push({ id, parents, note: op === "merge" ? "Birleşim" : arg });
          graph.push(
            id + " ← " + head + (op === "merge" ? " + " + target : " · " + arg),
          );
          refs.set(branch, id);
          why =
            op === "merge"
              ? "İki dal ayrı kayıtlar üretmişti. Yeni birleşim kaydının ilk ebeveyni " +
                head +
                ", ikincisi " +
                target +
                ". Bu model dosya çakışmalarının çözüldüğünü varsayar."
              : (head === "∅"
                  ? "İlk kaydın ebeveyni yok. "
                  : "Yeni kayıt önceki ucu ebeveyn olarak sakladı. ") +
                branch +
                " dalı " +
                id +
                " konumuna ilerledi.";
        }
      }
      add(
        cmd,
        graph.join("\n"),
        Array.from(
          refs,
          ([s, h]) => (s === branch ? "* " : "") + s + " → " + h,
        ),
        { git: [...nodes], why },
      );
    }
  } else if (kind === "rust") {
    let owner = "a",
      readers = 0,
      writer = false;
    for (const cmd of lines) {
      const [op, name] = cmd.split(/\s+/);
      if (op === "bırak") {
        readers = 0;
        writer = false;
      } else if (op === "oku" && !writer) readers++;
      else if (op === "yaz" && !writer && !readers) writer = true;
      else if (op === "taşı" && !readers && !writer && name) owner = name;
      else {
        add(
          cmd,
          "Çakışan ödünç veya tanımsız işlem. Önce bırak ile referansların ömrünü sonlandır.",
          undefined,
          {
            why: writer
              ? "Değişebilir referans tek başına erişim ister. Başka bir referans açmadan veya taşımadan önce onu bırak."
              : readers
                ? "Paylaşılan referanslar etkinken yazma ve taşıma yapılamaz. Önce bırak komutunu dene."
                : "İşlem olarak oku, yaz, bırak ya da taşı ve yeni sahip adını kullan.",
          },
        );
        break;
      }
      add(
        cmd,
        "Sahip · " +
          owner +
          "\nPaylaşılan referans · " +
          readers +
          "\nDeğişebilir referans · " +
          (writer ? "var" : "yok"),
        undefined,
        {
          why:
            op === "oku"
              ? "Paylaşılan ödünç değeri yalnızca okur. Birden fazla okur birlikte erişebilir."
              : op === "yaz"
                ? "Değişebilir ödünç açmak için tüm diğer ödünçlerin bitmesi gerekir."
                : op === "bırak"
                  ? "Model etkin ödünçleri şimdi bitirdi. Gerçek Rust derleyicisi son kullanımı analiz eder."
                  : "Ödünç kalmadığından sahiplik devredildi. Artık yeni ad üzerinden erişilir.",
        },
      );
    }
  } else if (kind === "os") {
    const files = new Map<string, string>();
    let program = "";
    add(
      "Atlas-8 açılıyor",
      "64 KiB · Sanal ekran 0xFFFF\nKabuk hazır.",
      undefined,
      {
        why: "Her çalıştırmada bu küçük kabuğun dosyaları girdi satırlarından yeniden oluşturulur. Kalıcı Atlas-32 diski ayrı.",
      },
    );
    for (const line of lines) {
      const [op, file, ...rest] = line.split(/\s+/);
      if (op === "yaz" && file)
        files.set(file, rest.join(" ").replaceAll(";", "\n"));
      else if (op === "ls") {
        add(line, [...files.keys()].join("\n"), undefined, {
          why:
            "ls dosya adlarını listeler. Bu kabukta kayıtlı " +
            files.size +
            " dosya var.",
        });
        continue;
      } else if (op === "cat" && files.has(file)) {
        add(line, files.get(file)!, undefined, {
          why: "cat dosyanın güncel metnini okur. Kaynağı okuman programı çalıştırmaz.",
        });
        continue;
      } else if (op === "atlasc" && files.has(file)) {
        program = files.get(file)!;
        const r = compileAtlas(program);
        add(
          line,
          "Derlendi · " + r.program.bytes.length + " bayt\n" + r.asm,
          undefined,
          {
            why: "atlasc bu andaki kaynağı Assembly komutlarına ve ardından çalıştırılabilir baytlara dönüştürdü.",
          },
        );
        continue;
      } else if (op === "çalıştır" && program) {
        const r = execute(program);
        add(
          line,
          r.cpu.out +
            "\n" +
            r.cpu.ticks +
            " komut" +
            (r.cpu.halted ? " · HALT" : " · Sınır"),
          undefined,
          {
            why: "İşlemci son derlenen görüntüyü yürüttü. Kaynak dosyayı sonradan değiştirirsen yeni çıktıyı görmek için yeniden derle.",
          },
        );
        continue;
      } else throw Error("Dosya ya da komut bulunamadı · " + line);
      add(line, file + " dosyası belleğe yazıldı.", undefined, {
        why: "yaz bu adla yeni bir dosya oluşturur ya da mevcut içeriği değiştirir. Noktalı virgül yeni bir satır başlatır.",
      });
    }
  }
  check(result.length > 0, "Örnek biçiminde en az bir işlem ekle.");
  return result;
}
