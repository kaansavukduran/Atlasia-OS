import { editorPages } from "./textPages";
import { esc, icon, pad } from "./common";
import { bin } from "./machine";
import { state, save } from "./storage";
import { bindInventory, inventoryHtml } from "./inventoryView";
import { guides, trials } from "./projects";
import {
  circuitSource,
  runProject,
  replayAddition,
  toDisk,
  type Result,
} from "./projectRuntime";
import "./projects.css";

type Show = (title: string, html: string) => void;
type Guide = (typeof guides)[number];
const localKey = (id: number) => id + "-local";
const noteKey = (id: number) => String(1501 + id);
const saved = (id: number) =>
  state.drafts[id] !== undefined || state.drafts[localKey(id)] !== undefined;

function editorHtml(file: string, initial: string, local = false) {
  return `<div class="project-editor" ${local ? "data-local" : "data-model"}>
    <label><span>${icon("CodeXml")}${esc(file)}</span>
      <textarea ${local ? "data-local-code" : "data-code"} spellcheck="false" autocorrect="off" autocapitalize="off" maxlength="4096" rows="${Math.max(4, Math.min(11, initial.split("\n").length))}"></textarea>
    </label>
    <div class="project-bar">
      ${local ? "" : `<button data-run class="primary">${icon("Play")}Çalıştır</button>`}
      <button data-save>${icon("Save")}Kaydet</button>
      <button data-download>${icon("Download")}${local ? esc(file) + " indir" : "İndir"}</button>
      <button data-start>Örneği aç</button>
      <button data-restore>Sürümümü aç</button>
    </div>
    <small data-saved role="status"></small>
  </div>`;
}
function localHtml(local: NonNullable<Guide["local"]>, id: number) {
  return `<button data-local-toggle aria-expanded="false" aria-controls="local-${id}">${icon("Terminal")}${esc(local.title)}${icon("ChevronDown")}</button>
  <section class="project-local" id="local-${id}" hidden>
  <h4>Yerel geliştirme · Ubuntu 24.04 LTS</h4>
  <p>Bu kaynak kendi bilgisayarında çalışır. Üstteki tarayıcı örneği ayrı bir modeldir. İkisini bağımsız düzenleyebilirsin.</p>
  ${editorHtml(local.file, local.code, true)}
  <ol><li>İndir düğmesiyle dosyayı al. Dosyalar uygulamasında boş bir çalışma klasörü oluşturup dosyayı içine taşı. Adının <code>${esc(local.file)}</code> olduğundan emin ol.</li>
  <li>Klasörde boş bir yere sağ tıklayıp Terminalde Aç’ı seç. Aşağıdaki komutların her satırını sırayla yazıp Enter’a bas. Önce dosyanın listede göründüğüne bak.<pre>ls</pre></li>
  <li>Gerekli araçlar yoksa internet bağlantısıyla şu komutları çalıştır. sudo, yazılım kurmak için yönetici yetkisi ister. Parolanı yazarken ekranda karakter görünmez.<pre>sudo apt update\nsudo apt install ${esc(local.packages)}</pre></li>
  ${local.tasks.map((t) => `<li>${esc(t.action)}${t.command ? `<pre>${esc(t.command)}</pre>` : ""}</li>`).join("")}</ol>
  <p>Kodu değiştirmek için çalışma klasöründeki dosyayı düz metin düzenleyicide aç ve kaydet. Tarayıcıda düzenlersen son hâlini tekrar indir. Eski dosya yerine yenisini kullandığına dikkat et.</p>
  <a href="${esc(local.url)}" target="_blank" rel="noopener noreferrer" class="row">Resmî belgelere git ${icon("ExternalLink")}</a>
  </section>`;
}
function boardHtml(g: Guide, id: number) {
  return `<section class="project-board">
    <p>${esc(g.problem)}</p>
    ${id === 14 ? inventoryHtml : ""}
    <div class="project-grid">
      <div class="project-live">
        <h3>${esc(g.model)}</h3>
        ${id === 0 ? "<button data-circuit>Devre editöründeki bağlantılarımı al</button>" : ""}
        ${editorHtml(g.file, g.source)}
        <div data-output aria-live="polite"></div>
        ${id === 7 || id === 14 ? `<button data-terminal>${icon("SquareTerminal")}Atlas-32 terminaline aktar ${icon("ArrowRight")}</button><p data-transfer-info role="status"></p>` : ""}
        <div data-addition></div>
        <div data-trace></div>
        ${id === 14 ? "<button data-from-language>08. projedeki Atlas kodunu aç</button><p data-lang-info role=status></p>" : ""}
      </div>
      <div class="project-instructions">
        <button data-project-trial>${icon("Play")}${esc(trials[id].title)}</button>
        <p>${esc(trials[id].instruction)}</p>
        <h3>Birlikte deneyelim</h3>
        <ol>${g.steps.map((s) => "<li>" + esc(s) + "</li>").join("")}</ol>
        <h4>Örnekte beklenen</h4><p>${esc(g.expect)}</p>
        <h4>Sorun çıkarsa</h4><p>${esc(g.hint)}</p>
        <a href="${g.href}" class="row">${icon("BookOpen")}İlgili dersi aç ${icon("ArrowRight")}</a>
      </div>
    </div>
    <div class="project-bar">
      <button data-note-toggle aria-expanded="false" aria-controls="project-note-${id}">Deney defteri</button>
    </div>
    <section id="project-note-${id}" class="project-editor" hidden>
      <label>Deney koşulları ve tasarım kararım
        <textarea data-project-note maxlength="4096" rows="4" placeholder="Hangi girdiyi kullandım? Ne bekledim, ne gördüm? Hatayı üreten en kısa örnek hangisi? İkinci çözümün kazancı ve maliyeti ne oldu?"></textarea>
      </label>
      <div class="project-bar"><button data-project-report>Kaynağı ve raporu indir</button><small role="status" data-note-status></small></div>
    </section>
    ${g.local ? localHtml(g.local, id) : ""}
    <p>${esc(g.next)}</p>
    <div class="project-bar"><button data-a="versions">${icon("History")}Proje sürümleri</button>
      ${id < guides.length - 1 ? `<button data-following>Sonraki proje ${icon("ArrowRight")}</button>` : `<button data-a="projects">Projelerim ${icon("FolderOpen")}</button>`}
    </div>
  </section>`;
}

