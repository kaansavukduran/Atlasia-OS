/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { chronology } from "../src/chronology";
import { storyIds, stories, phrases } from "../src/child/stories";

describe("İlk adımlar", () => {
  it("sırayı korur ve seçilen derslerin tümünde bağımsız bir deneme sunar", () => {
    expect(storyIds).toEqual(chronology.filter((k) => storyIds.includes(k)));
    expect(storyIds[0]).toBe(388);
    expect(storyIds.at(-1)).toBe(469);
    for (const id of storyIds) {
      const steps = stories[id].steps;
      expect(steps.length).toBeGreaterThan(4);
      expect(
        steps.some((s) => s.solo && s.targets.length > 1),
        String(id),
      ).toBe(true);
      steps.forEach((step, i) => {
        const key = id + "-" + i;
        expect(step.art, key).not.toMatch(
          /undefined|Infinity|NaN|<script|href="/,
        );
        expect(
          step.targets.some((t) => !t.miss),
          key,
        ).toBe(id === 469 || i < steps.length - 1);
        for (const t of step.targets) {
          expect(t.label.trim().length, key).toBeGreaterThan(0);
          expect(Math.min(t.x, t.y, 600 - t.x, 320 - t.y), key).toBeGreaterThan(
            0,
          );
          expect(Math.min(t.width, t.height), key).toBeGreaterThanOrEqual(86);
          for (const other of step.targets) {
            if (t === other) continue;
            expect(
              Math.abs(t.x - other.x) >= other.width / 2 ||
                Math.abs(t.y - other.y) >= other.height / 2,
              key,
            ).toBe(true);
          }
        }
      });
    }
  });
  it("her yönergeyi ve yanlış seçim açıklamasını yerel sesle eşleştirir", () => {
    for (const id of storyIds) {
      const lines = phrases(id);
      const sounds = JSON.parse(
        readFileSync("public/ilk-adim/" + id + ".json", "utf8"),
      );
      expect(Object.keys(sounds)).toEqual(lines);
      for (const line of lines) {
        expect(line.trim(), String(id)).not.toBe("");
        expect(line.length, line).toBeLessThanOrEqual(80);
        const file = Buffer.from(sounds[line], "base64");
        expect(file.subarray(0, 3).toString()).toBe("ID3");
        expect(file.length).toBeGreaterThan(1000);
      }
    }
  });
});
