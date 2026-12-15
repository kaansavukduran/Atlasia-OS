import { it, describe, expect } from "vitest";
import { systemActivities as scenes } from "../src/systemActivities";
import { replay } from "../src/session";

function run(id: number, ...actions: (string | number)[]) {
  const scene = scenes[id];
  let state = scene.initial,
    frame = scene.render(state);
  const trail: number[] = [];
  for (const action of actions)
    for (let n = 0; n < (typeof action === "number" ? action : 1); n++) {
      const i =
        typeof action === "number"
          ? -1
          : frame.controls.findIndex((c) => c.label === action);
      const next =
        typeof action === "number" ? frame.step : frame.controls[i]?.next;
      if (!next) throw Error("D" + id + " invalid " + action + " at " + state);
      trail.push(i);
      state = next;
      frame = scene.render(state);
    }
  expect(replay(scene, trail).at(-1)).toEqual(state);
  const text = frame.art
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return { ...frame, state, text };
}

describe("İleri bilgisayar bilimi deneyleri", () => {
  it("28 etkinlik beklenen tarih sırasına bağlanır", () => {
    expect(Object.keys(scenes).map(Number)).toEqual(
      Array.from({ length: 32 }, (_, i) => i + 40).filter(
        (i) => ![51, 55, 62, 64].includes(i),
      ),
    );
    expect(new Set(Object.values(scenes).map((s) => s.title)).size).toBe(28);
  });
  it("geçişler sayısal, sınırlı, saf ve en az iki seçimli", () => {
    for (const scene of Object.values(scenes)) {
      const queue = [
        scene.initial,
        [],
        [NaN, Infinity],
        scene.initial.map(() => 1e8),
      ];
      const seen = new Set<string>();
      while (queue.length && seen.size < 80) {
        const s = queue.shift()!,
          key = JSON.stringify(s);
        if (seen.has(key)) continue;
        seen.add(key);
        const frame = scene.render(s);
        expect(JSON.stringify(s), scene.title).toBe(key);
        expect(frame.art + frame.note, scene.title).not.toMatch(
          /undefined|NaN|Infinity|<script|onload=/,
        );
        expect(frame.art.length).toBeGreaterThan(5);
        expect(frame.controls.length, scene.title).toBeGreaterThanOrEqual(2);
        const children = frame.controls.map((m) => m.next);
        if (frame.step) children.push(frame.step);
        for (const match of frame.art.matchAll(/data-move="(\d+)"/g)) {
          expect(Number(match[1])).toBeLessThan(frame.controls.length);
        }
        for (const next of children) {
          expect(next.length, scene.title).toBe(scene.initial.length);
          expect(next.length).toBeLessThanOrEqual(128);
          expect(
            next.every((x) => Number.isInteger(x) && Math.abs(x) <= 1e8),
          ).toBe(true);
          queue.push(next);
        }
      }
    }
  });
  it("örnek yürütmeler bitiyor", () => {
    for (const scene of Object.values(scenes)) {
      let state = scene.initial;
      const seen = new Set<string>();
      while (true) {
        const next = scene.render(state).step;
        if (!next) break;
        const key = JSON.stringify(next);
        expect(seen.has(key), scene.title).toBe(false);
        seen.add(key);
        expect(seen.size).toBeLessThan(128);
        state = next;
      }
    }
  });
  it("40 · zaman aşımından sonra duruş gözlenebilir", () => {
    expect(run(40, "Sınıra git").note).toContain("karar veremeyiz");
    expect(run(40, "Sınıra git", 2).note).toContain("durdu");
  });
  it("41 · tüm ikili girişler ve taşma", () => {
    for (let v = 0; v < 4; v++) {
      const a = v >> 1,
        b = v & 1;
      expect(run(41, v).note).toContain(
        "Seri çıkış " + (a & b) + ", paralel çıkış " + (a | b),
      );
    }
    expect(run(41, "255 yap", "1 ekle").state).toEqual([0, 1]);
  });
  it("42 · izinsiz yazma eski içeriği korur", () => {
    const seq = [
      "Saat darbesi",
      "Yazmayı kapat",
      "Girişi çevir",
      "Saat darbesi",
    ];
    expect(run(42, ...seq).text).toContain("Okunan 1");
    expect(run(42, ...seq, "Adres değiştir").text).toContain("Okunan 0");
  });
  it("43 · iki ayrı fiziksel koşul", () => {
    expect(run(43).text).toContain("Belirsiz");
    expect(run(43).note).toContain("1 ns eksik");
    expect(
      run(43, "+0,1 V", "+0,1 V", "+0,1 V", "Süreyi değiştir").note,
    ).toContain("zamanında");
  });
  it("44 · kesişim iki sınırda da en iyi getiriyi bulur", () => {
    expect(run(44, 2).note).toContain("Getiri 14");
    expect(run(44, "Sınır 10 olsun", 2).note).toContain("Getiri 16");
  });
  it("45 · önek kodu gidiş dönüş ve başlık", () => {
    expect(run(45).text).toContain("Değişken 6 bit");
    expect(run(45, "Geri çöz").text).toContain("A A B C");
    expect(run(45, "3 bit başlık ekle").text).toContain("Değişken 9 bit");
  });
  it("46 · iç içe adresler ters sırada çağırana döner", () => {
    expect(run(46, 2).text).toMatch(/1 3$/);
    expect(run(46, 4).text).toMatch(/1$/);
    expect(run(46, "Dönüşü bitir").text).toContain("Toplam 15 Boş yığın");
  });
  it("47 · bütün veri sözcüklerinde yedi tek hata düzelir", () => {
    const lab = scenes[47];
    for (let n = 0; n < 16; n++)
      for (let i = 0; i < 7; i++) {
        const frame = lab.render([n, 1 << i, i]);
        expect(frame.note).toContain("Tek hata " + (i + 1) + ".");
        expect(frame.controls.find((m) => m.label === "Onar")?.next).toEqual([
          n,
          0,
          i,
        ]);
      }
    expect(run(47, "Ters çevir").text).toContain("101₂");
    expect(run(47, "Ters çevir", "Sonraki bit", "Ters çevir").text).toContain(
      "Konum 3",
    );
  });
  it("48 · döngüyü işaretler ve en kısa yoldan hedefe varır", () => {
    expect(run(48, "A sola", "A sağa").note).toContain("daha önce");
    expect(run(48, 4).note).toContain("Hedefe");
  });
  it("49 · soğuma örneğinde iki farklı adım", () => {
    expect(run(49, 1).text).toContain("Euler 50");
    expect(run(49, 2).text).toContain("Euler 35");
    expect(run(49, 3).text).toContain("Euler 27,5");
    expect(run(49, "0,5 s", 6).text).toContain("Euler 30,679");
  });
  it("50 · dört ayrı erişim düzeni", () => {
    expect(run(50, 1).note).toContain("C çıktı");
    expect(run(50, "Halka", 2).text).toContain("D B C Çıkış sırası B C D");
    expect(run(50, "Liste", 2).text).toContain("A sonrası B B sonrası C");
    expect(run(50, "Dizi", 2).text).toContain("A B C D · ·");
  });
  it("52 · gölgeleme ve metin kodlaması", () => {
    expect(run(52, "İç blok aç", "UTF-8").text).toContain("C5 9E");
    expect(run(52, "Sayıya çevir", "İç blok aç", "Bloktan çık").text).toContain(
      "Okunan 12",
    );
  });
  it("53 · bekleme ve ilk yanıt farkı", () => {
    expect(run(53, 6).text).toContain("B ilk yanıt 4 B bekleme 4 B bitiş 6");
    expect(run(53, "1 birim", 6).text).toContain(
      "B ilk yanıt 1 B bekleme 2 B bitiş 4",
    );
  });
  it("54 · kopya alınca ortaklık biter", () => {
    expect(
      run(54, "B’yi A’ya bağla", "B +1", "B’ye kopya ver", "B +1").note,
    ).toContain("A = 1, B = 2");
  });
  it("56 · iki arama ve üçgenin altı geçerli ataması", () => {
    expect(run(56, "Bitir").text).toContain("Doğrusal 8 İkili 4");
    expect(run(56, "Boyut 16", "Boyut 32", "Bitir").text).toContain(
      "Doğrusal 32 İkili 6",
    );
    const valid = Array.from({ length: 27 }, (_, i) =>
      scenes[56].render([1, 0, 0, 0, i]),
    ).filter((f) => f.note.includes("geçerli"));
    expect(valid.length).toBe(6);
  });
  it("57 · farklı depolarda tam ve boş kuyruk", () => {
    expect(run(57, 4).note).toContain("Dolu");
    expect(run(57, 6).text).toContain("Dizi B C D Liste B C D");
    expect(run(57, 10).note).toContain("Boş");
    for (let n = 0; n <= 10; n++) expect(run(57, n).note).toContain("eşleşti");
  });
  it("58 · bayt sınırını geçip bir biti çevirme", () => {
    const before = run(58),
      after = run(58, "Kareyi çevir");
    expect(before.text).toContain("Bayt 14");
    expect(after.state[9] ^ before.state[9]).toBe(256);
    expect(run(58, "Sağa").text).toContain("Bayt 15");
  });
  it("59 · mesaj damgası gönderim anında sabitlenir", () => {
    expect(
      run(59, "A göndersin", "B saatini geri al", "A +1", "A +1", "B alsın")
        .state,
    ).toEqual([6, 5, 4, 1, 1]);
    expect(run(59, ...Array(6).fill("B +1"), 2).state[1]).toBe(8);
  });
  it("60 · ters teslim ve gecikmiş onay", () => {
    expect(run(60, 1).text).toContain("İşlenen 0");
    expect(run(60, 3).text).toContain("İşlenen 2");
    expect(run(60, 5).note).toContain("Bekleyen onay 0");
    expect(run(60, "Dosya yolu", 5).note).toContain("6. mesaj");
  });
  it("61 · URL parçası istek hedefine eklenmez", () => {
    expect(run(61, 1).text).toContain("sayfa4");
    expect(run(61, 1).text).toMatch(/GET \/kitap\?no=2$/);
    expect(run(61, 1).note).toContain("1 istek");
    expect(run(61, 2).text).toMatch(/GET \/kitap\?no=3$/);
  });
  it("63 · parça kimlikleri tekrar sayımı önler", () => {
    expect(run(63, 3).text).toContain("A 3 B 1 Kayıt 4");
    expect(run(63, 3, "Kimliği kapat").text).toContain("A 4 B 2 Kayıt 6");
  });
  it("65 · çekirdek yalnız kabul edilmiş kayıtları döndürür", () => {
    expect(run(65, 10).text).toContain("Kayıp 36");
    expect(run(65, "128 kayıt", 12).note).toContain("sayacı 100");
    expect(run(65, "128 kayıt", "5 ms", 10).text).toContain("Kayıp 72");
  });
  it("66 · yeni işlerin yetişmesi eski kuyruğu eritmez", () => {
    expect(run(66, 3, "2 işçi", 3).state).toEqual([2, 6, 12, 9]);
    expect(run(66, 3, "2 işçi", 3, "3 işçi", 3).state).toEqual([3, 9, 0, 18]);
  });
  it("67 · iki kopyanın yakınsaması ve tekrarlanan Berlin saati", () => {
    expect(run(67, 2).note).toContain("farklı");
    expect(run(67, 3).note).toContain("eşit");
    expect(run(67, 3).text).toMatch(
      /Berlin 02[:.]30 \/ 02[:.]30 İstanbul 03[:.]30 \/ 04[:.]30/,
    );
  });
  it("68 · aynı toplam farklı bellek trafiği", () => {
    expect(run(68, 16).text).toContain("Kaçırma 4 Toplam 120");
    expect(run(68, "Sütun", 16).text).toContain("Kaçırma 16 Toplam 120");
    expect(run(68, "Sütun", "4 blok", 16).text).toContain(
      "Kaçırma 4 Toplam 120",
    );
  });
  it("69 · doğrulama tahminleri ve üstel ağırlık", () => {
    expect(run(69).text).toContain("Ort. hata 1");
    expect(run(69, 1).text).toContain("Ort. hata 5");
    expect(run(69, 2).text).toContain("Ort. hata 0");
    expect(run(69, 2, "Etiket 11").text).toContain("Ort. hata 6,33");
    expect(run(69, "Ağırlıklar").text).toContain("Çıktı 5");
    expect(run(69, "Ağırlıklar", "8’e yaklaş").text).toContain("Çıktı 7,28");
  });
  it("70 · bekleme büyüyünce işlem süresi sıralaması değişir", () => {
    expect(run(70, 3).text).toContain("Ayrı · 10 Ortak · 4");
    expect(run(70, "Çok bekle", 3).text).toContain("Ayrı · 10 Ortak · 18");
    expect(run(70, "16 × 16", 3).note).toContain("Sonuçlar eşit");
  });
  it("71 · onay, çakışma, tekrar, kesinti ve 8 bit taşması", () => {
    const x = ["7 · +2", "Onayla"];
    expect(run(71, "7 · +2", "Kesinti").text).toContain("stok 0");
    expect(run(71, ...x, "7 · +2").note).toContain("İkinci kez eklenmedi");
    expect(run(71, ...x, "7 · +3").note).toContain("Çakışma");
    expect(run(71, ...x, "7 · +3", "8 · +3", 1, "Kesinti").text).toContain(
      "stok 5",
    );
    expect(run(71, "Yeni · 255", "9 · +1", 1, "Kesinti").text).toContain(
      "stok 256 8 bit 0 Elde 1",
    );
  });
});