function download(file: string, text: string) {
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(
    new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }),
  );
  anchor.download = file;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
}

function stepThrough(list: HTMLOListElement) {
  const steps = Array.from(list.querySelectorAll("li"));
  if (steps.length < 2) return;
  let index = 0;
  const bar = document.createElement("div");
  bar.className = "project-bar";
  bar.innerHTML =
    "<button data-step-back>Önceki adım</button><small></small><button data-step-next>Sonraki adım</button>";
  list.before(bar);
  list.setAttribute("aria-live", "polite");
  const [back, next] = bar.querySelectorAll("button");
  function display() {
    steps.forEach((step, i) => {
      step.hidden = index !== i;
      step.value = i + 1;
    });
    back.disabled = !index;
    next.disabled = index === steps.length - 1;
    bar.querySelector("small")!.textContent = `${index + 1} / ${steps.length}`;
  }
  back.onclick = () => {
    index--;
    display();
  };
  next.onclick = () => {
    index++;
    display();
  };
  display();
}

function bindEditor(
  root: HTMLElement,
  file: string,
  initial: string,
  key: string,
  preview: string | undefined,
  onEdit: () => void,
  onOpen: () => void,
) {
  const code = root.querySelector("textarea")!;
  const status = root.querySelector<HTMLElement>("[data-saved]")!;
  const restore = root.querySelector<HTMLButtonElement>("[data-restore]")!;
  const button = root.querySelector<HTMLButtonElement>("[data-save]")!;
  const updatePages = editorPages(code);
  const own = () => state.drafts[key];
  let revision = 0;
  const open = (value: string, label: string) => {
    revision++;
    code.value = value;
    code.scrollTop = 0;
    updatePages();
    status.textContent = label;
    restore.disabled = own() === undefined || value === own();
    button.disabled =
      value === own() && !document.body.classList.contains("warning");
  };
  open(
    preview ?? own() ?? initial,
    preview !== undefined
      ? "Dersten alındı. Önceki sürümün korunuyor."
      : own() !== undefined
        ? "Kendi sürümün"
        : "Çalışan örnek",
  );
  // Viewing a lesson or the original never overwrites a draft. Only editing or
  // explicitly saving updates the project slot in the v1 workspace.
  const persist = async () => {
    const current = ++revision;
    const value = code.value;
    state.drafts[key] = value;
    restore.disabled = true;
    button.disabled = true;
    status.textContent = "Kaydediliyor…";
    root.closest("details")!.querySelector("summary small")!.textContent =
      "Sürümüm";
    await save();
    if (current !== revision || !root.isConnected) return;
    const warning = document.body.classList.contains("warning");
    status.textContent = warning
      ? "Kayıt doğrulanamadı. İndir ile bir kopya al."
      : "Bu cihazda saklandı.";
    button.disabled = !warning;
  };
  code.oninput = () => {
    onEdit();
    void persist();
  };
  button.onclick = () => void persist();
  root.querySelector<HTMLElement>("[data-download]")!.onclick = () =>
    download(file, code.value);
  root.querySelector<HTMLElement>("[data-start]")!.onclick = () => {
    open(initial, "Örnek açıldı. Düzenleyene kadar önceki sürümün korunur.");
    onOpen();
  };
  restore.onclick = () => {
    open(own(), "Kendi sürümün");
    onOpen();
  };
  return open;
}

