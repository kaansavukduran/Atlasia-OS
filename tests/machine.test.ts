import { it, expect } from "vitest";
import { alu, assemble, CPU } from "../src/machine";
it("her iki bayt için toplama ve taşıma", () => {
  for (let a = 0; a < 256; a++)
    for (let b = 0; b < 256; b++) {
      let r = alu(a, b);
      if (r.value !== (a + b) % 256 || r.carry !== a + b > 255)
        throw Error([a, b].join());
    }
});
it("ileri etiket, alt program ve bellek", () => {
  const c = new CPU(
    assemble(
      "MOV R0, 255\nCALL art\nSTORE [0x2000],R0\nHALT\nart: INC R0\nRET",
    ),
  );
  c.run();
  expect(c.mem[8192]).toBe(0);
  expect(c.carry).toBe(true);
  expect(c.halted).toBe(true);
});
it("hatalı komutlar", () => {
  for (let line of [
    "MOV R0,256",
    "ADD R8,R7",
    "JMP yok",
    "MOV R2,",
    "xxx",
    "a: a:",
  ])
    expect(() => assemble(line)).toThrow();
});
import { lessons } from "../src/lessons";
it("120 dersin örnekleri", () => {
  expect(lessons.length).toBe(120);
  for (const l of lessons) {
    expect(l.task).toBeTruthy();
    if (l.lab === "cpu") {
      const c = new CPU(assemble(l.initial));
      c.run();
      expect(c.halted, l.title).toBe(true);
    }
  }
});
import { execute, hello } from "../src/atlas";
it("Atlas kodunu derleyip Atlas-8 üzerinde yürütür", () => {
  expect(execute(hello).cpu.out).toBe("11 Merhaba Dünya!");
  expect(execute("let a = 3\nwhile a\nprint(a)\na = a - 1\nend").cpu.out).toBe(
    "3 2 1 ",
  );
  expect(execute("print((5+3)*2)").cpu.out).toBe("16 ");
  expect(execute("print(255+1)").cpu.out).toBe("0 ");
  expect(() => execute("print(x)")).toThrow();
});
import { experiment, experiments } from "../src/experiments";
it("15 aşama ve ileri deneylerin başlangıç verileri", () => {
  expect(new Set(lessons.map((l) => l.stage)).size).toBe(15);
  expect(new Set(lessons.map((l) => l.lab)).size).toBe(24);
  for (const l of lessons)
    if (experiments[l.lab])
      expect(experiment(l.lab, l.initial).length, l.title).toBeGreaterThan(0);
});
it("COBOL, Make, Linux, derleyici ve kabuk çıktıları", () => {
  expect(experiment("cobol", "0012345 2").at(-1)?.body).toBe("123,45 TL");
  expect(
    experiment("make", "math.h").filter((f) => f.body.includes("cc ")),
  ).toHaveLength(3);
  expect(experiment("scheduler", "4 8 8").at(-1)?.values?.join("")).toBe(
    "AAAABBBBAAAABBBB",
  );
  expect(experiment("os", lessons.at(-1)!.initial).at(-1)?.body).toContain(
    "3 2 1 Merhaba Dünya!",
  );
});
import { Kernel, AtlasFS } from "../src/kernel";
it("Atlas-32 korumalı bölümler, zamanlama ve kabuk", () => {
  const k = new Kernel();
  k.shell("yaz a.at print(255 + 1)");
  k.shell("atlasc a.at");
  expect(k.shell("./a")).toBe("256 ");
  k.shell("atlasc say.at");
  k.shell("dilim 1");
  k.spawn("say");
  k.spawn("say");
  expect(k.queue[0].base).not.toBe(k.queue[1].base);
  expect(k.run(1000)).toBe("4 4 3 3 2 2 1 1 ");
  expect(k.queue.length).toBe(0);
  expect(k.mode).toBe("çekirdek");
  k.shell("atlasc merhaba.at");
  expect(k.shell("./merhaba")).toBe("11 Merhaba Dünya!");
  const fs = new AtlasFS(Object.fromEntries(k.disk.files));
  expect(fs.read("a.at")).toBe("print(255 + 1)");
});
import { adder, signals } from "../src/circuit";
it("dokuz NAND ile tam toplayıcı", () => {
  for (let i = 0; i < 8; i++) {
    const a = i & 1,
      b = (i >> 1) & 1,
      c = i >> 2;
    const d = signals(adder, a, b, c);
    expect(d[10] + 2 * d[11]).toBe(a + b + c);
  }
});
