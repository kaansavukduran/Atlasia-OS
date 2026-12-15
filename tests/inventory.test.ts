import { describe, it, expect } from "vitest";
import {
  emptyJournal,
  limit,
  readJournal,
  replay,
  stockProgram,
  widthProgram,
  transact,
} from "../src/inventory";
import { runProject, toDisk } from "../src/projectRuntime";
import { AtlasFS, Kernel } from "../src/kernel";
import { guides, trials } from "../src/projects";

describe("Bitirme projesi · stok günlüğü", () => {
  it("aynı fişi bir kez uygular, çelişkili miktarı reddeder", () => {
    const first = transact(emptyJournal(), { id: 7, delta: 2 }).journal;
    const again = transact(first, { id: 7, delta: 2 });
    expect(again.status).toBe("duplicate");
    expect(again.journal).toBe(first);
    expect(() => transact(first, { id: 7, delta: 3 })).toThrow(/farklı/);
    expect(() => transact(first, { id: 8, delta: -3 })).toThrow(/yetersiz/);
    const next = transact(first, { id: 8, delta: 3 }).journal;
    expect(replay(next).balance).toBe(5);
    expect(replay(first).balance).toBe(2);
  });
  it("yeniden yüklemede yalnız onaylı kayıtları kullanır ve aynı hareketi bir kez kurtarır", () => {
    const initial = transact(emptyJournal(), { id: 1, delta: 20 }).journal;
    const lost = transact(initial, { id: 2, delta: -6 }, true).journal;
    const loaded = readJournal(JSON.stringify(lost));
    expect(replay(loaded)).toMatchObject({ balance: 20, interrupted: 1 });
    const retry = transact(loaded, { id: 2, delta: -6 }).journal;
    const duplicated = readJournal(
      JSON.stringify({
        ...retry,
        entries: [...retry.entries, ...retry.entries],
      }),
    );
    expect(replay(duplicated).balance).toBe(14);
    expect(stockProgram(duplicated)).toBe(
      "let stok = 20\nstok = stok - 6\nprint(stok)",
    );
    expect(
      runProject(14, stockProgram(duplicated)).comparison!.map((c) =>
        c.text.trim(),
      ),
    ).toEqual(["14", "14"]);
  });
  it("geçersiz, uyuşmayan ve kapasite dışındaki fişleri çalıştırmaz", () => {
    const invalid = [
      null,
      { version: 2, entries: [] },
      { version: 1, entries: [null] },
      { version: 1, entries: [{ id: 1, delta: 2, committed: "true" }] },
      {
        version: 1,
        entries: [
          { id: 1, delta: 1, committed: true },
          { id: 1, delta: 2, committed: true },
        ],
      },
    ];
    for (const value of invalid)
      expect(() => readJournal(JSON.stringify(value))).toThrow();
    for (const n of [0, 1.5, 256, -256, NaN])
      expect(() => transact(emptyJournal(), { id: 1, delta: n })).toThrow();
    for (const id of [0, 1.5, 10000, NaN])
      expect(() => transact(emptyJournal(), { id, delta: 1 })).toThrow();
    let journal = emptyJournal();
    for (let i = 1; i <= limit; i++)
      journal = transact(journal, { id: i, delta: 255 }).journal;
    expect(() => transact(journal, { id: limit + 1, delta: 1 })).toThrow(
      /dolu/,
    );
    const result = runProject(14, stockProgram(journal));
    expect(result.comparison!.every((c) => c.halted)).toBe(true);
    expect(result.comparison![1].text.trim()).toBe(String(255 * limit));
  });
  it("işaretsiz 8 ve 32 bit sınırlarına toplamayla ulaşır", () => {
    expect(
      runProject(14, widthProgram).comparison!.map((c) =>
        c.text.trim().split(/\s+/),
      ),
    ).toEqual([
      ["255", "0"],
      ["4294967295", "0"],
    ]);
  });
  it("255 + 1 programını iki işlemcide derler ve AtlasFS üzerinden yeniden yürütür", () => {
    const before = transact(emptyJournal(), { id: 7, delta: 255 }).journal;
    const journal = transact(before, { id: 8, delta: 1 }).journal;
    const source = stockProgram(journal);
    const result = runProject(14, source);
    expect(result.comparison!.map((c) => c.text.trim())).toEqual(["0", "256"]);
    expect(result.firstAddition?.carry).toBe(true);
    const { filename, disk } = toDisk({ "proje15.at": "print(2)" }, 14, source);
    const kernel = new Kernel(new AtlasFS(disk));
    kernel.shell("atlasc " + filename);
    expect(kernel.shell("./" + filename.slice(0, -3)).trim()).toBe("256");
    expect(disk["proje15.at"]).toBe("print(2)");
  });
});

describe("15 projenin bağımsız deneyleri", () => {
  const trial = (id: number) => runProject(id, trials[id].source);
  it("şablonu, değişikliği ve iki kasıtlı hatayı birbirinden ayırır", () => {
    expect(trials).toHaveLength(guides.length);
    for (const [id, g] of guides.entries()) {
      expect(trials[id].source).not.toBe(g.source);
      if (id === 2) expect(() => trial(id)).toThrow(/Satır 5/);
      else if (id === 12) expect(() => trial(id)).toThrow(/Ortak ata C1/);
      else expect(trial(id).trace.length).toBeGreaterThan(0);
    }
    expect(runProject(0, guides[0].source).output).toContain("256/256");
    expect(trial(0).output).toContain("İlk sapma");
    expect(trial(1).firstAddition).toMatchObject({
      a: 255,
      b: 1,
      value: 0,
      carry: true,
    });
    expect(trial(3).output).toMatch(/^2\n/);
    expect(trial(5).output).toBe("0");
    expect(trial(6).trace).toContain(
      "Satır satır · 2 kuruş\nToplamdan · 1 kuruş",
    );
    expect(trial(6).trace).toContain("enerji farkı");
    expect(trial(7).trace).toContain("Belirteçler");
    expect(runProject(8, guides[8].source).output).toContain(
      "Ortalama bekleme · 6,67",
    );
    expect(trial(9).trace).toContain("8 geçiş × 3 = 24");
    expect(runProject(12, guides[12].source).trace).toContain("Ortak ata · C1");
  });
  it("kuyruklarda aynı iptal, tekrar ve boş durumlarını sınar", () => {
    expect(trial(4).output).toBe("A → C");
    expect(trial(13).output).toContain(
      "Çıkan · A\nÇıkan · C\nÇıkan · Kuyruk boş",
    );
    expect(runProject(4, "FIFO\nA 1\niptal A").output).toBe("Kuyruk boş");
    expect(() => runProject(4, "FIFO\nA 1\nA 1")).toThrow(/farklı/);
    expect(() => runProject(13, "ekle A\nekle A")).toThrow(/farklı/);
    expect(() => runProject(13, "ekle A\noku\niptal A")).toThrow(/bırak/);
  });
  it("onayı kaybolan bir siparişi ikinci kez kaydetmez", () => {
    expect(trial(11).output).toBe("2 sipariş · 5 ürün");
    expect(trial(11).trace).toContain("Tekrar");
    expect(() =>
      runProject(11, trials[11].source + "\nsipariş 7 3 onay"),
    ).toThrow(/farklı/);
  });
});
