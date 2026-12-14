import { esc, seq } from "./common";
import { hex } from "./machine";

type Segment = { at: number; size: number; scope: string };
export type Memory = { stack: string[]; heap: Segment[]; note: string };
export const emptyMemory = (): Memory => ({
  stack: ["main"],
  heap: [],
  note: "main çağrısıyla başladık. Her kare bir işlevin yerel bilgisini tutar.",
});
export function memoryStep(value: Memory, op: string, size: number): Memory {
  const stack = [...value.stack],
    heap = [...value.heap];
  let note = "";
  if (op === "call") {
    if (stack.length >= 6) note = "Model en çok altı çağrı karesi gösterir.";
    else {
      stack.push("f" + stack.length);
      note =
        stack.at(-1) +
        " için bir çağrı karesi açıldı. Dönüş adresi gibi bilgiler burada tutulur.";
    }
  } else if (op === "ret") {
    if (stack.length === 1)
      note = "Bu deneyde main etkin kalıyor. Önce başka bir işlev çağır.";
    else {
      const old = stack.pop();
      note =
        old +
        " çağrısı bitti. Yerel değişkenlerin ömrü sona erdi. Dinamik alanlar free çağrısına kadar ayrılmış kalır.";
    }
  } else if (op === "malloc") {
    if (!Number.isInteger(size) || size < 1 || size > 16)
      note = "1 ile 16 arasında tam sayı gir.";
    else {
      const at = seq(17 - size).find((i) =>
        heap.every((s) => i >= s.at + s.size || i + size <= s.at),
      );
      if (at === undefined)
        note =
          "NULL döndü. İstek için " + size + " baytlık bitişik boşluk yok.";
      else {
        heap.push({ at, size, scope: stack.at(-1)! });
        note =
          hex(at + 8192, 4) +
          " başlangıcından " +
          size +
          " bayt ayrıldı. Model birer baytlık hizalamayla ilk uygun aralığı seçiyor.";
      }
    }
  } else {
    const i = heap.findIndex((s) => s.at === Number(op));
    if (i >= 0) {
      const [s] = heap.splice(i, 1);
      note =
        hex(s.at + 8192, 4) +
        " adresindeki " +
        s.size +
        " bayt yeniden kullanılabilir. O alana eski işaretçiyle erişmek artık geçersiz.";
    }
  }
  return { stack, heap, note };
}

