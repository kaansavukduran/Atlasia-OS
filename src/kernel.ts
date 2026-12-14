import { compileAtlas, hello } from "./atlas";
import { ops } from "./machine";
// Atlas-32 uses fixed-width instructions (opcode and two 32-bit operands).
// Each process gets a private 64 KiB segment in the 16 MiB memory image.
const page = 65536,
  opcodes = Object.keys(ops);
export function translate(source: string) {
  const { program } = compileAtlas(source);
  const offsets = new Map<number, number>(),
    image: number[] = [];
  for (const p of program.lines.keys()) offsets.set(p, offsets.size * 12);
  for (const p of program.lines.keys()) {
    const opcode = program.bytes[p],
      op = opcodes[opcode];
    let pos = p + 1;
    const values = [...ops[op]].map((type) => {
      let x = program.bytes[pos++];
      if (type === "a") x += program.bytes[pos++] * 256;
      if (op === "CALL" || op === "JMP" || op === "JZ") return offsets.get(x)!;
      if (type === "a" && x !== 65535) return 32768 + (x - 32768) * 4;
      return x;
    });
    image.push(opcode, values[0] ?? 0, values[1] ?? 0);
  }
  if (image.length * 4 > 32768) throw Error("Atlas-32 kod alanı doldu.");
  return new Uint32Array(image);
}
export const seed = {
  "merhaba.at": hello,
  "say.at": "let n = 4\nwhile n\nprint(n)\nn = n - 1\nend",
  "kitap.txt": "UNIX 1969\nLinux 1991\nLinux 6.1",
};
export class AtlasFS {
  // A fixed block budget. Persistent backing stores the directory and text, not the free space.
  files = new Map<string, string>();
  locations = new Map<string, number[]>();
  blocks = Array(256).fill(false);
  constructor(snapshot: Record<string, string> = seed) {
    for (const [name, text] of Object.entries(snapshot)) this.write(name, text);
  }
  write(name: string, text: string) {
    if (
      typeof name !== "string" ||
      !/^[\p{L}\d_.-]{1,64}$/u.test(name) ||
      typeof text !== "string" ||
      text.length > 4096
    )
      throw Error("Dosya adı veya boyutu geçersiz.");
    const count = Math.max(
      1,
      Math.ceil(new TextEncoder().encode(text).length / 256),
    );
    const next = this.blocks.slice();
    for (const i of this.locations.get(name) ?? []) next[i] = false;
    const ids: number[] = [];
    while (ids.length < count) {
      const i = next.indexOf(false);
      if (i < 0) throw Error("AtlasFS dolu.");
      next[i] = true;
      ids.push(i);
    }
    this.files.set(name, text);
    this.locations.set(name, ids);
    this.blocks = next;
  }
  read(name: string) {
    const s = this.files.get(name);
    if (s === undefined) throw Error("Dosya bulunamadı · " + name);
    return s;
  }
}
type Task = {
  id: number;
  name: string;
  pc: number;
  sp: number;
  r: Uint32Array;
  z: boolean;
  base: number;
  length: number;
  elapsed: number;
};
export class Kernel {
  ram = new ArrayBuffer(16 * 1024 * 1024);
  queue: Task[] = [];
  next = 1;
  images = new Map<string, Uint32Array>();
  quantum = 8;
  mode: "kullanıcı" | "çekirdek" = "çekirdek";
  trace: string[] = [];
  constructor(public disk = new AtlasFS()) {}
  spawn(name: string) {
    const image = this.images.get(name);
    if (!image) throw Error("Önce atlasc ile derle.");
    let base = page;
    while (this.queue.some((t) => t.base === base)) base += page;
    if (base >= this.ram.byteLength) throw Error("Boş bellek bölümü yok.");
    const mem = new Uint32Array(this.ram, base, page / 4);
    mem.fill(0);
    mem.set(image);
    this.queue.push({
      name,
      id: this.next++,
      pc: 0,
      sp: page,
      r: new Uint32Array(8),
      base,
      z: false,
      length: image.byteLength,
      elapsed: 0,
    });
  }
  run(budget: number) {
    let output = "";
    this.trace = [];
    const syscall = (s: string) => {
      this.mode = "çekirdek";
      output += s;
      this.mode = "kullanıcı";
    };
    while (this.queue.length && budget > 0) {
      const task = this.queue.shift()!;
      const mem = new Uint32Array(this.ram, task.base, page / 4);
      this.trace.push("P" + task.id + " @ " + task.pc);
      if (this.trace.length > 16) this.trace.shift();
      const r = task.r;
      let done = false;
      this.mode = "kullanıcı";
      try {
        for (
          ;
          task.elapsed < this.quantum && budget > 0 && !done;
          task.elapsed++, budget--
        ) {
          if (task.pc >= task.length || task.pc % 12)
            throw Error("Geçersiz komut adresi.");
          const index = task.pc / 4,
            op = opcodes[mem[index]],
            a = mem[index + 1],
            b = mem[index + 2];
          task.pc += 12;
          switch (op) {
            case "MOV":
              r[a] = b;
              break;
            case "COPY":
              r[a] = r[b];
              break;
            case "ADD":
              r[a] += r[b];
              break;
            case "SUB":
              r[a] -= r[b];
              break;
            case "DEC":
              r[a]--;
              break;
            case "CMP":
              task.z = r[a] === r[b];
              break;
            case "CALL":
              if (task.sp <= 49152) throw Error("Yığın dolu.");
              task.sp -= 4;
              mem[task.sp / 4] = task.pc;
              task.pc = a;
              break;
            case "RET":
              if (task.sp >= page) throw Error("Yığın boş.");
              task.pc = mem[task.sp / 4];
              task.sp += 4;
              break;
            case "PUSH":
              if (task.sp <= 49152) throw Error("Yığın dolu.");
              task.sp -= 4;
              mem[task.sp / 4] = r[a];
              break;
            case "POP":
              if (task.sp >= page) throw Error("Yığın boş.");
              r[a] = mem[task.sp / 4];
              task.sp += 4;
              break;
            case "LOAD":
              if (b < 32768 || b >= 49152 || b % 4)
                throw Error("Okuma sınırı.");
              r[a] = mem[b / 4];
              break;
            case "STORE":
              if (a === 65535) syscall(String.fromCharCode(r[b]));
              else if (a >= 32768 && a < 49152 && a % 4 === 0)
                mem[a / 4] = r[b];
              else throw Error("Yazma sınırı.");
              break;
            case "JMP":
              task.pc = a;
              break;
            case "JZ":
              if (task.z) task.pc = a;
              break;
            case "OUT":
              syscall(r[a] + " ");
              break;
            case "NOP":
              break;
            case "HALT":
              done = true;
              break;
            default:
              throw Error("Desteklenmeyen komut.");
          }
        }
      } finally {
        this.mode = "çekirdek";
      }
      if (!done) {
        // A single-step pause must not behave like the end of a time slice.
        if (task.elapsed < this.quantum) this.queue.unshift(task);
        else {
          task.elapsed = 0;
          this.queue.push(task);
        }
      }
    }
    return output;
  }
  shell(line: string): string {
    const [op, name, ...args] = line.trim().split(/\s+/);
    switch (op) {
      case "":
        return "";
      case "help":
        return [
          "ls · cat kitap.txt · grep Linux kitap.txt",
          "yaz test.at print(5 + 3)  (satır ayırıcı ;)",
          "atlasc test.at · ./test",
          "başlat test · adım · sürdür · ps",
          "dilim 4 · bellek · bloklar · clear",
          "bellek P1 · Bir sürecin ilk dört veri sözcüğünü oku.",
        ].join("\n");
      case "ls":
        return [...this.disk.files.keys(), ...this.images.keys()].join("  ");
      case "cat":
        return this.disk.read(name);
      case "grep":
        return this.disk
          .read(args[0])
          .split("\n")
          .filter((x) => x.includes(name))
          .join("\n");
      case "yaz":
        this.disk.write(name, args.join(" ").replaceAll(";", "\n"));
        // Running tasks keep private copies. New tasks must use the updated file.
        this.images.delete(name.replace(/\.at$/, ""));
        return name + " kaydedildi.";
      case "atlasc": {
        if (!name) throw Error("Kaynak adını ekle. Örneğin atlasc say.at yaz.");
        const out = name.replace(/\.at$/, "");
        const image = translate(this.disk.read(name));
        this.images.set(out, image);
        return out + " · " + image.byteLength + " bayt";
      }
      case "başlat":
        this.spawn(name);
        return "P" + (this.next - 1) + " hazır.";
      case "ps":
        return (
          this.queue
            .map(
              (t) =>
                "P" +
                t.id +
                " " +
                t.name +
                " · PC " +
                t.pc +
                " · R0 " +
                t.r[0] +
                " · SP " +
                t.sp,
            )
            .join("\n") || "Hazır kuyruk boş."
        );
      case "bellek":
        if (name) {
          const t = this.queue.find(
            (task) => "P" + task.id === name.toUpperCase(),
          );
          if (!t)
            throw Error("Hazır bir süreç seç. Kimlikleri ps ile görebilirsin.");
          const data = new Uint32Array(this.ram, t.base + 32768, 4);
          return [
            name.toUpperCase() + " · Yerel → Fiziksel · Değer",
            ...Array.from(data, (x, i) => {
              const local = 32768 + i * 4;
              return (
                "0x" +
                local.toString(16) +
                " → 0x" +
                (t.base + local).toString(16) +
                " · " +
                x
              );
            }),
          ].join("\n");
        }
        return (
          this.queue
            .map((t) => "P" + t.id + " → 0x" + t.base.toString(16))
            .join("\n") +
          "\n" +
          (255 - this.queue.length) +
          " boş bölüm · 64 KiB"
        );
      case "bloklar":
        return Array.from(
          this.disk.locations,
          ([key, val]) => key + " → " + val.join(", "),
        ).join("\n");
      case "dilim":
        if (!Number.isInteger(+name) || +name < 1 || +name > 1000)
          throw Error("1–1000 arasında bir sayı yaz.");
        this.quantum = +name;
        for (const task of this.queue) task.elapsed = 0;
        return name + " komut";
      case "adım":
        return [this.run(1), this.shell("ps")].filter(Boolean).join("\n");
      case "sürdür":
        break;
      default:
        if (!op.startsWith("./"))
          throw Error("Komut bulunamadı. help ile seçenekleri gör.");
        this.spawn(op.slice(2));
    }
    return (
      this.run(10000) +
      (this.queue.length ? "\nDuraklatıldı · sürdür ile devam et." : "")
    );
  }
}