function paint(result: Result) {
  const comparison = result.comparison
    ?.map(
      (c) =>
        `<div data-bits="${c.bits}"><strong>Atlas-${c.bits}</strong>
      <pre>${esc(c.text || "Çıktı yok")}</pre>
      <small>${c.bytes} bayt kod · ${c.halted ? "HALT" : "Durakladı"}</small></div>`,
    )
    .join("");
  return `<h4>Çıktı</h4>${comparison ? `<div class="project-compare">${comparison}</div><p>${esc(result.output)}</p>` : `<pre>${esc(result.output)}</pre>`}`;
}

function paintAddition(
  root: HTMLElement,
  add: NonNullable<Result["firstAddition"]>,
) {
  const { a, b, value, carry, overflow } = add;
  root.innerHTML = `<h4>Atlas-8 · İlk ADD komutu</h4>
    <pre>   ${bin(a)}    ${a}
+  ${bin(b)}    ${b}
────────────
 <strong>${+carry}</strong> ${bin(value)}    ${value}</pre>
    <small>Soldaki bit eldeyi gösterir (C = ${+carry}). Sağdaki sekiz bit yazmaçta kalır. İşaretli taşma bayrağı V = ${+overflow}.</small>
    <button data-replay>01. projenin devresinde bu iki sayıyı topla</button>
    <div role="status"></div>`;
  root.querySelector("button")!.onclick = () => {
    const status = root.querySelector("div")!;
    const draft = state.drafts[0];
    try {
      const r = replayAddition(draft ?? guides[0].source, add);
      status.innerHTML = `<p>${draft === undefined ? "Örnek devre" : "Kendi devren"} · A ve B değerlerini işlemciden aldık. Kayıtlı bağlantılar değişmedi.</p>
        <pre>${esc(r.output)}\n\n${esc(r.trace)}</pre>`;
    } catch (e) {
      status.textContent =
        "01. projedeki devreyi gözden geçir. " + (e as Error).message;
    }
  };
}

// Narrow screens show a few trace lines per page, even for long programs.
function displayTrace(root: HTMLElement, trace: string) {
  const lines = trace
    .split("\n")
    .flatMap((line) => line.match(/.{1,64}/gu) ?? [""]);
  const size = 7;
  const pages = Math.ceil(lines.length / size);
  let page = 0;
  root.innerHTML = `<h4>İşlem izi</h4>
    <pre role="region" aria-label="İşlem izi" aria-live="polite"></pre>
    ${pages > 1 ? '<div class="project-bar"><button data-trace-prev>Önceki adımlar</button><small></small><button data-trace-next>Sonraki adımlar</button></div>' : ""}`;
  const prev = root.querySelector<HTMLButtonElement>("[data-trace-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-trace-next]");
  function show() {
    root.querySelector("pre")!.textContent = lines
      .slice(page * size, (page + 1) * size)
      .join("\n");
    if (prev && next) {
      prev.disabled = page === 0;
      next.disabled = page === pages - 1;
      root.querySelector("small")!.textContent = `${page + 1} / ${pages}`;
    }
  }
  if (prev && next) {
    prev.onclick = () => {
      page--;
      show();
    };
    next.onclick = () => {
      page++;
      show();
    };
  }
  show();
}

