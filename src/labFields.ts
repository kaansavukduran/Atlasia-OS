import { esc, icon } from "./common";
import { letter } from "./experiments";

// Form controls and the advanced editor share the same v1 text format.
type Field =
  [string, number, number, number?] | [string, "text"] | [string, string[]];
const fields: Record<string, Field[]> = {
  scheduler: [["Zaman dilimi", 1, 30]],
  pointer: [
    ["İlk eleman", 0, 255],
    ["İndis", 0, 3],
    ["Yeni değer", 0, 255],
  ],
  orbit: [
    ["Zaman adımı", 0.001, 1, 0.001],
    ["Başlangıç hızı", 0, 2, 0.001],
    ["Adım sayısı", 1, 500],
  ],
  cobol: [
    ["Kayıt · 7 rakam", "text"],
    ["Kesir basamağı", 0, 6],
  ],
  network: [
    ["Veri · bayt", 1, 32],
    ["Parça · bayt", 1, 32],
    ["Kayıp parça", 0, 32],
  ],
  fs: [["Blok · bayt", 1, 64]],
  paging: [
    ["Çerçeve sayısı", 1, 8],
    ["Sayfa sırası · 0–255", "text"],
  ],
  sort: [["Sıralanacak değerler · 0–999", "text"]],
  db: [
    ["Aranan anahtar", 0, 999],
    ["Kayıt anahtarları · 0–999", "text"],
  ],
  ipc: [
    ["İstek yolu", ["mesaj", "çağrı"]],
    ["Dosya adı", "text"],
  ],
  structures: [
    ["Çıkarma sırası", ["FIFO", "LIFO"]],
    ["Öğeler ve çıkarma adımları", "text"],
  ],
};
const hint: Record<string, string> = {
  scheduler:
    "Süreleri 1–30 birim arasında seç. İlk görev A. Her kutu bir zaman birimini gösterir.",
  pointer:
    "Dört hücre 0’dan 3’e numaralanır. Yeni değer yalnızca seçilen hücreye yazılır.",
  orbit:
    "Birim uzaklıktan başla. Zaman adımı 0,001–1, hız 0–2, tur sayısı en fazla 500.",
  cobol:
    "Öndeki sıfırları koru. Virgülü yazma, sağda kaç rakamın kesir olduğunu seç.",
  network: "Kayıp parça için 0 kaybı kapatır. İlk parçayı düşürmek için 1 yaz.",
  fs: "Diskte 16 blok var. Her dosya için ayrı boyut gir. Dosyalar sırayla yerleştirilir.",
  paging:
    "Sayfa numaralarını boşlukla ayır. 1–8 çerçeve ve en fazla 31 erişim kullan.",
  sort: "En fazla 12 sayı yaz, aralarına birer boşluk koy.",
  db: "En fazla 31 anahtarı boşlukla ayır. Aramadan önce küçükten büyüğe sıralanırlar.",
  ipc: "Mesaj, ayrı hizmetler üzerinden gider. Çağrı, çekirdek içindeki işlevleri kullanır.",
  structures:
    "Öğeleri boşlukla ayır. Çıkarmak için kısa çizgi (-) yaz. FIFO ilk ekleneni, LIFO son ekleneni çıkarır.",
  make: "Son derlemeden beri değişen dosyaları seç. Üstteki dosyaları kullanan hedefleri aşağı doğru izle.",
  shell:
    "İlk satıra komutları, altına dosyanın satırlarını yaz. Komutları | işaretiyle bağla.",
  os: "Her satır bir kabuk komutu. yaz satırında program satırlarını noktalı virgülle ayır.",
  git: "Her satıra bir komut ve ad ekle. commit kayıt oluşturur, branch dal açar, switch dalı seçer, merge birleştirir.",
  rust: "Her satıra bir işlem yaz. oku ve yaz ödünç alır, bırak ödünçleri sonlandırır, taşı b yeni sahibi belirler.",
  compiler:
    "Düzenlediğin Atlas kaynağının çeviri adımlarını izle. Son kare Atlas-8’in çıktısıdır.",
};
const makeFiles = ["main.c", "math.c", "math.h", "main.o", "math.o"];
const groups = ["sort", "paging", "db", "structures"];
export const structured = (kind: string) =>
  Object.hasOwn(fields, kind) || kind === "make";
