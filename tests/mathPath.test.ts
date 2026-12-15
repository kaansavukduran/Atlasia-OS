/// <reference types="node" />
import { test, expect } from "vitest";
import { createHash } from "node:crypto";
import { statSync } from "node:fs";
import { byId, byTime, byLearning, groups, prepare } from "../src/math/catalog";
import { mathClip, narration, voiceParts } from "../src/math/audio";
import { readMath, defaultMath } from "../src/math/progress";
import { explainTerms, termIndex } from "../src/math/vocabulary";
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
test("her konuda kaynak, örnek, sözlük ve deneye bağlı üç adım var", () => {
  const notes = new Set<string>();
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
      ...t.terms.flat(),
    ])
      expect(s.trim().length, t.id).toBeGreaterThan(0);
    expect(t.terms.length, t.id).toBeGreaterThanOrEqual(2);
    expect(t.explore.length, t.id).toBe(3);
    for (const [i, [value, note]] of t.explore.entries()) {
      expect(
        Number.isSafeInteger(value) && value >= t.lab.min && value <= t.lab.max,
        t.id,
      ).toBe(true);
      if (i > 0) expect(value, t.id).not.toBe(t.explore[i - 1][0]);
      expect(note.trim().length, t.id).toBeGreaterThan(15);
      expect(note.length, t.id).toBeLessThanOrEqual(135);
      expect(t.lab.run(value).art, t.id).toContain("<");
      expect(narration(t, 2, i)).toBe(note);
      notes.add(note);
    }
    if (t.link !== undefined) expect(lessons[t.link], t.id).toBeDefined();
  }
  expect(notes.size).toBe(3 * byTime.length);
});
test("kavram bağlantıları sözcükleri bölmez, metin içindeki işaretleri aynen gösterir", () => {
  const mark = explainTerms(topic("ilk-es"));
  expect(mark("Kâseler")).toBe("Kâseler");
  expect(mark("kâse ve kâse")).toMatch(
    /data-m="concept-0".*>kâse<\/button> ve kâse$/,
  );
  expect(mark("Kâse <a> & 2")).toBe("Kâse &lt;a&gt; &amp; 2");
  expect(
    explainTerms(topic("p-np"))("P ile NP").match(/class="term-link"/g),
  ).toHaveLength(2);
  expect(termIndex(topic("ilk-es"))).toContain("Kâse bowl");
  for (const t of byTime) {
    for (const [word, , en] of t.terms)
      expect(en.trim(), t.id + " " + word).toBeTruthy();
  }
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
test("5.0 serbest deneyi ve eski kayıtlar korunur, aynı geçiş tekrar uygulanmaz", () => {
  const raw = {
    id: "ilk-es",
    active: true,
    stage: 2,
    values: { "ilk-es": 3 },
    passed: ["ilk-es"],
  };
  const up = readMath(raw);
  expect(up.stage).toBe(3);
  expect(up.passed).toEqual(raw.passed);
  expect(readMath(up)).toEqual(up);
  expect(readMath({ ...raw, stage: 3 }).stage).toBe(2);
  const saved = readMath({
    ...up,
    walks: { "ilk-es": 2, x: 1, riemann: 3 },
    kept: { "ilk-es": 1, x: 1, riemann: 0 },
  });
  expect(saved.walks).toEqual({ "ilk-es": 2 });
  expect(saved.kept).toEqual({ "ilk-es": 1 });
  expect(saved.values).toEqual({ "ilk-es": 3 });
  expect(readMath(saved)).toEqual(saved);
});
test("ilk on konunun ses dosyaları ve adımların anlatımı metinlerle eşleşir", () => {
  const text: Record<string, string> = {};
  for (const t of byTime.slice(0, 10))
    for (const [stage, frame] of voiceParts(t)) {
      const name = mathClip(t, stage, frame)!.split("/").at(-1)!;
      expect(statSync("public/sayma/" + name).size).toBeGreaterThan(1000);
      text[name] = narration(t, stage, frame);
    }
  expect(Object.keys(text).length).toBe(147);
  expect(createHash("sha256").update(JSON.stringify(text)).digest("hex")).toBe(
    "a2d2011279c325a56f29104d52bbf5ffecada8eb90c4b6a76cfb09d8855e230c",
  );
});
