/// <reference types="node" />
import { expect, it } from "vitest";
import { lessons, order, route } from "../src/lessons";
import { chronology, eras } from "../src/chronology";
import { teaching, references } from "../src/teaching";
import { lexicon } from "../src/lexicon";
it("iki sıra, tek kimlik, eski bağlantılar", () => {
  const ids = Array.from({ length: 489 }, (_, i) => i);
  for (const list of [order, chronology])
    expect([...list].sort((a, b) => a - b)).toEqual(ids);
  expect(new Set(ids.map(route)).size).toBe(489);
  expect(route(2)).toBe("#/ders/01/01/03");
  expect(route(88)).toBe("#/ders/08/01/01");
  expect(chronology.slice(0, 12)).toEqual(ids.slice(388, 400));
  expect(chronology.filter((id) => id < 388).slice(0, 13)).toEqual([
    ...ids.slice(360, 372),
    2,
  ]);
  expect(chronology.at(-1)).toBe(359);
  expect(chronology.indexOf(387)).toBeLessThan(chronology.indexOf(115));
  expect(chronology.indexOf(385)).toBeLessThan(chronology.indexOf(384));
  expect(order[0]).toBe(0);
  expect(eras.flatMap((e) => [...e[3]])).toEqual(chronology);
});
it("her dersin açıklaması, deney adımları, teknik incelemesi ve kaynağı var", () => {
  for (const key of ["problem", "walk", "depth"] as const)
    expect(new Set(teaching.map((x) => x[key])).size, key).toBe(489);
  lessons.forEach((l, i) => {
    const t = teaching[i];
    for (const field of [t.problem, t.walk, t.depth, t.bridge])
      expect(field?.trim(), l.title).toBeTruthy();
    expect(
      [l.intro, l.detail, l.extra, l.task, t.problem, t.walk, t.depth, t.bridge]
        .join(" ")
        .trim()
        .split(/\s+/).length,
      l.title,
    ).toBeGreaterThanOrEqual(100);
    expect(references(i)[0][1], l.title).toMatch(/^https:\/\//);
  });
});
it("sözlük iki dilde, örneklerle derslere bağlı", () => {
  expect(lexicon.length).toBeGreaterThanOrEqual(501);
  for (const term of lexicon) {
    for (const text of [term.tr, term.en, term.example, term.definition])
      expect(text?.trim(), term.name).toBeTruthy();
    expect(lessons[term.lesson], term.name).toBeDefined();
  }
});
import { machines, usage } from "../src/museum";
import { history } from "../src/resources";
import { annotation } from "../src/dictionary";
it("tarihsel kaynaklar ve bellek hesabı", () => {
  expect(machines.length).toBe(23);
  expect(usage(32, 32)).toEqual({
    babyWords: 32,
    bytes: 128,
    spare: 0,
    atlasSpare: 65408,
  });
  expect(usage(33, 8).spare).toBe(-1);
  for (const m of machines) {
    expect(m.url).toMatch(/^https:\/\//);
    expect(lessons[m.lab]).toBeDefined();
  }
  for (const entry of history)
    expect(lessons[Number(entry[3])], entry[1]).toBeDefined();
});
it("günlük konuşmadaki sözcükleri ilgisiz komutlara bağlamaz", () => {
  expect(annotation(360)("onluk paketleri karşılaştır")).not.toContain(
    "<button",
  );
  expect(annotation(3)("okula kadar git")).not.toContain("<button");
  expect(annotation(108)("Git")).toContain("<button");
  expect(annotation(360)("eldeyi")).toContain("<button");
});

// SHA-256 of the 360 original hash routes in permanent ID order at d0551a2.
import { createHash } from "node:crypto";
it("tüm v1 ders adresleri ve sıra numaraları korunur", () => {
  const oldRoutes = Array.from({ length: 360 }, (_, i) => route(i)).join("\n");
  expect(createHash("sha256").update(oldRoutes).digest("hex")).toBe(
    "eb2a0e7045f21b2acb4a980d69c82409b404f96425b57bdae157d897103d48bc",
  );
  expect(new Set(lessons.map((l) => l.lab)).size).toBe(150);
});

import { visits, related, scenes } from "../src/journey";
import { period } from "../src/dates";
it("2.0 ders sırası ve 388 kalıcı bağlantı", () => {
  const paths = chronology
    .filter((id) => id < 388)
    .map(route)
    .join("\n");
  expect(createHash("sha256").update(paths).digest("hex")).toBe(
    "260eca25cc06fc235c19c0adcdb7eb7b05df202cdc47e4c9a52b9ba59f3eb474",
  );
});
it("kaynaklar, kronoloji ve etkinlikler aynı dersleri açar", () => {
  expect(visits).toHaveLength(90);
  expect(Object.keys(scenes)).toHaveLength(111);
  for (const row of visits) {
    expect(period(row.year).start).toBeLessThanOrEqual(period(row.year).end);
    for (const [label, url] of row.sources) {
      expect(label).toBeTruthy();
      expect(new URL(url).protocol).toBe("https:");
    }
    for (const k of row.ids) {
      expect(scenes[k]).toBeDefined();
      expect(
        scenes[k].render(scenes[k].initial).controls.length,
      ).toBeGreaterThan(0);
      for (const other of related[k] ?? [])
        expect(lessons[other]).toBeDefined();
    }
  }
  expect(chronology.slice(12, 15)).toEqual([400, 401, 402]);
  expect(period("MÖ 1900–1600").start).toBe(-1900);
  expect(chronology.at(-1)).toBe(359);
});