export type Proc = {
  id: number;
  parent: number;
  program: string;
  status: "hazır" | "bekliyor" | "bitti";
};
export const shellProc = (): Proc => ({
  id: 1,
  parent: 0,
  program: "kabuk",
  status: "hazır",
});
export type Processes = { rows: Proc[]; next: number; note: string };
export const initialProcesses = (): Processes => ({
  rows: [shellProc()],
  next: 2,
  note: "Kabuk, bu modelin başlangıç süreci. Yeni bir iş için önce fork kullan.",
});
export function processStep(
  state: Processes,
  id: number,
  op: string,
): Processes {
  const rows = state.rows.map((p) => ({ ...p }));
  const p = rows.find((p) => p.id === id)!;
  let next = state.next,
    note = "";
  if (!p || p.status !== "hazır")
    note = "Yalnızca hazır bir süreç işlem yapabilir.";
  else if (op === "fork") {
    if (rows.length >= 10)
      note = "Ekranda en çok 10 süreç var. Biten çocuğu wait ile topla.";
    else {
      rows.push({ ...p, id: next, parent: id });
      note =
        "Ebeveyn " +
        id +
        " için dönüş " +
        next +
        ", çocuk " +
        next +
        " için 0. Aynı programı artık iki ayrı süreç yürütür.";
      next++;
    }
  } else if (op === "exec") {
    p.program = p.program === "listele" ? "say" : "listele";
    note =
      "PID " +
      id +
      " korundu. Program görüntüsü " +
      p.program +
      " ile değişti. Yeni bir süreç doğmadı.";
  } else if (op === "wait") {
    const done = rows.findIndex((c) => c.parent === id && c.status === "bitti");
    if (done >= 0)
      note =
        "Biten çocuk " +
        rows.splice(done, 1)[0].id +
        " için çıkış durumu alındı ve kayıt kaldırıldı.";
    else if (rows.some((c) => c.parent === id)) {
      p.status = "bekliyor";
      note =
        "Bu süreç artık hazır değil. Bir çocuk bitene kadar zamanlayıcı onu seçmeyecek.";
    } else note = "Beklenebilecek çocuk yok. Önce fork ile bir çocuk oluştur.";
  } else if (id === 1) note = "Kök kabuk bu deney boyunca açık kalır.";
  else {
    const parent = rows.find((r) => r.id === p.parent)!;
    rows.filter((c) => c.parent === id).forEach((c) => (c.parent = 1));
    if (parent.status === "bekliyor") {
      parent.status = "hazır";
      rows.splice(rows.indexOf(p), 1);
      note =
        id +
        " bitti. Bekleyen ebeveyn " +
        parent.id +
        " çıkış durumunu aldı ve yeniden hazır.";
    } else {
      p.status = "bitti";
      note =
        id +
        " bitti. Ebeveyn " +
        parent.id +
        " wait çağırana dek çıkış kaydı (zombi) tutulur.";
    }
  }
  return { rows, next, note };
}
export function sideLab(root: HTMLElement, kind: string) {
  const memory = ["pointer", "fs"].includes(kind);
  if (!memory && !["structures", "scheduler", "os", "git"].includes(kind))
    return;
  const details = document.createElement("details");
  details.className = "lab-side";
  root.append(details);
  if (kind === "git") {
    details.innerHTML =
      '<summary>Dosyanın Git kimliğini hesapla</summary><label>Dosya içeriği<textarea rows="2" maxlength="4096">Merhaba</textarea></label><p>SHA-1 kullanan bir depoda blob nesnesi, başlık ve dosyanın UTF-8 baytlarından oluşur. Sonuna kendiliğinden satır sonu eklenmez.</p><output></output>';
    const src = details.querySelector("textarea")!,
      output = details.querySelector("output")!;
    async function hash() {
      const input = src.value,
        encoder = new TextEncoder(),
        size = encoder.encode(input).length;
      try {
        const bytes = await crypto.subtle.digest(
          "SHA-1",
          encoder.encode("blob " + size + "\0" + input),
        );
        if (src.value === input)
          output.textContent =
            "blob " +
            size +
            " + sıfır baytı + içerik → " +
            Array.from(new Uint8Array(bytes), (b) =>
              b.toString(16).padStart(2, "0"),
            ).join("");
      } catch {
        output.textContent =
          "Bu tarayıcıda özet hesaplamak için güvenli bağlantı (HTTPS) gerekiyor.";
      }
    }
    src.oninput = hash;
    void hash();
    return;
  }
  const start = () => (memory ? emptyMemory() : initialProcesses());
  let past: Array<Memory | Processes> = [start()];
  details.innerHTML =
    "<summary>" +
    (memory ? "Yığın ve dinamik bellek" : "Süreç ağacı") +
    " · bağımsız deney</summary><p>" +
    (memory
      ? "Bir işlev çağır, dinamik alan iste ve işlevden dön. Ayrılan alanı geri vermek için adresiyle free kullan. Bu model yığın ile öbek (heap) ömrünü ayrı izler."
      : "Bir süreç seçip fork ile kopyala. Çocukta exec, ebeveynde wait, ardından çocukta exit komutunu dene. Bu küçük UNIX modelinde yetim çocukları 1 numaralı süreç devralır.") +
    '</p><div class="side-actions">' +
    (memory
      ? '<button data-step="call">İşlev çağır</button><button data-step="ret">Dön</button><label>Bayt <input type="number" min="1" max="16" value="4"></label><button data-step="malloc">malloc</button>'
      : "<label>Süreç <select></select></label>" +
        ["fork", "exec", "wait", "exit"]
          .map((s) => '<button data-step="' + s + '">' + s + "</button>")
          .join("")) +
    '<button data-step="back">Geri</button><button data-step="reset">Başa dön</button></div><div class="lab-view"></div><output></output>';
  const view = details.querySelector<HTMLElement>(".lab-view")!,
    select = details.querySelector("select");
  function draw() {
    const current = past.at(-1)!;
    details.querySelector("output")!.textContent = current.note;
    details
      .querySelector("[data-step=back]")!
      .toggleAttribute("disabled", past.length === 1);
    if ("stack" in current) {
      view.innerHTML =
        '<h4>Çağrı yığını · sağ uç tepede</h4><div class="trace-values">' +
        current.stack.map((s) => "<code>" + s + "</code>").join(" → ") +
        '</div><h4>Öbek · 16 bayt</h4><div class="trace-values trace-heap">' +
        seq(16)
          .map((i) => {
            const block = current.heap.find(
              (s) => i >= s.at && i < s.at + s.size,
            );
            return (
              '<code class="' +
              (block ? "marked" : "") +
              '"><small>' +
              hex(8192 + i, 4) +
              "</small>" +
              (block?.scope ?? "boş") +
              "</code>"
            );
          })
          .join("") +
        '</div><div class="side-actions">' +
        current.heap
          .map(
            (s) =>
              '<button data-step="' +
              s.at +
              '">free(' +
              hex(8192 + s.at, 4) +
              ")</button>",
          )
          .join("") +
        "</div>";
    } else if (select) {
      const last = Number(select.value);
      select.innerHTML = current.rows
        .map(
          (p) =>
            '<option value="' +
            p.id +
            '" ' +
            (p.id === last ? "selected" : "") +
            ">PID " +
            p.id +
            "</option>",
        )
        .join("");
      const children = (parent: number): string =>
        current.rows
          .filter((p) => p.parent === parent)
          .map((p) => {
            const subtree = children(p.id);
            return (
              '<li><code class="' +
              (p.id === Number(select.value) ? "marked" : "") +
              '">PID ' +
              p.id +
              " · " +
              esc(p.program) +
              " · " +
              p.status +
              "</code>" +
              (subtree ? "<ul>" + subtree + "</ul>" : "") +
              "</li>"
            );
          })
          .join("");
      view.innerHTML =
        '<div class="process-tree"><ul>' + children(0) + "</ul></div>";
    }
  }
  if (select) select.onchange = draw;
  details.onclick = (e) => {
    const op = (e.target as HTMLElement).closest<HTMLElement>("[data-step]")
      ?.dataset.step;
    if (!op) return;
    const current = past.at(-1)!;
    if (op === "reset") past = [start()];
    else if (op === "back") past.pop();
    else
      past.push(
        "stack" in current
          ? memoryStep(
              current,
              op,
              details.querySelector("input")!.valueAsNumber,
            )
          : processStep(current, Number(select!.value), op),
      );
    if (past.length > 100) past.shift();
    draw();
  };
  draw();
}
