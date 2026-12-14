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
it("72 dersin örnekleri", () => {
  expect(lessons.length).toBe(72);
  for (const l of lessons) {
    expect(l.task).toBeTruthy();
    if (l.lab === "cpu") {
      const c = new CPU(assemble(l.initial));
      c.run();
      expect(c.halted, l.title).toBe(true);
    }
  }
});