function mount(details: HTMLDetailsElement, id: number, preview?: string) {
  const g = guides[id];
  details.insertAdjacentHTML("beforeend", boardHtml(g, id));
  const find = <T extends HTMLElement = HTMLElement>(sel: string) =>
    details.querySelector<T>(sel)!;
  details
    .querySelectorAll<HTMLOListElement>(".project-board ol")
    .forEach(stepThrough);
  const output = find("[data-output]"),
    trace = find("[data-trace]"),
    code = find<HTMLTextAreaElement>("[data-code]");
  const terminal = find<HTMLButtonElement>("[data-terminal]");
  const clear = () => {
    trace.replaceChildren();
    find("[data-addition]").replaceChildren();
    if (id === 14) find("[data-lang-info]").replaceChildren();
    if (terminal) find("[data-transfer-info]").replaceChildren();
    output.textContent = "Kod değişti. Yeni sonucu görmek için Çalıştır’ı seç.";
  };
  const error = (e: unknown) => {
    clear();
    output.innerHTML =
      '<p class="error">' +
      esc((e as Error).message || "Kaynağı kontrol et.") +
      "</p>";
    const match = (e as Error).message.match(/^Satır (\d+)/);
    if (match && [1, 2, 3, 14].includes(id)) {
      const i = +match[1] - 1;
      const rows = code.value.split("\n");
      if (rows[i] === undefined) return;
      const button = document.createElement("button");
      button.textContent = match[1] + ". satırı seç";
      button.dataset.selectLine = match[1];
      button.onclick = () => {
        const start = rows
          .slice(0, i)
          .reduce((n, line) => n + line.length + 1, 0);
        code.focus();
        code.setSelectionRange(start, start + rows[i].length);
        code.scrollTop = Math.max(
          0,
          (i - 2) * parseFloat(getComputedStyle(code).lineHeight),
        );
      };
      output.append(button);
    }
  };
  const run = () => {
    clear();
    try {
      const result = runProject(id, code.value);
      output.innerHTML = paint(result);
      if (result.firstAddition)
        paintAddition(find("[data-addition]"), result.firstAddition);
      displayTrace(trace, result.trace);
      return result;
    } catch (e) {
      error(e);
    }
  };
  const open = bindEditor(
    find("[data-model]"),
    g.file,
    g.source,
    String(id),
    preview,
    clear,
    run,
  );
  find("[data-run]").onclick = run;
  function previewTrial(source: string, label: string) {
    open(source, label + " Düzenleyene kadar kayıtlı kodun korunur.");
    run();
    code.focus();
    code.scrollIntoView({ block: "center" });
  }
  find("[data-project-trial]").onclick = () =>
    previewTrial(trials[id].source, "Deney açıldı.");
  if (id === 14)
    bindInventory(
      details,
      (source) => previewTrial(source, "Stok deneyinin Atlas kodu açıldı."),
      download,
    );
  const note = find<HTMLTextAreaElement>("[data-project-note]");
  const noteToggle = find("[data-note-toggle]");
  const notebook = find("#project-note-" + id);
  note.value = state.drafts[noteKey(id)] ?? "";
  editorPages(note);
  noteToggle.onclick = () => {
    notebook.hidden = !notebook.hidden;
    noteToggle.setAttribute("aria-expanded", String(!notebook.hidden));
    if (!notebook.hidden) note.focus();
  };
  let edit = 0;
  note.oninput = async () => {
    const revision = ++edit;
    const status = find("[data-note-status]");
    state.drafts[noteKey(id)] = note.value;
    status.textContent = "Kaydediliyor…";
    await save();
    if (edit === revision)
      status.textContent = document.body.classList.contains("warning")
        ? "Kayıt doğrulanamadı. Raporu indir."
        : "Bu cihazda saklandı.";
  };
  find("[data-project-report]").onclick = () => {
    const parts = [
      g.title,
      g.model,
      g.file,
      code.value,
      "Başlangıç örneğinde beklenen",
      g.expect,
      "Deney notlarım",
      note.value,
    ];
    try {
      const result = runProject(id, code.value);
      parts.push("Ölçülen çıktı", result.output);
      for (const c of result.comparison ?? [])
        parts.push("Atlas-" + c.bits + " · " + c.bytes + " bayt", c.text);
      parts.push("İşlem izi", result.trace);
    } catch (e) {
      parts.push("Hata", (e as Error).message);
    }
    if (g.local)
      parts.push(
        "Yerel kaynak · " + g.local.file,
        find<HTMLTextAreaElement>("[data-local-code]").value,
      );
    download("atlasia-deney-" + pad(id + 1) + ".txt", parts.join("\n\n"));
  };
  if (id === 0)
    find("[data-circuit]").onclick = () => {
      try {
        open(circuitSource(state.circuit), "Devre editöründen alındı.");
        run();
      } catch (e) {
        error(e);
      }
    };
  if (id === 14)
    find("[data-from-language]").onclick = () => {
      try {
        const atlas = runProject(7, state.drafts[7] ?? guides[7].source).atlas!;
        open(
          atlas,
          state.drafts[7] === undefined
            ? "08. projenin örneği çevrildi."
            : "08. projedeki sürümün çevrildi.",
        );
        run();
        code.focus();
        code.scrollIntoView({ block: "center" });
      } catch (e) {
        find("[data-lang-info]").textContent =
          "08. projenin kaynak kodunu denetle. " + (e as Error).message;
      }
    };
  if (terminal)
    terminal.onclick = () => {
      const result = run();
      if (!result?.atlas) return;
      try {
        const { filename, disk } = toDisk(state.disk, id, result.atlas);
        state.disk = disk;
        void save();
        details.closest("dialog")!.close();
        location.hash = "#/bilgisayarim/" + filename;
      } catch (e) {
        find("[data-transfer-info]").textContent =
          (e as Error).message +
          " Kaynak burada duruyor. İndir ile saklayabilirsin.";
      }
    };
  if (g.local) {
    const noop = () => {};
    bindEditor(
      find("[data-local]"),
      g.local.file,
      g.local.code,
      localKey(id),
      undefined,
      noop,
      noop,
    );
    const toggle = find("[data-local-toggle]"),
      section = find(".project-local");
    toggle.onclick = () => {
      section.hidden = !section.hidden;
      toggle.setAttribute("aria-expanded", String(!section.hidden));
      if (!section.hidden) toggle.scrollIntoView({ block: "start" });
    };
  }
  const next = find("[data-following]");
  if (next)
    next.onclick = () => {
      const item = details.nextElementSibling as HTMLDetailsElement;
      item.open = true;
      item.querySelector("summary")!.focus();
    };
  run();
}

export function showProjects(show: Show, selected: number, preview?: string) {
  const first = guides[selected] ? selected : 0;
  show(
    "15 proje · Atlasia OS",
    `<div class="projects-book">
    <p>Bir proje açıp örneği çalıştır. Kodda yaptığın değişiklikler bu cihazdaki sürümüne kaydedilir. Önceki çalışmanı ayrı tutmak için Proje sürümleri’nden bir kopya oluşturabilirsin.</p>
    ${guides.map((g, id) => `<details data-project="${id}" name="project-board" ${id === first ? "open" : ""}><summary><code>${pad(id + 1)}</code> ${esc(g.title)} <small>${saved(id) ? "Sürümüm" : ""}</small></summary></details>`).join("")}</div>`,
  );
  document
    .querySelectorAll<HTMLDetailsElement>(".projects-book details")
    .forEach((item, id) => {
      const reveal = () => {
        if (!item.isConnected || !item.open) return;
        if (!item.querySelector(".project-board"))
          mount(item, id, id === first ? preview : undefined);
        if (id !== 0)
          item.querySelector("summary")!.scrollIntoView({ block: "start" });
      };
      item.ontoggle = reveal;
      reveal();
    });
}
