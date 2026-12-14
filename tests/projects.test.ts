import { describe, it, expect } from "vitest";
import { guides } from "../src/projects";
import {
  runProject,
  toDisk,
  circuitSource,
  replayAddition,
} from "../src/projectRuntime";
import { AtlasFS, Kernel } from "../src/kernel";

const run = (id: number, ...change: [string, string] | []) => {
  const initial = guides[id].source;
  return runProject(id, change.length ? initial.replace(...change) : initial);
};
const pair = (source: string) =>
  runProject(14, source).comparison!.map((c) => c.text.trim());

describe("Atlasia proje tezgâhı", () => {
  it("her rehberin çalışan ilk sürümünü ve giriş hatalarını denetler", () => {
    expect(guides).toHaveLength(15);
    for (const [id, guide] of guides.entries()) {
      const r = run(id);
      expect(r.trace.length, guide.title).toBeGreaterThan(0);
      expect(guide.steps.length).toBeGreaterThanOrEqual(3);
      expect(() => runProject(id, "   ")).toThrow();
      expect(() => runProject(id, "x".repeat(4097))).toThrow();
    }
  });
  it("NAND bağlantısından oluşan toplama zincirini ve değiştirilen bağlantıyı yürütür", () => {
    expect(run(0).output).toContain("Devre 256 · Aritmetik toplam 256");
    expect(run(0, "255", "254").output).toContain("11111111 = 255 · Elde 0");
    expect(run(0, "K1 K5", "K1 K1").output).not.toContain("Devre 256");
    expect(() => run(0, "NAND A B", "NAND K2 B")).toThrow(/önceki/);
    expect(() => circuitSource([0, 1])).toThrow(/dokuz/);
  });
  it("işlemci, assembler ve C erişim modelini gerçek baytlarla çalıştırır", () => {
    expect(run(1).output).toMatch(/^26\n/);
    expect(run(1).trace).toContain("[2000] 26");
    expect(run(2).trace).toContain("0x0006  07 00");
    expect(run(2, "tur:", "NOP\ntur:").trace).toContain("0x0007  07 00");
    expect(run(2, "tur:", "NOP\ntur:").output).toMatch(/^3\n/);
    expect(run(3).output).toMatch(/^8\n/);
    expect(run(3, "LOAD R1, [0x2001]", "LOAD R1, [0x2000]").output).toMatch(
      /^10\n/,
    );
    expect(runProject(1, "tur: JMP tur").output).toContain("Sınırda durdu");
  });
  it("kuyruk ve kanal örneklerini değiştirebilir", () => {
    expect(run(4).output).toBe("A → B → C → A → C");
    expect(run(4, "FIFO", "LIFO").output).toBe("C → C → B → A → A");
    expect(run(5).output).toBe("2");
    expect(run(5, "grep Linux", "grep UNIX").output).toBe("1");
  });
  it("tam kuruş toplamı ve yaklaşık yörüngeyi bağımsız hesaplar", () => {
    expect(run(6).output).toContain("800 kuruş = 8,00 TL");
    expect(run(6, "0000010", "0000001").output).toContain(
      "791 kuruş = 7,91 TL",
    );
    expect(run(6).output).not.toBe(run(6, "0.1 1 10", "0.05 1 20").output);
  });
  it("yerel sözcüklerle Atlas diline çevirir ve iki farklı hedef üretir", () => {
    expect(pair(run(7).atlas!)).toEqual(["55", "55"]);
    expect(pair(run(7, "10", "23").atlas!)).toEqual(["20", "276"]);
    expect(
      runProject(7, guides[7].source.replaceAll("göster", "bas")).atlas,
    ).toBe(run(7).atlas);
  });
  it("süreçlerin sayfalarını ayırır ve geçici diske yazar", () => {
    expect(run(8).output).toContain("Bekleme · 7 / 6 / 7");
    expect(run(8).output).toContain("Sayfa hatası · 11");
    expect(run(8, "çerçeve 2", "çerçeve 8").output).toContain(
      "Sayfa hatası · 7",
    );
    expect(run(9).output).toBe("ilk\nson");
    expect(run(9, "mesaj", "çağrı").trace).toContain("6 geçiş");
    expect(run(10).trace).toContain("0x20000");
    expect(run(10).trace).toContain("7 7");
    expect(run(10).output).toContain("kuyruk boş");
  });
  it("isteğe yanıt verirken gerçek UTF-8 uzunluğunu parçalar", () => {
    expect(run(11).output).toBe("Ada · 3 bayt");
    expect(run(11, "Ada", "Çağla").output).toBe("Çağla · 7 bayt");
    expect(run(11).trace).toContain("Parça 2 kayboldu");
    expect(run(11, "kayıp 2", "kayıp 0").trace).not.toContain("kayboldu");
  });
  it("iki ebeveynli kayıt, içerik paylaşımı ve birleştirme çakışmasını modeller", () => {
    expect(run(12).trace).toContain("C4 ← C2 + C3");
    expect(run(12).output).toContain("fizik · 9");
    expect(() => run(12, "yaz fizik", "yaz sahne")).toThrow(/Çakışma/);
    expect(
      runProject(12, "yaz a ortak\nyaz b ortak\ncommit iki").trace,
    ).toContain("a → B1, b → B1");
    expect(
      runProject(
        12,
        guides[12].source.replace("yaz sahne deniz\ncommit oyun\n", ""),
      ).trace,
    ).toContain("Hızlı ileri");
  });
  it("okuma bitmeden kuyruğun değiştirilmesine izin vermez", () => {
    expect(run(13).output).toContain("Kalan · B");
    expect(() => run(13, "bırak", "")).toThrow(/bırak/);
  });
  it("genişlik deneyinde sabit sonuç kullanmaz ve uzun döngüyü sınırlar", () => {
    expect(pair(guides[14].source)).toEqual(["0", "256"]);
    expect(run(14).firstAddition).toEqual({
      a: 255,
      b: 1,
      value: 0,
      carry: true,
      overflow: false,
    });
    const first = runProject(
      14,
      "if 0\nprint(2+3)\nend\nprint(127+1)",
    ).firstAddition!;
    expect(first).toEqual({
      a: 127,
      b: 1,
      value: 128,
      carry: false,
      overflow: true,
    });
    expect(replayAddition(guides[0].source, first).output).toContain(
      "Devre 128",
    );
    expect(runProject(14, "print(1)").firstAddition).toBeUndefined();
    expect(pair("print(254+1)")).toEqual(["255", "255"]);
    expect(pair("print(0-1)")).toEqual(["255", "4294967295"]);
    expect(pair("fn kare(x) = x * x\nprint(kare(20))")).toEqual(["144", "400"]);
    expect(
      runProject(14, "while 1\nend").comparison!.every((c) => !c.halted),
    ).toBe(true);
  });
});
describe("AtlasFS ve Atlas-32", () => {
  it("kayıtlı dosyayı ezmeden aktarır ve gerçek kabukta yeniden derler", () => {
    const original = { "proje15.at": "print(5)" };
    const { disk, filename } = toDisk(original, 14, run(14).atlas!);
    expect(disk["proje15.at"]).toBe("print(5)");
    expect(toDisk(disk, 14, run(14).atlas!).filename).toBe(filename);
    const k = new Kernel(new AtlasFS(disk));
    k.shell("atlasc " + filename);
    expect(k.shell("./" + filename.slice(0, -3))).toBe("256 ");
    expect(() => toDisk(disk, 14, "x".repeat(4097))).toThrow();
    expect(Object.keys(original)).toEqual(["proje15.at"]);
  });
  it("tek komut yürütmek zaman dilimini sıfırlamaz ve süreç belleği yalıtılır", () => {
    const k = new Kernel();
    k.shell("yaz t.at let a = 7;print(a)");
    k.shell("atlasc t.at");
    k.shell("dilim 2");
    k.shell("başlat t");
    k.shell("başlat t");
    k.shell("adım");
    expect(k.queue[0].id).toBe(1);
    k.shell("adım");
    expect(k.queue[0].id).toBe(2);
    expect(k.shell("bellek P1")).toContain("0x18000 · 7");
    expect(k.shell("bellek P2")).toContain("0x28000 · 0");
    expect(k.shell("sürdür")).toBe("7 7 ");
    expect(() => k.shell("bellek P1")).toThrow(/ps/);
  });
  it("eski görüntüyle yeni görev başlatmaz, yürüyen görevi korur", () => {
    const k = new Kernel();
    k.shell("yaz t.at print(7)");
    k.shell("atlasc t.at");
    k.shell("başlat t");
    k.shell("yaz t.at print(2)");
    expect(() => k.shell("./t")).toThrow(/derle/);
    expect(k.shell("sürdür")).toBe("7 ");
    k.shell("atlasc t.at");
    expect(k.shell("./t")).toBe("2 ");
    expect(() => k.shell("yaz")).toThrow(/Dosya/);
    expect(() => k.shell("atlasc")).toThrow(/kaynak/i);
  });
});
