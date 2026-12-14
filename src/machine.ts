export const bin = (n: number, w = 8) => n.toString(2).padStart(w, "0");
export const hex = (n: number, w = 2) =>
  "0x" + n.toString(16).toUpperCase().padStart(w, "0");
export function alu(a: number, b: number) {
  const value = (a + b) & 255;
  return {
    value,
    carry: a + b > 255,
    overflow: !!(~(a ^ b) & (a ^ value) & 128),
  };
}
export const ops: Record<string, string> = {
  HALT: "",
  MOV: "ri",
  ADD: "rr",
  SUB: "rr",
  CMP: "rr",
  LOAD: "ra",
  STORE: "ar",
  INC: "r",
  DEC: "r",
  JMP: "a",
  JZ: "a",
  JNZ: "a",
  CALL: "a",
  RET: "",
  PUSH: "r",
  POP: "r",
  OUT: "r",
  AND: "rr",
  OR: "rr",
  XOR: "rr",
  SHL: "r",
  SHR: "r",
  INT: "a",
  COPY: "rr",
  NOP: "",
};
const instructions = Object.keys(ops);
export function assemble(source: string) {
  const labels = new Map<string, number>(),
    lines = new Map<number, number>(),
    bytes: number[] = [];
  const fail = (i: number, s: string): never => {
    throw Error("Satır " + (i + 1) + " · " + s);
  };
  for (const pass of [1, 2]) {
    bytes.length = 0;
    source.split("\n").forEach((row, i) => {
      let line = row.split(";")[0].trim().toUpperCase();
      const m = line.match(/^([A-Z_]\w*):/);
      if (m) {
        if (pass === 1) {
          if (labels.has(m[1])) fail(i, "Etiket iki kez tanımlanmış.");
          labels.set(m[1], bytes.length);
        }
        line = line.slice(m[0].length).trim();
      }
      if (!line) return;
      const name = line.split(/\s+/)[0],
        signature = ops[name],
        tail = line.slice(name.length).trim(),
        args = tail ? tail.split(",").map((a) => a.trim()) : [];
      if (!Object.hasOwn(ops, name)) fail(i, "Bilinmeyen komut " + name);
      if (args.length !== signature.length)
        fail(i, name + " için " + signature.length + " işlenen gerekiyor.");
      lines.set(bytes.length, i);
      bytes.push(instructions.indexOf(name));
      args.forEach((arg, j) => {
        const type = signature[j];
        if (type === "r") {
          if (!/^R[0-7]$/.test(arg))
            fail(i, "R0 ile R7 arasında bir yazmaç seç.");
          bytes.push(Number(arg[1]));
          return;
        }
        if (type === "a") arg = arg.replace(/^\[(.*)\]$/, "$1");
        const val =
          type === "a" && labels.has(arg)
            ? labels.get(arg)!
            : arg
              ? Number(arg)
              : NaN;
        if (
          pass === 2 &&
          (!Number.isInteger(val) ||
            val < 0 ||
            val > (type === "i" ? 255 : 65535))
        )
          fail(i, "Geçersiz değer veya etiket " + arg);
        bytes.push(val & 255);
        if (type === "a") bytes.push(val >> 8);
      });
      if (bytes.length > 65536) fail(i, "Program belleğe sığmıyor.");
    });
  }
  return { bytes, lines };
}
export class CPU {
  mem = new Uint8Array(65536);
  r = new Uint8Array(8);
  pc = 0;
  sp = 65534;
  ir = 0;
  zero = false;
  negative = false;
  carry = false;
  overflow = false;
  halted = false;
  out = "";
  ticks = 0;
  last = "";
  address = 8192;
  constructor(public program: ReturnType<typeof assemble>) {
    this.mem.set(program.bytes);
  }
  step() {
    if (this.halted) return;
    const read = () => {
      const x = this.mem[this.pc];
      this.pc = (this.pc + 1) & 65535;
      return x;
    };
    const push = (v: number) => {
      this.mem[this.sp] = v;
      this.sp = (this.sp - 1) & 65535;
    };
    const pop = () => {
      if (this.sp === 65534) throw Error("Yığın boş.");
      return this.mem[++this.sp];
    };
    const start = this.pc;
    this.ir = read();
    const op = instructions[this.ir];
    if (!op) throw Error("Tanımsız işlem kodu " + this.ir);
    const [a, b] = [...ops[op]].map((k) => {
      let n = read();
      if (k === "r" && n > 7) throw Error("Geçersiz yazmaç");
      return k === "a" ? n + 256 * read() : n;
    });
    const r = this.r,
      x = r[a],
      y = r[b];
    const set = (v: number, c = false, o = false) => {
      this.zero = (v & 255) === 0;
      this.negative = !!(v & 128);
      this.carry = c;
      this.overflow = o;
      if (op !== "CMP") r[a] = v;
    };
    this.last = hex(start, 4) + "  " + op;
    this.ticks++;
    switch (op) {
      case "HALT":
        this.halted = true;
        break;
      case "MOV":
        r[a] = b;
        break;
      case "COPY":
        r[a] = y;
        break;
      case "INC":
      case "ADD": {
        const z = alu(x, op === "INC" ? 1 : y);
        set(z.value, z.carry, z.overflow);
        break;
      }
      case "DEC":
      case "SUB":
      case "CMP": {
        const d = op === "DEC" ? 1 : y;
        set(x - d, x < d, !!((x ^ d) & (x ^ (x - d)) & 128));
        break;
      }
      case "AND":
        set(x & y);
        break;
      case "OR":
        set(x | y);
        break;
      case "XOR":
        set(x ^ y);
        break;
      case "SHL":
        set(x << 1, !!(x & 128));
        break;
      case "SHR":
        set(x >> 1, !!(x & 1));
        break;
      case "LOAD":
        r[a] = this.mem[b];
        this.address = b;
        break;
      case "STORE":
        this.mem[a] = y;
        this.address = a;
        if (a === 65535) this.out += String.fromCharCode(y);
        break;
      case "JMP":
        this.pc = a;
        break;
      case "JZ":
        if (this.zero) this.pc = a;
        break;
      case "JNZ":
        if (!this.zero) this.pc = a;
        break;
      case "INT":
      case "CALL":
        push(this.pc >> 8);
        push(this.pc);
        this.pc = a;
        break;
      case "RET":
        this.pc = pop() + 256 * pop();
        break;
      case "PUSH":
        push(x);
        break;
      case "POP":
        r[a] = pop();
        break;
      case "OUT":
        this.out += String(x) + " ";
        break;
    }
  }
  run(n = 10000) {
    while (n-- > 0 && !this.halted) this.step();
  }
}
export const sample =
  "MOV R0, 5\nMOV R1, 3\nADD R0, R1\nSTORE [0x2000], R0\nOUT R0\nHALT";
