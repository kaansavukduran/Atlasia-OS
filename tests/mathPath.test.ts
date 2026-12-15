/// <reference types="node" />
import { test, expect } from "vitest";
import { createHash } from "node:crypto";
import { statSync } from "node:fs";
import { byId, byTime, byLearning, groups, prepare } from "../src/math/catalog";
import { mathClip, narration, orderAnswers } from "../src/math/audio";
import { readMath, defaultMath } from "../src/math/progress";
import { lessons } from "../src/lessons";
const topic = (id: string) => byId.get(id)!;
test("tarih sırası eserleri, öğrenme sırası ön bilgileri izler", () => {
  expect(byId.size).toBe(180);
  expect(byId.size).toBe(byTime.length);
  expect(new Set(byLearning)).toEqual(new Set(byTime));
  expect(byTime[0].id).toBe("ilk-es");
  expect(byTime.at(-1)?.year).toBe(2026);
  expect(byLearning.at(-1)?.id).toBe("first-proof");
  expect(byLearning.slice(0, 10)).toEqual(byTime.slice(0, 10));
  for (const [i, t] of byTime.entries()) {
    expect(t.id).toMatch(/^[a-z0-9-]+$/);
    if (i) expect(t.year).toBeGreaterThanOrEqual(byTime[i - 1].year);
    for (const entry of prepare(t)) {
      expect(byLearning.indexOf(entry), t.id).toBeLessThan(
        byLearning.indexOf(t),
      );
    }
  }
  expect(prepare(topic("cebir-logaritma"))).toContain(topic("us"));
  expect(prepare(topic("riemann"))).toContain(topic("cebir-karmasik"));
  expect(prepare(topic("p-np"))).toContain(topic("cs-karmasiklik"));
});
test("her konu açıklama, kaynak, örnek ve yeni bir soru içerir", () => {
  const questions = new Set<string>();
  for (const t of byTime) {
    expect(t.worked.length, t.id).toBeGreaterThanOrEqual(2);
    expect(t.sources.length, t.id).toBeGreaterThan(0);
    for (const [name, url] of t.sources) {
      expect(name.trim()).toBeTruthy();
      expect(new URL(url).protocol).toBe("https:");
    }
    for (const s of [
      t.title,
      t.when,
      t.history,
      t.ask,
      t.idea,
      ...t.worked,
      t.lab.try,
      t.lab.knob,
      t.uses,
      ...t.quiz,
    ])
      expect(s.trim().length, t.id).toBeGreaterThan(0);
    expect(new Set(t.quiz.slice(1, 4)).size, t.id).toBe(3);
    expect(orderAnswers(t).sort()).toEqual([1, 2, 3]);
    questions.add(t.quiz[0]);
    if (t.link !== undefined) expect(lessons[t.link], t.id).toBeDefined();
  }
  expect(questions.size).toBe(byTime.length);
});
test("bütün deney değerleri sayısal olarak tanımlı ve gerçek çizimi değiştiriyor", () => {
  for (const { id, lab } of byTime) {
    expect(
      lab.start >= lab.min && lab.start <= lab.max && lab.min < lab.max,
      id,
    ).toBe(true);
    const visuals = new Set<string>();
    for (let n = lab.min; n <= lab.max; n++) {
      const { result, why, art } = lab.run(n);
      expect(result && why && art, id).toBeTruthy();
      expect(result + why + art, id + " " + n).not.toMatch(
        /NaN|Infinity|undefined|<script|onload=/,
      );
      visuals.add(art);
    }
    expect(visuals.size, id).toBeGreaterThan(1);
  }
});
test("açık problemler, bağımsızlık ve tarihli çözümler ayrıdır", () => {
  const problems = groups.at(-1)!.topics;
  expect(problems.length).toBe(16);
  for (const t of problems)
    expect(t.events?.length, t.id).toBeGreaterThanOrEqual(2);
  for (const id of [
    "p-np",
    "riemann",
    "hodge",
    "birch-swinnerton-dyer",
    "navier-stokes",
    "yang-mills",
  ])
    expect(topic(id).status, id).toBe("Açık");
  for (const [id, year] of [
    ["fermat", "1995"],
    ["poincare", "2003"],
    ["dort-renk", "1976"],
    ["hilbert-on", "1970"],
  ]) {
    expect(topic(id).status).toBe("Çözüldü");
    expect(topic(id).events?.flat().join(" ")).toContain(year);
  }
  expect(topic("sureklilik-hipotezi").status).toBe("Bağımsız");
});
test("örneklerde tam üs, bileşik sayı, makine çıktısı ve karşı örnek", () => {
  expect(topic("cebir-logaritma").lab.run(32).result).toBe("log₂(32) = 5");
  expect(topic("cebir-logaritma").lab.run(9).result).toContain("3,17");
  expect(topic("entropi").lab.run(50).result).toBe("H = 1 bit");
  expect(topic("asal-ispati").lab.run(6).why).toContain("59 × 509");
  expect(topic("first-proof").lab.run(40).why).toContain("41 × 41");
  expect(topic("p-np").lab.run(12).result).toContain("13 · Evet");
  expect(topic("riemann").lab.run(1).result).toContain("14,134725");
  for (let i = 0; i <= 15; i++)
    expect(topic("cs-makine-dili").lab.run(i).result).toBe(
      "MOV R0, " + i + " → çıktı " + i,
    );
});
test("eski kayıtlar ve tanımsız deney değerleri çalışmayı bozamaz", () => {
  expect(readMath()).toEqual(defaultMath());
  expect(readMath({ id: "missing", active: true, stage: 3 })).toEqual(
    defaultMath(),
  );
  const p = readMath({
    id: "ilk-es",
    stage: 200,
    passed: ["riemann", "riemann", "x"],
    values: { "ilk-es": 4, "p-np": 123456, unknown: 1 },
  });
  expect(p.values).toEqual({ "ilk-es": 4 });
  expect(p.passed).toEqual(["riemann"]);
  expect(p.stage).toBe(0);
});
test("ilk on konunun ses dosyaları ve okunan soru sırası metinlerle eşleşir", () => {
  const text: Record<string, string> = {};
  for (const t of byTime.slice(0, 10))
    for (let n = 0; n < 6; n++) {
      const stage = Math.min(3, n),
        answer = n - stage;
      const name = mathClip(t, stage, answer)!.split("/").at(-1)!;
      expect(statSync("public/sayma/" + name).size).toBeGreaterThan(1000);
      text[name] = narration(t, stage, answer);
    }
  expect(Object.keys(text).length).toBe(60);
  expect(createHash("sha256").update(JSON.stringify(text)).digest("hex")).toBe(
    "4f92c1758d59ed690e4ef9a6f10e9f20e6644d14ca422057ead150c9899a67a1",
  );
});
