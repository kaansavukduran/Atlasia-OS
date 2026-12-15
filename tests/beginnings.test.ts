/// <reference types="node" />
import { localClip, speak, hush } from "../src/narrate";
import { createHash } from "node:crypto";
import { readdirSync, statSync } from "node:fs";
import { describe, expect, it, vi, afterEach } from "vitest";
import { beginnings, firstTexts } from "../src/beginnings";
import type { Activity } from "../src/play";

function run(i: number, ...moves: number[]) {
  const a = beginnings[i - 1];
  let v = a.initial;
  for (const m of moves) v = a.render(v).controls[m].next;
  return { v, ...a.render(v) };
}

function reachable(a: Activity) {
  const texts = new Set([a.prompt]);
  const todo = [a.initial],
    seen = new Set<string>();
  for (const v of todo) {
    const k = v.join(",");
    if (seen.has(k)) continue;
    seen.add(k);
    expect(v.length).toBeLessThanOrEqual(128);
    expect(v.every((x) => Number.isFinite(x) && Math.abs(x) <= 1e8)).toBe(true);
    const { art, controls, step, speak } = a.render(v);
    expect(art).not.toMatch(/undefined|NaN|Infinity/);
    expect(speak).toBeTruthy();
    texts.add(speak!);
    expect(
      [...art.matchAll(/data-move="(\d+)"/g)].every(
        (m) => controls[Number(m[1])],
      ),
    ).toBe(true);
    if (step) expect(controls.map((c) => c.next)).toContainEqual(step);
    todo.push(...controls.map((c) => c.next));
    expect(seen.size).toBeLessThan(500);
  }
  return texts;
}

describe("Taş devrinden kayda", () => {
  it("gives each activity a short spoken instruction, a complete lesson and a terminating example", () => {
    expect(beginnings).toHaveLength(12);
    expect(firstTexts).toHaveLength(12);
    beginnings.forEach((a, i) => {
      expect(
        [...Object.values(firstTexts[i]), a.tryIt, a.why].join(" ").split(/\s+/)
          .length,
      ).toBeGreaterThan(100);
      let step = a.render(a.initial).step;
      expect(step).toBeDefined();
      for (let j = 0; j < 20 && step; j++) step = a.render(step).step;
      expect(step, a.title).toBeUndefined();
      reachable(a);
      expect(a.render([2e8, -1, 0.2, NaN]).art).not.toMatch(
        /undefined|NaN|Infinity/,
      );
    });
  });
  it("moves the stone with its bowl, and matches circles independently of their colours", () => {
    expect(run(1, 0, 3, 2).v).toEqual([0, 1]);
    expect(run(1, 2, 1, 0).v).toEqual([7, 0]);
    expect(run(2, 1).v).toEqual([0, 0, 1]);
    expect(run(2, 0, 2, 3).v).toEqual([3, 1, 0]);
  });
  it("counts by pairing and never counts a bird twice", () => {
    expect(run(3, 1, 0).note).toContain("eşit");
    expect(run(3, 1, 0, 2).note).toContain("Bir pulun eşi yok");
    expect(run(4, 1, 1).v).toEqual([2, 1]);
    expect(run(4, 2, 0, 1).v).toEqual([7, 0]);
  });
  it("distinguishes a blank from a recorded zero and reverses addition", () => {
    expect(run(5, 0, 1).v).toEqual([2, 3, 2]);
    expect(run(6, 1).v).toEqual([0, 0]);
    expect(run(6, 1, 0).v).toEqual([0, 1]);
    expect(run(6, 1, 0, 1).v).toEqual([1, 0]);
  });
  it("recognizes a pattern across shapes and separates two orders of movement", () => {
    expect(run(7, 0, 1, 2).v).toEqual([1, 2, 1]);
    expect(run(8, 0, 0).note).toContain("Yandaki");
    expect(run(8, 1, 0, 0).note).toContain("Üstteki");
  });
  it("regroups reversibly and compares both the restored quantity and the marks", () => {
    expect(run(9, 0, 1).v).toEqual([3]);
    expect(run(9, 0, 1, 1, 0).v).toEqual([0]);
    expect(run(10, 0, 0, 0, 2, 0, 0, 0, 2).note).toContain("İki sıra eşit");
    expect(run(10, 0, 0, 2, 0, 0, 2).note).toContain("İlk sırayla");
  });
  it("keeps product identities and adds each distinct delivery once", () => {
    expect(run(11, 2, 3, 0).v).toEqual([3, 2, 1, 1]);
    expect(run(12, 0, 0, 1).note).toContain("7 pul");
    expect(run(12, 0, 0, 1).note).toContain("5 pul");
    expect(run(12, 0, 0, 1, 2).v).toEqual([0, 0, 0]);
  });
});

