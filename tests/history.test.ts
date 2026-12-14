import { expect, it } from "vitest";
import { historyLabs, historyLessons } from "../src/historyLessons";
import { models } from "../src/historyModels";

function run(i: number, input?: number[]) {
  const lesson = historyLessons[i];
  return models[lesson.lab].frames(input ?? JSON.parse(lesson.initial));
}
function result(i: number, input?: number[]) {
  return Object.fromEntries(run(i, input).at(-1)!.values);
}

it("Her tarih deneyinin örneği geçerli, yeniden oynatılabilir ve açıklamalı", () => {
  expect(historyLessons.length).toBe(28);
  expect(new Set(historyLessons.map((x) => x.lab))).toEqual(
    new Set(Object.keys(historyLabs)),
  );
  historyLessons.forEach((lesson, i) => {
    const { fields, grid } = models[lesson.lab];
    const input = JSON.parse(lesson.initial);
    fields.forEach(({ min, max }, index) => {
      expect(input[index]).toBeGreaterThanOrEqual(min);
      expect(input[index]).toBeLessThanOrEqual(max);
    });
    if (grid)
      expect(
        input
          .slice(fields.length)
          .every((n: number) => n >= 0 && n < 2 ** grid.columns.length),
      ).toBe(true);
    const frames = run(i, input);
    expect(frames).toEqual(run(i));
    expect(frames.length).toBeGreaterThan(1);
    for (const frame of frames) {
      expect(frame.why).toBeTruthy();
      expect(JSON.stringify(frame)).not.toMatch(/undefined|NaN|null/);
    }
  });
});
it("Pascaline elde zinciri ve en soldan taşma", () => {
  expect(run(0).map((x) => x.wheels)).toEqual([99, 90, 0, 100]);
  expect(run(1).map((x) => x.wheels)).toEqual([999, 990, 900, 0]);
  expect(result(1)).toMatchObject({ Elde: 1 });
  for (let a = 0; a < 1000; a += 7)
    for (let b = 0; b < 1000; b += 31) {
      const answer = result(0, [a, b]);
      expect(answer.Gösterge).toBe((a + b) % 1000);
      expect(answer.Elde).toBe(+(a + b >= 1000));
    }
});
it("Çarpım, bölüm, delikli kart, sonlu fark ve döngü adımları", () => {
  expect(run(2).map((x) => x.wheels)).toEqual([0, 23, 46, 69, 92]);
  for (let i = 0; i < 256; i++)
    expect(result(3, [i]).Bitler).toBe(i.toString(2).padStart(8, "0"));
  expect(run(4)[2].pixels).toEqual([12, 18]);
  expect(run(4, [44, 18, 33, 33, 18, 12])[1].pixels).toEqual([44]);
  expect(run(5).map((x) => x.values[1][1])).toEqual([0, 1, 4, 9, 16, 25]);
  expect(result(6).C).toBe(11);
  expect(result(6, [7, 4, 1]).C).toBe(28);
  expect(result(7).Toplam).toBe(15);
  expect(result(8).Çıkış).toBe(0);
  expect(result(9, [1, 0, 3]).Çıkış).toBe(1);
  expect(result(10)).toMatchObject({ Sayılan: 6, Hatalı: 0 });
  expect(result(10, [0, 11, 5, 14, 10, 6, 1])).toMatchObject({
    Sayılan: 5,
    Hatalı: 1,
  });
  expect(result(11).Sayılan).toBe(1);
});
it("Mikroişlemci, adres, görüntü ve sistem deneylerinin sayısal sonuçları", () => {
  expect(run(12).at(-1)?.timeline).toEqual(["E", "E", "E", "H", "H"]);
  for (let a = 0; a <= 9; a++)
    for (let b = 0; b <= 9; b++) {
      const { Onlar, Birler } = result(13, [a, b]);
      expect(Number(Onlar) * 10 + parseInt(String(Birler), 2)).toBe(a + b);
    }
  expect(run(14).at(-1)?.pixels).toEqual([12, 18, 33, 63, 33, 33]);
  expect(result(15)["16 bit sonuç"]).toBe(256);
  expect(result(15, [255, 1, 1])["16 bit sonuç"]).toBe(0);
  expect(result(16).Harf).toBe("A");
  expect(result(17)).toMatchObject({ "İmleç satırı": 2, Sütun: 4 });
  expect(result(18).Aktarım).toBe(1);
  expect(result(18, [0, 33]).Aktarım).toBe(2);
  expect(result(18, [1, 32]).Aktarım).toBe(2);
  expect(result(19)["Boş bayt"]).toBe(256);
  expect(result(19, [64500, 1024])["Eksik bayt"]).toBe(244);
  expect(result(20).X).toBe(9);
  expect(run(20, [8, 2]).at(-1)?.pixels).toEqual([0, 0, 0, 0, 0]);
  expect(result(21).Sonuç).toBe("01011010");
  expect(result(22).R0).toBe(1036);
  expect(result(23)).toEqual({ A: "yerel.txt", B: "uzak.txt" });
  expect(result(24).Sonuç).toBe("Erişim ihlali");
  expect(result(25).Görünen).toBe("B");
  expect(result(25, [50, 50, 0]).Görünen).toBe("A");
  expect(result(25, [50, 50, 1]).Görünen).toBe("B");
  expect(result(26).Satır).toBe(1);
  expect(result(26, [17, 1]).Satır).toBe(17);
  expect(result(27)["Toplam kopya (MiB)"]).toBe(64);
  expect(result(27, [32, 1])["Toplam kopya (MiB)"]).toBe(0);
});
