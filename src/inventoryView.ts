import { state, save } from "./storage";
import {
  emptyJournal,
  inventoryKey,
  widthProgram,
  limit,
  readJournal,
  replay,
  stockProgram,
  transact,
  type Journal,
} from "./inventory";

export const inventoryHtml = `<button data-inventory-open aria-controls="inventory" aria-expanded="false" class="primary">Stok defterini aç</button>
  <section id="inventory" hidden>
    <h3>Bitirme projesi · Tahıl ambarı</h3>
    <p>Her teslimatın bir fiş numarası var. Aynı fişi iki kez gönder. Sonra miktarı değiştirip yeniden gönder. Stok neden artmadı?</p>
    <div class="project-grid">
      <div>
        <strong data-stock-total aria-live="polite"></strong>
        <form class="project-bar" data-stock-form>
          <label>Fiş <input name="receipt" type="number" min="1" max="9999" value="7" required></label>
          <label>Çuval <input name="amount" type="number" min="-255" max="255" value="2" required></label>
          <button type="submit" class="primary" data-stock-add>Fişi işle</button>
          <button type="button" data-stock-crash>Onay öncesi kes</button>
        </form>
        <small>Giriş için 2, çıkış için −2 yazabilirsin. Her yeni işlemde fiş numarasını değiştir. Kesinti deneyi yalnız ilk kaydı yazar. Sayfayı yenilediğinde onaysız fişler stoğa katılmaz.</small>
        <p role="status" data-stock-status></p>
        <div class="project-bar">
          <button data-stock-example>Tekrar deneyi</button>
          <button data-stock-boundary>255 + 1 deneyi</button>
          <button data-stock-undo disabled>Önceki deftere dön</button>
        </div>
        <small>Deneyler ayrı bir defter açar. Son açtığın iki defter arasında geçiş yapabilirsin. Daha eski defterleri korumak için günlüğü indir.</small>
      </div>
      <div>
        <h4>Fiş günlüğü</h4>
        <div data-stock-log aria-live="polite"></div>
        <div class="project-bar">
          <button data-stock-back>Önceki</button>
          <small data-stock-page></small>
          <button data-stock-next>Sonraki</button>
        </div>
        <div class="project-bar">
          <button data-stock-export>Günlüğü indir</button>
          <input data-stock-file type="file" accept=".json" hidden>
          <button data-stock-import>Günlüğü aç</button>
          <button data-stock-reset>Defteri sıfırla</button>
        </div>
      </div>
    </div>
    <p>Defter, onaylı fişleri birer kez seçer. Atlas programı bunları sırayla toplar veya çıkarır. İki işlemcinin çıktısını stokla karşılaştır. Ardından editörün altından Atlas-32 terminaline aktar.</p>
    <div class="project-bar"><button data-stock-compile class="primary">Atlas kodunu üret ve çalıştır</button>
    <button data-stock-width>32 bit sınırını dene</button></div>
    <small>İkinci deney defteri değiştirmez. Ayrı bir programda 1’i 32 kez ikiye katla. Sonuç iki makinede de sıfıra döner. Sıfırdan bir çıkarınca en büyük işaretsiz değerleri görürsün.</small>
  </section>`;

