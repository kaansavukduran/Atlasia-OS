import { CPU, assemble } from "./machine";
export const hello =
  'let a = 5\nlet b = 3\nlet sonuc = a + b * 2\nprint(sonuc)\nprint("Merhaba Dünya!")';
// R0 holds results, R1/R2 scratch values, R3 zero, and R4 the current argument.
export function compileAtlas(code: string) {
  if (code.length > 4096) throw Error("Kaynak için 4096 karakter sınırı var.");
  const output: string[] = [],
    variables = new Map<string, number>(),
    tokens: string[] = [],
    tree: string[] = [],
    blocks: string[] = [];
  const functions = new Map<string, string>();
  const reserved = ["fn", "let", "if", "end", "print", "while"];
  const valid = (s: string) =>
    /^[a-zA-Z_]\w*$/.test(s) && !reserved.includes(s);
  let index = 0;
  const emit = (...args: string[]) => output.push(...args);
  for (const [i, raw] of code.split("\n").entries()) {
    const line = raw.trim();
    if (!line) continue;
    const fail = (msg: string): never => {
      throw Error("Satır " + (i + 1) + " · " + msg);
    };
    const words = line.match(/"[^"]*"|[a-zA-Z_]\w*|\d+|[^\s]/g) ?? [];
    tokens.push(...words);
    let pos = 0;
    const take = () => words[pos++] ?? "";
    const expect = (t: string) => {
      if (take() !== t) fail(t + " bekleniyordu.");
    };
    let parameter = "";
    const atom = (): string => {
      const name = take();
      if (name === "(") {
        const v = expr();
        expect(")");
        return v;
      }
      if (functions.has(name)) {
        expect("(");
        const value = expr();
        expect(")");
        emit("PUSH R4", "COPY R4, R0", "CALL " + functions.get(name), "POP R4");
        return name + "(" + value + ")";
      }
      if (name && name === parameter) {
        emit("COPY R0, R4");
        return name;
      }
      if (/^\d+$/.test(name)) {
        if (+name > 255) fail("0 ile 255 arasında bir sayı yaz.");
        emit("MOV R0, " + name);
      } else if (variables.has(name))
        emit("LOAD R0, [" + variables.get(name) + "]");
      else fail("Tanımsız değer " + name);
      return name;
    };
    const expr = (prec = 0): string => {
      let left = atom();
      while (true) {
        const op = words[pos],
          priority = op === "*" ? 2 : op === "+" || op === "-" ? 1 : 0;
        if (priority <= prec) return left;
        pos++;
        emit("PUSH R0");
        const right = expr(priority);
        left = "(" + op + " " + left + " " + right + ")";
        emit("COPY R1, R0", "POP R0");
        if (op === "*") {
          const tag = "M" + index++;
          emit(
            "MOV R2, 0",
            tag + ": CMP R1, R3",
            "JZ " + tag + "E",
            "ADD R2, R0",
            "DEC R1",
            "JMP " + tag,
            tag + "E: COPY R0, R2",
          );
        } else emit((op === "+" ? "ADD" : "SUB") + " R0, R1");
      }
    };
    const head = take();
    if (head === "fn") {
      const name = take();
      if (
        blocks.length ||
        !valid(name) ||
        functions.has(name) ||
        variables.has(name)
      )
        fail("Üst düzeyde benzersiz fonksiyon adı kullan.");
      expect("(");
      parameter = take();
      expect(")");
      expect("=");
      if (!valid(parameter) || functions.has(parameter))
        fail("Geçersiz parametre.");
      const tag = "F" + index++;
      emit("JMP " + tag + "E", tag + ": NOP");
      tree.push(name + "(" + parameter + ") ← " + expr());
      emit("RET", tag + "E: NOP");
      functions.set(name, tag);
    } else if (head === "print") {
      expect("(");
      if (words[pos]?.startsWith('"')) {
        const str = take().slice(1, -1);
        tree.push("print " + str);
        for (const ch of str) {
          if (ch.charCodeAt(0) > 255)
            fail("Ekran bu karakteri desteklemiyor · " + ch);
          emit("MOV R0, " + ch.charCodeAt(0), "STORE [65535], R0");
        }
      } else {
        tree.push("print " + expr());
        emit("OUT R0");
      }
      expect(")");
    } else if (head === "if" || head === "while") {
      const tag = (head === "if" ? "I" : "W") + index++;
      blocks.push(tag);
      emit(tag + ": NOP");
      tree.push(head + " " + expr());
      emit("CMP R0, R3", "JZ " + tag + "E");
    } else if (head === "end") {
      const tag = blocks.pop() ?? fail("Açık blok bulunamadı.");
      if (tag.startsWith("W")) emit("JMP " + tag);
      emit(tag + "E: NOP");
      tree.push("end");
    } else {
      const name = head === "let" ? take() : head;
      if (!valid(name) || functions.has(name)) fail("Geçersiz ad " + name);
      if (head !== "let" && !variables.has(name))
        fail("Önce let ile tanımla · " + name);
      if (head === "let" && variables.has(name))
        fail("Ad zaten kullanılıyor · " + name);
      expect("=");
      tree.push(name + " ← " + expr());
      if (!variables.has(name)) variables.set(name, 32768 + variables.size);
      emit("STORE [" + variables.get(name) + "], R0");
    }
    if (pos !== words.length) fail("Beklenmeyen ifade " + words[pos]);
  }
  if (blocks.length) throw Error("Eksik end");
  emit("HALT");
  const asm = output.join("\n"),
    program = assemble(asm);
  if (program.bytes.length >= 32768)
    throw Error("Program veri bölgesine sığmıyor.");
  return { asm, tree, tokens, program };
}
export function execute(code: string) {
  const result = compileAtlas(code),
    cpu = new CPU(result.program);
  cpu.run();
  return { ...result, cpu };
}
