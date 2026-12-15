import { describe, it, expect } from "vitest";
import { replay } from "../src/session";
import { softwareActivities as all } from "../src/softwareActivities";

function play(id: number, ...actions: (number | string)[]) {
  const lab = all[id];
  let state = lab.initial.slice();
  const choose = (label?: string) => {
    const frame = lab.render(state);
    const next = label
      ? frame.controls.find((m) => m.label === label)?.next
      : frame.step;
    if (!next)
      throw Error(
        `Activity ${id}, unavailable ${label ?? "step"} from [${state}]`,
      );
    state = next;
  };
  for (const a of actions)
    if (typeof a === "string") choose(a);
    else for (let i = 0; i < a; i++) choose();
  return { state, ...lab.render(state) };
}

describe("19 özgün yazılım deneyi", () => {
  it("Göster her deneyde sonlu bir yol izler, kayıttan aynı deney açılır", () => {
    const steps = [2, 3, 5, 6, 3, 2, 8, 5, 5, 2, 3, 9, 7, 7, 3, 5, 3, 4, 8];
    for (const [i, n] of steps.entries()) {
      const lab = all[i + 1];
      const history = replay(lab, Array(15).fill(-1));
      expect(history.length, lab.title).toBe(n + 1);
      expect(lab.render(history[n]).step).toBeUndefined();
      expect(history[n]).toEqual(play(i + 1, n).state);
    }
    expect(play(18, 4).state).toEqual([2, 1, 1, 1]);
    expect(play(12, 9).state.slice(0, 3)).toEqual([0, 2, 1]);
  });
  it("tüm deneylerde sayısal ve sınırlı durum, açıklama ve eylem var", () => {
    expect(Object.keys(all).map(Number)).toEqual(
      Array.from({ length: 19 }, (_, i) => i + 1),
    );
    for (const lab of Object.values(all)) {
      const pending = [
        lab.initial,
        [],
        Array(128).fill(1e8),
        [NaN, Infinity, -12, 1.2],
      ];
      const visited = new Set<string>();
      while (pending.length && visited.size < 140) {
        const state = pending.shift()!;
        const key = JSON.stringify(state);
        if (visited.has(key)) continue;
        visited.add(key);
        const frame = lab.render(state);
        expect(frame.art + " " + frame.note, lab.title).not.toMatch(
          /undefined|NaN|Infinity|<script|onload=/,
        );
        expect(frame.controls.length).toBeGreaterThan(0);
        for (const hit of frame.art.matchAll(/data-move="(\d+)"/g))
          expect(frame.controls[Number(hit[1])], lab.title).toBeDefined();
        const children = frame.controls.map((m) => m.next);
        if (frame.step) children.push(frame.step);
        for (const v of children) {
          expect(v.length).toBeLessThanOrEqual(128);
          expect(
            v.every((k) => Number.isInteger(k) && Math.abs(k) <= 1e8),
          ).toBe(true);
          pending.push(v);
        }
      }
    }
  });
  it("1 · ASCII biti değişir, Ş iki UTF-8 baytı kullanır", () => {
    expect(play(1, "Biti çevir").art).toContain("<b>L</b>");
    expect(play(1, "Ş’yi yükle").art).toContain("C5 9E");
  });
  it("2 · denetim yeri boş listeyi, eşitlik eşik değerini etkiler", () => {
    expect(play(2, 2).art).toContain("Evet");
    expect(play(2, 2, "> 3 kullan").art).toContain("Hayır");
    expect(play(2, "Listeyi boşalt").step).toBeUndefined();
    expect(play(2, "Listeyi boşalt", "Sonda denetle", 1).note).toContain(
      "Okunacak sepet",
    );
  });
  it("3 · sıfır kaybolmadan hatayı en küçük girdiyle giderir", () => {
    const reduce = Array(3).fill("Bir satır azalt");
    expect(play(3, ...reduce).note).toContain("0 satır gördüm");
    expect(play(3, ...reduce, "Öneriyi oku", "Sıfırı kabul et").art).toContain(
      "Kayıp</small><b>0",
    );
  });
  it("4 · aynı nesneyi artırır, diğer nesne kendi değerini korur", () => {
    expect(play(4, "B’yi A’ya bağla", "B’yi artır").note).toContain(
      "A = 1, B = 1",
    );
    expect(
      play(4, "B’yi A’ya bağla", "B’yi artır", "B’yi ayır").note,
    ).toContain("A = 1, B = 0");
  });
  it("5 · kapasite iki gösterimde de korunur", () => {
    expect(play(5, "Ekle", "Ekle").note).toBe(
      play(5, "Listeye geçir", "Ekle", "Ekle").note,
    );
    expect(play(5, "Çıkar", "Çıkar", "Çıkar").state[0]).toBe(0);
  });
  it("6 · komşu sayısı ve ağırlık farklı rotalar verebilir", () => {
    expect(play(6).note).toContain("A → C");
    expect(play(6, "Mesafeyi azalt").note).toContain("A → B → C");
    expect(play(6, "Mesafeyi azalt", "Doğrudan yolu 4 yap").note).toContain(
      "A → C",
    );
  });
  it("7 · büyütme kopyalanan öğeyi korur", () => {
    const run = play(
      7,
      "Değeri artır",
      "Değeri artır",
      "Sona ekle",
      "Sona ekle",
      "Sonraki indis",
    );
    expect(run.note).toContain("140");
    expect(run.art).toContain(">9</text>");
  });
  it("8 · okuma boyutu korur ve son konan ilk çıkar", () => {
    const run = play(8, "11 koy", "42 koy", "Tepeyi oku", "Çıkar");
    expect(run.note).toContain("42 çıktı");
    expect(run.state).toEqual([1, 2, 42, 11]);
  });
  it("9 · ilk yuva yeniden kullanıldığında okuma konumu farklıdır", () => {
    expect(play(9, 5).note).toContain("B, C, D");
    expect(play(9, 5, "İlkini çıkar").note).toContain("C, D");
  });
  it("10 · yanlış sıradaki atamalar döngü üretir", () => {
    expect(play(10, 2).note).toContain("A → B → C");
    expect(
      play(10, "A’yı B’ye bağla", "B’ye A’nın hedefini kopyala").note,
    ).toContain("Döngü");
  });
  it("11 · aynı test girişi ile yeniden çalıştır", () => {
    expect(play(11, 3).note).toContain("0, 0, 1");
    expect(play(11, 3, "k = i yap", 3).note).toContain("Beklenen 6, bulunan 6");
  });
  it("12 · yeniden açılış belleği temizler, benzersizlik yinelenen kimliği engeller", () => {
    const run = play(
      12,
      "P7 ekle",
      "Dosya seç",
      "P7 ekle",
      "P7 ekle",
      "Tablo seç",
      "P7 ekle",
      "P7 ekle",
      "Yeniden aç",
    );
    expect(run.state.slice(0, 3)).toEqual([0, 2, 1]);
  });
  it("13 · paketi geri almak kalıcı fazla kaydı silmez", () => {
    const run = play(
      13,
      "Paket 2’yi kur",
      "İstek gönder",
      "Paket 1’e dön",
      "İstek gönder",
      "Test et",
    );
    expect(run.note).toContain("2 istek, 3 satır, 1 fazla");
  });
  it("14 · 7 araması yedi düğümden üçe iner", () => {
    expect(play(14, 7).note).toContain("7 ziyaret");
    expect(play(14, 7, "Önce ortancayı ekle").note).toContain(
      "3 ziyaret · 4 → 6 → 7",
    );
  });
  it("15 · URL parçası istek satırına eklenmez, sorgu eklenir", () => {
    expect(play(15, "Sayfa işareti").art).toContain("GET /kitap?no=2 HTTP/1.1");
    expect(play(15, "Kitap numarası").art).toContain(
      "GET /kitap?no=5 HTTP/1.1",
    );
  });
  it("16 · tekrarlar ve eksik ölçüm ayrı, geç teslim sayılır", () => {
    const run = play(16, 5);
    expect(run.art).toContain("Ham toplam</small><b>12");
    expect(run.art).toContain("Tekil toplam</small><b>10");
    expect(run.art).toContain("Eksik</small><b>1");
    expect(play(16, 2, "Toplu işle").note).toContain("0 işlendi");
    expect(play(16, 5, "ELT uygula").note).toContain("5 satır");
  });
  it("17 · aynı duvar saati Berlin’de iki kez gösterilir", () => {
    expect(play(17).note).toContain("02:30");
    expect(play(17, "Bir saat ileri").note).toContain("02:30");
    expect(play(17, "İstanbul’u göster", "Bir saat ileri").note).toContain(
      "04:30",
    );
  });
  it("18 · hazırlanan A kaydedilir, uzak C ve yerel B ayrı kalır", () => {
    const run = play(
      18,
      "Hazırla",
      "Dosyayı B yap",
      "Kayıt oluştur",
      "Uzak dalı al",
    );
    expect(run.state).toEqual([2, 1, 1, 1]);
    expect(run.art).toContain("uzak · C");
  });
  it("19 · eşit kapasite kuyruğu korur, talep düşünce boş yer oluşur", () => {
    expect(play(19, 1, "İkinciyi aç", 1).state.slice(3, 6)).toEqual([4, 3, 0]);
    expect(
      play(19, 1, "İkinciyi aç", 1, "Talebi 0 yap", 1).state.slice(3, 6),
    ).toEqual([0, 5, 4]);
  });
});
