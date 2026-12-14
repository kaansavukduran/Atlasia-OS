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
};
function check(valid: boolean, hint: string) {
  if (!valid) throw Error(hint);
}
export function experiment(kind: string, input: string): Frame[] {
  check(input.length <= 4096, "En fazla 4096 karakter kullan.");
  const result: Frame[] = [];
  function add(title: string, body: string, values?: string[]) {
    result.push({ title, body, values });
  }
  const lines = input
    .trim()
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  check(lines.length <= 100, "Bir deneyde en fazla 100 satır kullan.");
  const tokens = input.trim().split(/\s+/),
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
    add("1 · Sözcükler", tokens.join("  "));
    add("2 · İfade ağacı", tree.join("\n"));
    add("3 · Atlas Assembly", asm);
    add("4 · Makine kodu", program.bytes.map((x) => hex(x).slice(2)).join(" "));
    add(
      "5 · " + cpu.ticks + " komut",
      cpu.out + (cpu.halted ? "" : "\n10.000 komut sınırında duraklatıldı."),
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
    add("int x[4] = {" + a + "};", snapshot());
    add(
      "int *p = &x[" + b + "];",
      "p = " + hex(4096 + 4 * b, 4) + "\n*p = " + arr[b],
    );
    arr[b] = c;
    add("*p = " + c + ";", snapshot());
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
        );
      }
    add(
      "Sıralı dizi",
      result.length + " karşılaştırma · " + swaps + " takas",
      d.map(String),
    );
  } else if (kind === "shell") {
    let stream = lines.slice(1);
    for (const stage of (lines[0] ?? "").split("|")) {
      const s = stage.trim();
      if (s.startsWith("grep "))
        stream = stream.filter((l) =>
          l.includes(s.slice(5).replace(/^"|"$/g, "")),
        );
      else if (s === "wc -l") stream = [String(stream.length)];
      else if (s === "sort") stream.sort((x, y) => x.localeCompare(y, "tr"));
      else
        check(
          s === "cat kitap.txt",
          "cat kitap.txt, grep, sort ve wc -l desteklenir.",
        );
      add(s, stream.join("\n") || "(boş akış)");
    }
  } else if (kind === "orbit") {
    check(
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
      vx -= (a * x) / r ** 3;
      vy -= (a * y) / r ** 3;
      x += vx * a;
      y += vy * a;
    }
  } else if (kind === "cobol") {
    const digits = tokens[0];
    check(
      /^\d{7}$/.test(digits) && Number.isInteger(b) && b >= 0 && b <= 6,
      "Yedi rakam ve 0–6 arasında kesir basamağı gir.",
    );
    add("Dosyadaki kayıt", "DISPLAY · 7 rakam", digits.split(""));
    const value =
      Number(digits.slice(0, 7 - b)).toLocaleString("tr-TR") +
      (b ? "," + digits.slice(-b) : "");
    add(
      "PIC 9(" + (7 - b) + ")" + (b ? "V" + "9".repeat(b) : ""),
      value + " TL",
    );
  } else if (kind === "scheduler") {
    ints(1, 30, 7);
    check(nums.length >= 3, "Zaman dilimini ve en az iki görev süresini yaz.");
    const remaining = nums.slice(1),
      gantt: string[] = [],
      finish: number[] = [];
    let changes = 0;
    while (remaining.some((x) => x > 0)) {
      remaining.forEach((x, j) => {
        if (!x) return;
        const name = String.fromCharCode(65 + j);
        if (gantt.length && gantt.at(-1) !== name) changes++;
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
    );
  } else if (kind === "paging") {
    ints(0, 255);
    check(a > 0 && a <= 8, "İlk sayı çerçeve sayısıdır (1–8).");
    const frames: number[] = [];
    let misses = 0;
    for (const page of nums.slice(1)) {
      const hit = frames.includes(page);
      if (!hit) {
        misses++;
        if (frames.length === a) frames.shift();
        frames.push(page);
      }
      add(
        "Sayfa " + page + (hit ? " · Bellekte" : " · Sayfa hatası"),
        "FIFO · Birikmiş hata " + misses,
        frames.map(String),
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
    for (const [target, deps] of Object.entries({
      "main.o": ["main.c", "math.h"],
      "math.o": ["math.c", "math.h"],
      program: ["main.o", "math.o"],
    })) {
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
      );
    }
  } else if (kind === "ipc") {
    check(
      tokens[0] === "mesaj" || tokens[0] === "çağrı",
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
      ),
    );
  } else if (kind === "fs") {
    ints(1, 64, 10);
    const blocks = Array(16).fill("·");
    nums.slice(1).forEach((size, i) => {
      const count = Math.ceil(size / a);
      const name = String.fromCharCode(65 + i);
      if (count > blocks.filter((x) => x === "·").length)
        add("Disk dolu", name + " için " + count + " boş blok gerekiyor.", [
          ...blocks,
        ]);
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
        );
      }
    });
  } else if (kind === "network") {
    ints(0, 32, 3);
    check(
      a >= 1 && b >= 1,
      "Veri boyu, parça boyu ve kayıp parça sıra numarası gir.",
    );
    let ack = 0;
    for (let i = 1; ack < a; i++) {
      const len = Math.min(b, a - ack);
      if (c === i)
        add(
          "Parça " + i + " kayboldu",
          "Onay gelmedi. Zaman aşımı sonrası aynı aralık gönderilir.",
        );
      add("Gönderici → Alıcı", "Sıra " + ack + " · Uzunluk " + len);
      ack += len;
      add("Alıcı → Gönderici", "ACK " + ack + " · Sıradaki bayt bekleniyor.");
    }
  } else if (kind === "db") {
    ints(0, 999);
    const data = nums.slice(1).sort((x, y) => x - y);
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
      );
      if (a === data[mid]) return result;
      if (a < data[mid]) high = mid - 1;
      else low = mid + 1;
    }
    add("Kayıt yok", "Arama aralığı boşaldı.");
  } else if (kind === "git") {
    const refs = new Map([["main", "∅"]]);
    let branch = "main";
    const graph: string[] = [];
    for (const cmd of lines) {
      const [op, arg] = cmd.split(/\s+/),
        head = refs.get(branch)!;
      check(!!arg, "Komutun yanına bir ad yaz.");
      if (op === "branch") {
        check(!refs.has(arg), "Dal zaten var.");
        refs.set(arg, head);
      } else if (op === "switch") {
        check(refs.has(arg), "Önce dalı oluştur.");
        branch = arg;
      } else {
        check(
          op === "commit" || (op === "merge" && refs.has(arg)),
          "commit, branch, switch veya merge kullan.",
        );
        const id = "C" + (graph.length + 1);
        graph.push(
          id +
            " ← " +
            head +
            (op === "merge" ? " + " + refs.get(arg) : " · " + arg),
        );
        refs.set(branch, id);
      }
      add(
        cmd,
        graph.join("\n"),
        Array.from(
          refs,
          ([s, h]) => (s === branch ? "* " : "") + s + " → " + h,
        ),
      );
    }
  } else if (kind === "rust") {
    let owner = "a",
      readers = 0,
      writer = false;
    for (const cmd of lines) {
      const [op, name] = cmd.split(" ");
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
      );
    }
  } else if (kind === "os") {
    const files = new Map<string, string>();
    let program = "";
    add("Atlas-8 açılıyor", "64 KiB · Sanal ekran 0xFFFF\nKabuk hazır.");
    for (const line of lines) {
      const [op, file, ...rest] = line.split(/\s+/);
      if (op === "yaz" && file)
        files.set(file, rest.join(" ").replaceAll(";", "\n"));
      else if (op === "ls") {
        add(line, [...files.keys()].join("\n"));
        continue;
      } else if (op === "cat" && files.has(file)) {
        add(line, files.get(file)!);
        continue;
      } else if (op === "atlasc" && files.has(file)) {
        program = files.get(file)!;
        const r = compileAtlas(program);
        add(line, "Derlendi · " + r.program.bytes.length + " bayt\n" + r.asm);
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
        );
        continue;
      } else throw Error("Dosya ya da komut bulunamadı · " + line);
      add(line, file + " dosyası belleğe yazıldı.");
    }
  }
  check(result.length > 0, "Örnek biçiminde en az bir işlem ekle.");
  return result;
}
