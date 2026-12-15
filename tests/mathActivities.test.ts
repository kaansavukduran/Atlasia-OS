import { describe, expect, it } from "vitest";
import { mathActivities as math } from "../src/mathActivities";

function act(id: number, ...actions: (number | string)[]) {
  const lab = math[id];
  let state = lab.initial;
  for (const action of actions) {
    for (let i = 0; i < (typeof action === "number" ? action : 1); i++) {
      const f = lab.render(state);
      const next =
        typeof action === "number"
          ? f.step
          : f.controls.find((m) => m.label === action)?.next;
      if (!next) throw Error(id + " · " + action + " · [" + state + "]");
      state = next;
    }
  }
  return { state, ...lab.render(state) };
}

describe("D02–D39 matematik atölyeleri", () => {
  it("her yol sonlu ve sayısal kalır, çizimdeki her tıklamanın karşılığı vardır", () => {
    expect(Object.keys(math).map(Number)).toEqual(
      Array.from({ length: 38 }, (_, i) => i + 2),
    );
    for (const lab of Object.values(math)) {
      const todo = [
        lab.initial,
        [],
        [NaN, Infinity, -1, 2.2],
        Array(128).fill(1e8),
      ];
      const seen = new Set<string>();
      while (todo.length) {
        const state = todo.pop()!,
          key = state.join(",");
        if (seen.has(key)) continue;
        seen.add(key);
        if (seen.size > 1500) throw Error(lab.title + " durum sınırını aştı.");
        const f = lab.render(Object.freeze(state) as number[]);
        expect(f.art + f.note, lab.title).not.toMatch(
          /undefined|\bNaN\b|Infinity|<script|onload=|onerror=/i,
        );
        expect(f.controls.length, lab.title).toBeGreaterThanOrEqual(2);
        expect(new Set(f.controls.map((m) => m.label)).size, lab.title).toBe(
          f.controls.length,
        );
        for (const [, index] of f.art.matchAll(/data-move="(.*?)"/g))
          expect(f.controls[Number(index)], lab.title).toBeDefined();
        const next = f.controls.map((m) => m.next);
        if (f.step) next.push(f.step);
        for (const v of next) {
          if (
            v.length !== lab.initial.length ||
            v.length > 128 ||
            v.some((x) => !Number.isInteger(x) || Math.abs(x) > 1e8)
          )
            throw Error(lab.title + " · " + v);
          todo.push(v);
        }
      }
      expect(seen.size, lab.title).toBeGreaterThan(4);
    }
  });
  it("02 · tekrar okuma yeni ölçü eklemez", () => {
    expect(act(2, "İki ekle", "Bir çıkar", "Yine oku").state).toEqual([
      0, 4, 1, 1,
    ]);
  });
  it("03 · altmışlık elde ve köşegen sınırları", () => {
    expect(act(3, "Altmışlı", 1).note).toContain("1 tam demet ve 0");
    expect(act(3, "Köşegen").art).toContain("1,96");
    expect(act(3, "Köşegen", "1,5 dene").art).toContain("2,25");
  });
  it("04 · her pay tek ekmeğin üçte ikisi", () =>
    expect(act(4, 3).note).toContain("4/6"));
  it("05 · kırmızı yuvarlak tersine örnek olur", () =>
    expect(act(5, "Kırmızıyı yuvarla", "Yuvarlakları seç").note).toContain(
      "uymuyor",
    ));
  it("06 · çıkarma ve bölüm kalanı aynı EBOB’u verir", () => {
    expect(act(6, 3).state).toEqual([4, 0]);
    expect(act(6, "Kalanı bul", "Kalanı bul").state).toEqual([4, 0]);
  });
  it("07 · alt ve üst sınırlar π değerine yaklaşır", () => {
    expect(act(7).note).toContain("3,4641");
    expect(act(7, 4).note).toContain("3,14103");
  });
  it("08 · iki denklemde ücretler yerine konur", () =>
    expect(act(8, 2).note).toContain("3 + 3 + 2 = 8"));
  it("09 · takvim ve saf yirmilik elde değerleri farklı", () => {
    const top = (action: string[]) =>
      act(9, ...action, 1).art.replace(/<[^>]+>/g, " ");
    expect(top(["359 gün"])).toMatch(/360 gün\s+1 /);
    expect(top(["359 gün", "Saf yirmilik"])).toMatch(/400 gün\s+0 /);
    expect(top(["399 gün", "Saf yirmilik"])).toMatch(/400 gün\s+1 /);
  });
  it("10 · çeyrek turda oran 1 kalır", () => {
    expect(act(10, 3).note).toContain("yükseklik 2. Oran 1");
    expect(act(10, 3, "Yarıçap 1").note).toContain("yükseklik 1. Oran 1");
  });
  it("11 · net değişmez ve sıfıra bölüm tanımsız", () => {
    expect(act(11, 2).state).toEqual([0, 3, 0]);
    expect(act(11, 2, "Sıfıra böl").note).toContain("tanımsız");
  });
  it("12 · iki tarafa aynı işlemi uygular", () =>
    expect(act(12, 2).note).toContain("2 × 4 + 3 = 11"));
  it("13 · konum ve birim fiyat", () => {
    expect(act(13, "Sıfırı sil").art).toContain(">34<");
    expect(act(13, "Kumaş al", 2).art).toContain("5 × 4 = 20");
  });
  it("14 · iki i çarpımı tek −1 çarpımı ile eşdeğer", () =>
    expect(act(14, 2).state).toEqual(act(14, "−1 ile çarp").state));
  it("15 · üç kesir biti ile bir veya iki kez yuvarlama değişir", () => {
    expect(math[15].render([1, 0]).note).toContain("0,375 TL");
    expect(math[15].render([1, 1]).note).toContain("0,25 TL");
  });
  it("16 · üs toplamı çarpımı verir", () =>
    expect(act(16).art).toContain("4 × 8 = 32"));
  it("17 · aynı girdiye iki farklı çıktı", () =>
    expect(act(17, 2, "İkinci kural").note).toContain("çıktı 5 ve 2"));
  it("18 · çark ve elde toplamı her adımda korunur", () => {
    for (const [n, text] of [
      "99 + 1",
      "90 + 10",
      "0 + 100",
      "100 + 0",
    ].entries())
      expect(act(18, n).art).toContain(text + " = 100");
  });
  it("19 · eş olasılıklı dalları sayar", () => {
    expect(act(19).note).toContain("3/4");
    expect(act(19, "İki zar").note).toContain("6/36");
  });
  it("20 · sol uç yaklaşımı ve eğim", () => {
    for (const [n, area] of ["0,5", "0,75", "0,875"].entries())
      expect(act(20, n).note).toContain("toplamı " + area);
    expect(act(20, 1, "Konum grafiği").note).toContain("hız 2,25");
  });
  it("21 · 15+1 taşma biti bırakır", () => {
    expect(act(21).note).toContain("1101");
    expect(act(21, 3).note).toContain("Taşma");
  });
  it("22 · her başlangıçtan gezi en fazla altı köprü kullanır", () => {
    let max = 0;
    function walk(state: number[], depth: number) {
      max = Math.max(max, depth);
      for (const m of math[22].render(state).controls)
        if (m.next[1]) walk(m.next, depth + 1);
    }
    for (let i = 0; i < 4; i++) walk([i, 0], 0);
    expect(max).toBe(6);
  });
  it("23 · ters koşulların paydaları farklıdır", () => {
    expect(act(23).note).toContain("8/17");
    expect(act(23, "Grubu değiştir").note).toContain("8/10");
    expect(math[23].render([0, 0, 0]).note).toContain("tanımsız");
  });
  it("24 · farklı sayaçlar aynı yuvaya gelir", () => {
    for (const n of [8, 11]) expect(act(24, n).note).toContain("kalan 2");
  });
  it("25 · tek delik yalnız orta satırda veya üçünde görünür", () => {
    expect(act(25, 3, "Deliği değiştir").art.match(/<circle/g)).toHaveLength(
      10,
    );
    expect(
      act(25, "Üç kez tekrarla", "Deliği değiştir").art.match(/<circle/g),
    ).toHaveLength(12);
  });
  it("26 · hata kareleri ve aykırı değer", () => {
    expect(act(26).note).toContain("toplamı 2");
    expect(act(26, "Tahmin −1").note).toContain("toplamı 5");
    expect(act(26, "9’u ekle").note).toContain("Ortalama 4,5, ortanca 3,5");
  });
  it("27 · yuvarlanan orta nokta aynı kaldığında durur", () => {
    expect(act(27, 4).note).toContain("0,0625");
    expect(act(27, "Bir ondalık", 3).step).toBeUndefined();
  });
  it("28 · dört aralıkta iki farklı dalganın örnekleri aynı", () => {
    const a = act(28, 3).art,
      b = act(28, "İkinciyi ekle", 3).art;
    expect(a).not.toEqual(b);
    const heights = (s: string) =>
      Array.from(s.matchAll(/cy="([^"]+)"/g), (m) => Math.round(Number(m[1])));
    expect(heights(a)).toEqual(heights(b));
  });
  it("29 · sabit gerilimde akım yarıya iner", () => {
    expect(act(29).note).toContain("2 mA");
    expect(act(29, "Direnç × 2").note).toContain("1 mA");
  });
  it("30 · boş liste denetimi ve son toplam", () => {
    expect(act(30, 3).note).toContain("Toplam 6");
    expect(act(30, "Listeyi boşalt").step).toBeUndefined();
    expect(act(30, "Listeyi boşalt", "Sonda denetle", 1).note).toContain(
      "Hata",
    );
  });
  it("31 · dik oklar sıfır noktasal çarpım verir", () =>
    expect(act(31, "B dik olsun").note).toContain("= 0"));
  it("32 · akım ve gerilim dengesi", () => {
    expect(act(32).note).toContain("5 = 2 + 3 mA");
    expect(act(32).art).toContain("+6 V − 6 V = 0 V");
  });
  it("33 · dönüşüm sırası ve dört dönüş", () => {
    expect(act(33, 2).note).toContain("→ (0, 2)");
    expect(act(33, "İşlem sırası", 2).note).toContain("→ (0, 1)");
    expect(
      act(33, "Başlangıç oku", "İşlem sırası", "İşlem sırası", 4).note,
    ).toContain("→ (2, 1)");
  });
  it("34 · De Morgan eşitliği dört girişte de geçerli", () => {
    const output = (rule: number, row: number) =>
      math[34].render([rule, row]).note.split("sonucu ")[1];
    for (let i = 0; i < 4; i++) expect(output(3, i)).toEqual(output(4, i));
  });
  it("35 · çift sayının tersi", () =>
    expect(act(35, 1, "Yönü çevir").note).toContain("12 ÷ 2 = 6"));
  it("36 · ham, tekil kimlik ve benzersiz saat farklı sayımlar verir", () => {
    for (const [i, n] of [3, 2, 1].entries())
      expect(math[36].render([3, i]).note).toContain(n + " teslimat");
  });
  it("37 · ortak görevlerde ortalama, ortanca, en büyük süre", () =>
    expect(act(37, "Aynı işler").note).toContain(
      "A 8,2 / 6 / 22 ve B 5,6 / 5 / 9",
    ));
  it("38 · iki ekleme tekliği korur, dokuz erişilebilir", () =>
    expect(act(38, "Hedef 9", 4).note).toContain("Hedefe ulaştın"));
  it("39 · birleşim, kesişim ve koşullu olasılıklar", () => {
    for (const [i, value] of ["4/6", "2/6", "2/3"].entries())
      expect(act(39, i).note).toContain(value);
    expect(act(39, "B olayını değiştir", 2).note).toContain("bağımsız");
  });
});
