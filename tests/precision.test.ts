import { expect, it } from "vitest";
import { precision, crossLabs } from "../src/precision";
import type { Activity } from "../src/play";

function trace(lab: Activity, ...actions: string[]) {
  let frame = lab.render(lab.initial);
  for (const label of actions) {
    const next =
      label === "→"
        ? frame.step
        : frame.controls.find((m) => m.label === label)?.next;
    if (!next) throw new Error(lab.title + " · " + label + " seçilemedi");
    frame = lab.render(next);
  }
  return frame;
}
it("Her kayıt tek adımla güvenli duruma gelir ve otomatik ilerleme sonlanır", () => {
  expect(Object.keys(precision)).toEqual(
    "12 47 164 165 186 299 304 307 315 335".split(" "),
  );
  expect(crossLabs[55]).toBe(precision[299]);
  expect(crossLabs[62]).toBe(precision[304]);
  for (const lab of new Set([
    ...Object.values(precision),
    ...Object.values(crossLabs),
  ])) {
    for (const start of [
      lab.initial,
      [],
      [NaN, -Infinity, Infinity, 1.5, 1e9],
      Array(128).fill(-1e8),
      Array(128).fill(1e8),
    ]) {
      const frame = lab.render(start);
      expect(frame.art + frame.note).not.toMatch(
        /NaN|undefined|Infinity|<script/,
      );
      for (const hit of frame.art.matchAll(/data-move="(\d+)"/g))
        expect(frame.controls[Number(hit[1])]).toBeDefined();
      for (const state of [
        frame.step,
        ...frame.controls.map((move) => move.next),
      ]) {
        if (!state) continue;
        expect(state.length).toBeLessThanOrEqual(128);
        expect(
          state.every((x) => Number.isFinite(x) && Math.abs(x) <= 1e8),
        ).toBe(true);
        let f = lab.render(state),
          count = 0;
        while (f.step && count++ < 12) f = lab.render(f.step);
        expect(f.step, lab.title).toBeUndefined();
      }
    }
  }
});
it("Gerilim sınırları ve gürültü aralığı kararı değiştirir", () => {
  const { render } = precision[12];
  expect(render([2, 0]).note).toContain("Çıkış 0");
  for (const v of [3, 5, 7])
    expect(render([v, 0]).note).toContain("Güvenilir bir bit okuyamayız");
  expect(render([8, 0]).note).toContain("Çıkış 1");
  expect(render([8, 1]).note).toContain("Güvenilir bir bit okuyamayız");
  expect(render([10, 1]).note).toContain("Çıkış 1");
});
it("Boru hattında beklemeler bağımlılığa ve iletime göre hesaplanır", () => {
  const lab = precision[47];
  const stalled = trace(lab, "Sona git");
  expect(stalled.note).toContain("8 çevrim. 2 bekleme");
  expect(stalled.note).toContain("R0 = 6, R1 = 0");
  const forwarded = trace(lab, "İletim", "Sona git");
  expect(forwarded.note).toContain("6 çevrim");
  expect(forwarded.note).toContain("R0 = 6, R1 = 0");
  const separate = trace(lab, "INC R1", "Sona git");
  expect(separate.note).toContain("6 çevrim");
  expect(separate.note).toContain("R0 = 5, R1 = 1");
});
it("Kuyruk ve yığın aynı haritada ayrı sıralar verir, çevrim her ikisinde biter", () => {
  const end = "Sırayı göster";
  expect(trace(precision[164], end).note).toContain("A B C D E");
  expect(trace(precision[165], end).note).toContain("A B D C E");
  for (const lab of [precision[164], precision[165]]) {
    expect(trace(lab, "A–D", "C–E", end).note).toContain("Ulaşılamayanlar E.");
    expect(trace(lab, "A–D", "C–E", "D–E", end).note).toContain("birer kez");
    for (let mask = 0; mask < 64; mask++) {
      let frame = lab.render([mask, lab.initial[1], 0, 0]);
      let steps = 0;
      while (frame.step && steps++ < 6) frame = lab.render(frame.step);
      const names = frame.note.split("· ")[1].split(".")[0].split(" ");
      expect(steps).toBeLessThanOrEqual(5);
      expect(names).toHaveLength(new Set(names).size);
    }
  }
});
it("Matrisin katsayıları, dört dönüş ve bileşim sırası hesaplanır", () => {
  const lab = precision[186];
  expect(trace(lab, "→").note).toContain("(2, 1) → (-1, 2)");
  expect(trace(lab, "→", "→", "→", "→").note).toContain("→ (2, 1)");
  expect(trace(lab, "Önce genişlet").note).toContain("(1, 0) → (0, 2)");
  expect(trace(lab, "Önce döndür").note).toContain("(1, 0) → (0, 1)");
  expect(trace(lab, "a = 0", "→").note).toContain("→ (1, 2)");
});
it("Dijkstra en az kenarlı yolu seçmek zorunda kalmaz. Para örneği de açgözlü seçimi bozar", () => {
  const lab = crossLabs[51];
  expect(trace(lab, "Sonuç").note).toContain("A → B → C, 2 adım, 5 birim");
  expect(trace(lab, "En az adım", "Sonuç").note).toContain(
    "A → C, 1 adım, 9 birim",
  );
  expect(trace(lab, "A–C 9", "A–C yok", "Sonuç").note).toContain(
    "A → C, 1 adım, 1 birim",
  );
  expect(trace(lab, "Para örneği").note).toMatch(/4 \+ 1 \+ 1.*3 \+ 3/);
});
it("SQL eşleşme, eksik kayıt ve benzersiz olmayan kodların çokluğu", () => {
  const lab = precision[299];
  expect(trace(lab).note).toContain("1 satır");
  expect(trace(lab, "Sol").note).toContain("2 satır. #1 Ada, #2 NULL");
  expect(trace(lab, "Sol", "13 · Ece").note).toContain("#2 Ece");
  expect(trace(lab, "Sol", "İkinci 12", "İki sipariş de 12").note).toContain(
    "4 satır",
  );
});
it("Kesintiden sonra yalnızca onaylanan aktarım kalır", () => {
  const lab = precision[304];
  const debit = ["A’dan düş"],
    credit = [...debit, "B’ye ekle"];
  for (const phase of [debit, credit]) {
    expect(trace(lab, ...phase, "Kesinti", "Geri al").note).toContain(
      "70, B’de 20",
    );
  }
  expect(trace(lab, ...credit, "Onayla").note).toContain("60, B’de 30");
  expect(
    trace(lab, ...credit, "Onayla", "Kesinti", "Yeniden aç").note,
  ).toContain("60, B’de 30");
});
it("Çoğaltmada üç saniyeye kadar gecikmiş okuma mümkündür", () => {
  const lab = precision[307];
  expect(trace(lab, "A’ya yaz", "A’dan oku").note).toContain("3 okudun");
  expect(trace(lab, "A’ya yaz", "→", "→", "B’den oku").note).toContain(
    "2 okudun",
  );
  expect(trace(lab, "A’ya yaz", "→", "→", "→", "B’den oku").note).toContain(
    "3 okudun",
  );
  expect(lab.render([0, 1, 2]).note).toContain("3 okudun");
});
it("Git hazırlama ve çatışma çözümünde kaydedilecek metin doğrulanır", () => {
  const lab = crossLabs[64];
  const saved = ["Hazırla", "Dosyayı B yap", "Kaydet"];
  expect(trace(lab, ...saved).note).toContain("Dosya B, hazırlanan A, kayıt A");
  expect(trace(lab, ...saved, "Hazırla", "Kaydet").note).toContain("kayıt B");
  const main = ["Dalları aç", "C2’yi al", "Çalıştır"];
  expect(trace(precision[315], ...main).note).toContain("Düğme turuncu olmalı");
  expect(
    trace(
      precision[315],
      ...main,
      "Çözümü geri al",
      "Renkleri ayır",
      "Çalıştır",
    ).note,
  ).toContain("İki koşul da sağlandı");
  expect(
    trace(lab, ...saved, "Çatışmayı dene", ...main, "Dosyaya dön").note,
  ).toContain("Dosya B, hazırlanan A, kayıt A");
});
it("Amdahl modelinde sekiz işçi iletişim maliyetine bağlı olarak daha yavaş olabilir", () => {
  const { render } = precision[335];
  expect(render([2, 0]).note).toContain("40 dk");
  expect(render([3, 0]).note).toContain("30 dk. Hızlanma 3,33 kat");
  expect(render([2, 4]).note).toContain("52 dk");
  expect(render([3, 4]).note).toContain("58 dk");
});
