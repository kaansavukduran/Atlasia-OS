import { it, expect } from "vitest";
import program from "../src/study.json";
import { lessons } from "../src/lessons";
it("19 yazılım konusu, 61 tekil ders ve akademik bağlantılar", () => {
  expect(program.map((section) => section.length)).toEqual([19, 10, 17]);
  expect(new Set(program[0].flatMap((row) => row.ids)).size).toBe(61);
  for (const row of program.flat()) {
    for (const id of row.ids) expect(lessons[id]).toBeDefined();
    expect(row.sources.length).toBeGreaterThan(0);
    for (const [, url] of row.sources)
      expect(new URL(url).protocol).toBe("https:");
  }
  expect(program[0][11].sources.some(([, u]) => u.includes("youtube"))).toBe(
    false,
  );
});