describe("Türkçe ses", () => {
  afterEach(() => {
    hush();
    vi.unstubAllGlobals();
  });
  it("covers all reachable instructions with local files and rejects stale text", () => {
    const expected = new Set<string>();
    beginnings.forEach((a, i) => {
      for (const text of reachable(a)) {
        const mp3 =
          createHash("sha256").update(text).digest("hex").slice(0, 12) + ".mp3";
        expect(localClip(388 + i, text)).toBe(
          import.meta.env.BASE_URL + "voice/" + mp3,
        );
        expect(statSync("public/voice/" + mp3).size).toBeGreaterThan(1000);
        expected.add(mp3);
      }
    });
    expect(
      readdirSync("public/voice")
        .filter((f) => f.endsWith(".mp3"))
        .sort(),
    ).toEqual([...expected].sort());
    expect(localClip(388, "Yeni bir metin")).toBeUndefined();
    expect(localClip(400, beginnings[0].prompt)).toBeUndefined();
  });
  it("stops old clips and ignores delayed playback failures", async () => {
    let reject!: (error: Error) => void;
    const pause = vi.fn(),
      error = vi.fn();
    class AudioFake {
      play() {
        return new Promise<void>((_, fail) => {
          reject = fail;
        });
      }
      pause = pause;
    }
    vi.stubGlobal("window", { Audio: AudioFake });
    vi.stubGlobal("Audio", AudioFake);
    speak(388, beginnings[0].prompt, error);
    hush();
    reject(new Error("navigation"));
    await Promise.resolve();
    expect(pause).toHaveBeenCalledOnce();
    expect(error).not.toHaveBeenCalled();
  });
  it("uses a local Turkish voice on an unsupported codec, and declines remote voices", async () => {
    const play = vi.fn(),
      cancel = vi.fn(),
      error = vi.fn();
    const remote = { lang: "tr-TR", localService: false };
    const local = { lang: "tr-TR", localService: true };
    let voices = [remote, local];
    const speechSynthesis = { speak: play, cancel, getVoices: () => voices };
    class AudioFake {
      play() {
        return Promise.reject(new Error("codec"));
      }
      pause() {}
    }
    class SpeechFake {
      constructor(public text: string) {}
    }
    vi.stubGlobal("window", {
      Audio: AudioFake,
      speechSynthesis,
      SpeechSynthesisUtterance: SpeechFake,
    });
    vi.stubGlobal("Audio", AudioFake);
    vi.stubGlobal("SpeechSynthesisUtterance", SpeechFake);
    speak(388, beginnings[0].prompt, error);
    await Promise.resolve();
    expect(play.mock.calls[0][0]).toMatchObject({
      text: beginnings[0].prompt,
      voice: local,
      lang: "tr-TR",
    });
    expect(error).not.toHaveBeenCalled();
    voices = [remote];
    speak(402, "Yeni bir yönerge", error);
    expect(cancel).toHaveBeenCalledOnce();
    expect(play).toHaveBeenCalledOnce();
    expect(error).toHaveBeenCalledOnce();
  });
});