export function bindInventory(
  root: HTMLElement,
  open: (code: string) => void,
  download: (file: string, content: string) => void,
) {
  const el = <T extends HTMLElement = HTMLButtonElement>(selector: string) =>
    root.querySelector<T>(selector)!;
  const toggle = el("[data-inventory-open]");
  const panel = el<HTMLElement>("#inventory");
  const amount = el<HTMLInputElement>("[name=amount]");
  const receipt = el<HTMLInputElement>("[name=receipt]");
  const status = el<HTMLElement>("[data-stock-status]");
  const form = el<HTMLFormElement>("[data-stock-form]");
  const undo = el("[data-stock-undo]");
  const file = el<HTMLInputElement>("[data-stock-file]");
  const backupKey = "1516";
  let journal = emptyJournal();
  undo.disabled = state.drafts[backupKey] === undefined;
  let page = 0,
    revision = 0,
    valid = true;
  const pageSize = 3;

  const tell = (text: string) => {
    status.textContent = text;
  };
  const raw = () =>
    state.drafts[inventoryKey] ?? JSON.stringify(emptyJournal());
  function draw() {
    const { balance, accepted, interrupted } = replay(journal);
    const count = journal.entries.length;
    const pages = Math.max(1, Math.ceil(count / pageSize));
    el("[data-stock-total]").textContent = valid
      ? `Stok · ${balance} çuval · ${accepted.size} fiş`
      : "Günlük okunamadı";
    el("[data-stock-page]").textContent = `${page + 1} / ${pages}`;
    el("[data-stock-next]").disabled = page + 1 >= pages;
    el("[data-stock-back]").disabled = !page;
    el("[data-stock-compile]").disabled = !valid;
    el("[data-stock-add]").disabled = !valid;
    el("[data-stock-crash]").disabled = !valid;
    const log = el("[data-stock-log]");
    const lines = journal.entries
      .slice(page * pageSize, (page + 1) * pageSize)
      .map(
        ({ id, delta, committed }) =>
          `Fiş ${id} · ${delta > 0 ? "+" : ""}${delta} · ${committed ? "Onaylandı" : "Geri alındı"}`,
      );
    log.textContent = [
      `${count}/${limit} kayıt · ${interrupted} kesinti`,
      ...lines,
    ].join("\n");
  }
  function load() {
    try {
      journal = readJournal(state.drafts[inventoryKey]);
      valid = true;
      tell(
        !journal.entries.length
          ? "İlk fişini işle."
          : "Günlük baştan okundu. Yalnız onaylı hareketler uygulandı.",
      );
    } catch {
      valid = false;
      journal = emptyJournal();
      tell(
        "Günlük açılamadı. Bir kopyasını indirip geçerli bir günlük aç veya defteri sıfırla.",
      );
    }
    page = Math.max(0, Math.ceil(journal.entries.length / pageSize) - 1);
    draw();
  }
  function store(next: string, message?: string) {
    const current = ++revision;
    state.drafts[inventoryKey] = next;
    load();
    if (message) tell(message);
    void save().then(() => {
      if (current === revision && document.body.classList.contains("warning"))
        tell("Cihaza yazma doğrulanamadı. Günlüğü indirerek bir kopya al.");
    });
  }

  function submit(crash: boolean) {
    if (!valid || !form.reportValidity()) return;
    try {
      const result = transact(
        journal,
        { id: receipt.valueAsNumber, delta: amount.valueAsNumber },
        crash,
      );
      if (result.status === "duplicate")
        return tell("Bu fiş daha önce işlendi. Stok değişmedi.");
      store(
        JSON.stringify(result.journal),
        crash
          ? "Kesinti oluştu. Onay yazılmadığı için işlem geri alındı. Aynı fişi yeniden işleyebilirsin."
          : "Fiş onaylandı. Tekrar gönderdiğinde stok aynı kalır.",
      );
    } catch (e) {
      tell((e as Error).message);
    }
  }
  function replace(next: Journal, message: string) {
    state.drafts[backupKey] = raw();
    undo.disabled = false;
    store(JSON.stringify(next), message);
  }
  function experiment(boundary: boolean) {
    let demo = emptyJournal();
    for (const [id, delta] of boundary
      ? [
          [7, 255],
          [8, 1],
        ]
      : [
          [7, 2],
          [7, 2],
          [8, 3],
        ]) {
      demo = transact(demo, { id, delta }).journal;
    }
    replace(
      demo,
      boundary
        ? "255 ile 1 toplandı. Kodu çalıştır ve Atlas-8’in eldesini bul."
        : "7 numaralı fiş iki kez 2, 8 numaralı fiş bir kez 3 getirdi. Tekrar sayılmadı. Stok 5.",
    );
  }
  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
    toggle.textContent = panel.hidden
      ? "Stok defterini aç"
      : "Stok defterini kapat";
    if (!panel.hidden) {
      load();
      toggle.scrollIntoView({ block: "start" });
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    submit(false);
  };
  el("[data-stock-crash]").onclick = () => submit(true);
  el("[data-stock-back]").onclick = () => {
    page--;
    draw();
  };
  el("[data-stock-next]").onclick = () => {
    page++;
    draw();
  };
  el("[data-stock-example]").onclick = () => experiment(false);
  el("[data-stock-boundary]").onclick = () => experiment(true);
  el("[data-stock-reset]").onclick = () =>
    replace(emptyJournal(), "Yeni defter açıldı.");
  undo.onclick = () => {
    const previous = state.drafts[backupKey];
    if (previous === undefined) return;
    state.drafts[backupKey] = raw();
    store(previous);
  };
  el("[data-stock-export]").onclick = () =>
    download("atlasia-stok.json", raw());
  el("[data-stock-import]").onclick = () => file.click();
  file.onchange = async () => {
    const selected = file.files?.[0];
    file.value = "";
    if (!selected) return;
    const current = revision;
    try {
      if (selected.size > 16384) throw Error();
      const next = readJournal(await selected.text());
      if (current !== revision || !root.isConnected) return;
      replace(next, "Günlük açıldı ve onaylı fişler uygulandı.");
    } catch {
      tell("Geçerli bir Atlasia stok günlüğü seç. Açık defter korunuyor.");
    }
  };
  el("[data-stock-width]").onclick = () => open(widthProgram);
  el("[data-stock-compile]").onclick = () => open(stockProgram(journal));
}