export const fieldHint = (kind: string) => hint[kind];
export function labFields(
  host: HTMLElement,
  kind: string,
  source: HTMLTextAreaElement,
  run: (message?: string) => void,
) {
  const dynamic = kind === "scheduler" || kind === "fs",
    min = kind === "scheduler" ? 3 : 2,
    max = kind === "scheduler" ? 7 : 10;
  const wrapper = source.closest("details")!;
  function render() {
    const list = source.value.trim().split(/\s+/).filter(Boolean);
    if (kind === "make") {
      host.innerHTML =
        "<fieldset><legend>Değişen dosyalar</legend>" +
        makeFiles
          .map(
            (name) =>
              '<label><input type="checkbox" value="' +
              name +
              '" ' +
              (list.includes(name) ? "checked" : "") +
              ">" +
              name +
              "</label>",
          )
          .join("") +
        "</fieldset>";
      if (list.some((x) => !makeFiles.includes(x))) wrapper.open = true;
      return;
    }
    const config = [...fields[kind]];
    if (dynamic) {
      for (let i = 1; i < Math.max(min, Math.min(max, list.length)); i++) {
        config.push(
          kind === "scheduler"
            ? ["Görev " + letter(i - 1) + " süresi", 1, 30]
            : ["Dosya " + letter(i - 1) + " · bayt", 1, 64],
        );
      }
    } else if (groups.includes(kind))
      list.splice(
        config.length - 1,
        Infinity,
        list.slice(config.length - 1).join(" "),
      );
    if (list.length > config.length) wrapper.open = true;
    host.innerHTML =
      config
        .map(([name, type, end, step], i) => {
          const v = list[i] ?? "";
          const control = Array.isArray(type)
            ? '<select required><option value="" disabled ' +
              (type.includes(v) ? "" : "selected") +
              ">Seç</option>" +
              type
                .map(
                  (x) =>
                    "<option " +
                    (v === x ? "selected" : "") +
                    ">" +
                    x +
                    "</option>",
                )
                .join("") +
              "</select>"
            : '<input value="' +
              esc(v) +
              '" required ' +
              (type === "text"
                ? 'type="text" maxlength="4096"' +
                  (kind === "cobol" ? ' inputmode="numeric"' : "")
                : 'type="number" min="' +
                  type +
                  '" max="' +
                  end +
                  '" step="' +
                  (step ?? 1) +
                  '"') +
              ">";
          return (
            '<label class="' +
            (type === "text" ? "wide" : "") +
            '">' +
            name +
            control +
            "</label>"
          );
        })
        .join("") +
      (dynamic
        ? '<div><button type="button" data-count="-1" aria-label="Son ' +
          (kind === "scheduler" ? "görevi" : "dosyayı") +
          ' kaldır" ' +
          (config.length <= min ? "disabled" : "") +
          ">" +
          icon("Minus") +
          '</button><button type="button" data-count="1" ' +
          (config.length >= max ? "disabled" : "") +
          ">" +
          icon("Plus") +
          (kind === "scheduler" ? "Görev" : "Dosya") +
          "</button></div>"
        : "");
  }
  function change(delta = 0) {
    const controls = Array.from(
      host.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
        "input,select",
      ),
    );
    const values = controls
      .filter((x) => x.type !== "checkbox" || (x as HTMLInputElement).checked)
      .map((x) => x.value.trim());
    if (delta === -1) {
      controls.pop();
      values.pop();
    }
    if (delta === 1) values.push(kind === "scheduler" ? "4" : "8");
    const bad = controls.find((c) => !c.validity.valid);
    if (bad) {
      const name = bad.parentElement?.firstChild?.textContent;
      run(
        name +
          " için " +
          (bad.type === "number"
            ? bad.getAttribute("min") +
              "–" +
              bad.getAttribute("max") +
              " aralığında geçerli bir değer gir."
            : "bir değer gir."),
      );
      return;
    }
    if (values.join(" ").length > 4096)
      return run("Toplam girdi en fazla 4096 karakter olabilir.");
    source.value = values.join(" ");
    if (delta) {
      render();
      if (delta > 0) Array.from(host.querySelectorAll("input")).at(-1)?.focus();
      else host.querySelector<HTMLButtonElement>('[data-count="1"]')?.focus();
    }
    run();
  }
  host.oninput = () => change();
  host.onclick = (e) => {
    const value = (e.target as HTMLElement).closest<HTMLElement>("[data-count]")
      ?.dataset.count;
    if (value) change(Number(value));
  };
  render();
  return render;
}
