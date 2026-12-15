import { expect, it } from "vitest";
import {
  flight,
  fly,
  intro,
  flightPhrases,
  type Flight,
} from "../src/child/flight";

const start: Flight = { program: [], ran: -1 };
const enter = (a: number[]) => a.reduce(fly, start);
const run = (f: Flight) => {
  const running = fly(f, 0);
  expect(running.ran).toBe(0);
  let frame = running;
  for (const n of [1, 2, 3]) {
    expect(flight(frame).targets).not.toHaveLength(0);
    expect(fly(frame, 0)).toEqual(frame);
    frame = fly(frame, -1);
    expect(frame.ran).toBe(n);
  }
  return frame;
};

it("okları tek tek öğretir ve üçgeni birlikte dener", () => {
  expect(intro.length).toBeGreaterThanOrEqual(4);
  expect(intro.every((s) => s.targets.some((t) => !t.miss))).toBe(true);
  expect(intro.some((s) => s.targets.some((t) => t.label === "Çalıştır"))).toBe(
    true,
  );
  expect(flight(start).targets).toHaveLength(2);
  expect(fly(start, -1)).toEqual(start);
  expect(fly(start, 99)).toEqual(start);
});

it("iki sağ ve bir yukarının üç farklı sırasıyla elmaya ulaşır", () => {
  const wins: number[][] = [];
  for (let n = 0; n < 8; n++) {
    const program = [(n >> 2) & 1, (n >> 1) & 1, n & 1];
    const draft = enter(program);
    expect(draft).toEqual({ program, ran: -1 });
    const end = run(draft);
    expect(fly(end, -1)).toEqual(end);
    if (flight(end).targets.length === 0) {
      wins.push(program);
      continue;
    }
    // Sınırı aşan ilk ok çevrilince, üç yukarı oku verilen en zor
    // örnekte bile en fazla iki düzeltmeyle elmaya ulaşılır.
    let corrected = end;
    for (let k = 0; k < 2 && flight(corrected).targets.length; k++) {
      const fixed = fly(corrected, 0);
      expect(fixed.ran).toBe(-1);
      expect(
        fixed.program.filter((d, i) => d !== corrected.program[i]),
      ).toHaveLength(1);
      corrected = run(fixed);
    }
    expect(flight(corrected).targets).toHaveLength(0);
  }
  expect(wins).toEqual([
    [0, 0, 1],
    [0, 1, 0],
    [1, 0, 0],
  ]);
});

it("son oku geri alır, istediğin oku değiştirir ve eski denemeyi korur", () => {
  const prior = enter([1, 0, 0]);
  const shorter = fly(prior, 1);
  expect(shorter.program).toEqual([1, 0]);
  expect(fly(shorter, 2).program).toEqual([1]);
  expect(fly(fly(shorter, 2), 2)).toEqual(start);
  expect(fly(prior, 3).program).toEqual([1, 1, 0]);
  expect(prior.program).toEqual([1, 0, 0]);
});

it("her seçim ve uçuş anı çizim alanına sığar ve ses sözlüğünde yer alır", () => {
  const states: Flight[] = [start];
  for (let i = 0; i < states.length; i++) {
    const state = states[i];
    if (state.program.length < 3) states.push(fly(state, 0), fly(state, 1));
    else if (state.ran < 3) states.push(fly(state, state.ran < 0 ? 0 : -1));
  }
  for (const s of states.map(flight)) {
    expect(flightPhrases).toContain(s.say);
    for (const t of s.targets)
      if (t.miss) expect(flightPhrases).toContain(t.miss);
  }
  for (const s of [...intro, ...states.map(flight)]) {
    expect(s.art).not.toMatch(/NaN|undefined|Infinity|<text/);
    for (const t of s.targets) {
      expect(t.x - t.width / 2).toBeGreaterThanOrEqual(0);
      expect(t.x + t.width / 2).toBeLessThanOrEqual(600);
      expect(t.y - t.height / 2).toBeGreaterThanOrEqual(0);
      expect(t.y + t.height / 2).toBeLessThanOrEqual(320);
    }
  }
});
