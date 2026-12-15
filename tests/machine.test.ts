import { period } from "../src/dates";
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
it("489 dersin örnekleri", () => {
  expect(lessons.length).toBe(489);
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
it("21 aşama ve ileri deneylerin başlangıç verileri", () => {
  expect(new Set(lessons.map((l) => l.stage)).size).toBe(21);
  expect(new Set(lessons.slice(0, 360).map((l) => l.lab)).size).toBe(24);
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
  expect(experiment("os", lessons[119].initial).at(-1)?.body).toContain(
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
import { order, stages } from "../src/lessons";
it("Eski 90 modülün okuma sırası ve tüm ders adresleri", () => {
  const sizes = [
    24, 24, 24, 32, 24, 20, 16, 28, 28, 20, 32, 24, 16, 20, 28, 12, 16, 12, 38,
    32, 19,
  ];
  expect(new Set(order).size).toBe(489);
  expect(
    new Set(lessons.slice(0, 360).map((l) => l.stage + ":" + l.module)).size,
  ).toBe(90);
  for (let i = 0; i < stages.length; i++) {
    const stage = order.map((j) => lessons[j]).filter((l) => l.stage === i);
    expect(stage.map((l) => l.j)).toEqual(
      Array.from({ length: sizes[i] }, (_, j) => j),
    );
    for (const l of stage) expect(l.intro, l.title).toBeTruthy();
  }
});
import { terms } from "../src/resources";
it("sözlük başlıkları ve içerikleri", () => {
  expect(terms.length).toBeGreaterThanOrEqual(500);
  expect(new Set(terms.map((x) => x[0])).size).toBe(terms.length);
  for (const [key, body] of terms) expect(body, key).toBeTruthy();
});
import { projects } from "../src/projects";
it("her proje için geçerli ders", () => {
  expect(projects.length).toBe(15);
  for (const [i, p] of projects.entries()) {
    expect(p.length).toBe(4);
    const [stage, module, step] = p[3].split("/").slice(2).map(Number);
    expect(stage).toBe(i + 1);
    expect(
      lessons.some((l) => l.stage === i && l.j === (module - 1) * 4 + step - 1),
    ).toBe(true);
  }
});
it("Atlas fonksiyonları iç içe çağrılarda parametreyi korur", () => {
  const code = "fn kare(x) = x*x\nfn art(x) = kare(x+1)+x\nprint(art(3))";
  expect(execute(code).cpu.out).toBe("19 ");
  const k = new Kernel();
  k.disk.write("fn.at", code);
  k.shell("atlasc fn.at");
  expect(k.shell("./fn")).toBe("19 ");
});
import { chronology, eras } from "../src/chronology";
it("kronolojik yol her derse bir kere uğrar", () => {
  expect([...chronology].sort((a, b) => a - b)).toEqual(
    lessons.map((_, i) => i),
  );
  const years = eras.map((e) => period(e[0]).start);
  expect(years).toEqual([...years].sort((a, b) => a - b));
  const milestones = [
    2, 44, 84, 86, 171, 72, 96, 98, 100, 102, 108, 103, 115, 359,
  ];
  expect(chronology.filter((x) => milestones.includes(x))).toEqual(milestones);
});
