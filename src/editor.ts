import { EditorView, lineNumbers, keymap } from "@codemirror/view";
import {
  defaultKeymap,
  history,
  historyKeymap,
  undo,
  redo,
} from "@codemirror/commands";
import { icon } from "./common";
import { assemble } from "./machine";
import "./codePages.css";

// The teaching assembler reports the first error. Skip *only* that row on
// subsequent requests in this diagnostic copy. Never edit the working file.
function* problems(source: string) {
  const rows = source.split("\n");
  while (true) {
    try {
      assemble(rows.join("\n"));
      return;
    } catch (error) {
      const match = /^Satır (\d+) · (.*)/.exec((error as Error).message);
      if (!match) return;
      const n = Number(match[1]);
      if (!rows[n - 1]) return;
      yield n;
      const label = /^\s*[a-z_]\w*:/i.exec(rows[n - 1])?.[0] ?? "";
      rows[n - 1] =
        rows[n - 1] === label || match[2].startsWith("Etiket iki") ? "" : label;
    }
  }
}
export function editor(
  host: HTMLElement,
  doc: string,
  update: (s: string) => void,
  init: string,
) {
  host.innerHTML = `<div class="code-nav" role="group" aria-label="main.asm · Kod sayfaları">
 <button data-first aria-label="Önceki kod sayfası" title="Önceki kod sayfası">${icon("ChevronLeft")}</button>
 <button data-range title="Satıra veya etikete git" aria-label="Satıra veya etikete git"></button>
 <button data-last aria-label="Sonraki kod sayfası" title="Sonraki kod sayfası">${icon("ChevronRight")}</button>
 <select aria-label="Kod araçları">
 <option value="">Araçlar</option>
 <option value="goto">Satıra veya etikete git</option>
 <option value="error">Sonraki hata</option>
 <option value="follow">Yürütmeyi izlemeyi bırak</option>
 <option value="undo">Geri al</option><option value="redo">Yinele</option>
 <option value="reset">Örneği yükle</option>
 </select></div>
 <form class="code-find" hidden><input aria-label="Satır numarası veya etiket" placeholder="Satır veya etiket" autocomplete="off" spellcheck="false"><button>Git</button><button type="button" aria-label="Vazgeç">${icon("X")}</button></form>
 <div class="code-notice" role="status"></div>
 <div class="code-window"></div>`;
  const first = host.querySelector<HTMLButtonElement>("[data-first]")!;
  const last = host.querySelector<HTMLButtonElement>("[data-last]")!;
  const range = host.querySelector<HTMLButtonElement>("[data-range]")!;
  const bar = host.querySelector<HTMLElement>(".code-nav")!;
  const tools = host.querySelector("select")!;
  const find = host.querySelector("form")!,
    field = find.querySelector("input")!;
  const notice = host.querySelector<HTMLElement>(".code-notice")!;
  const frame = host.querySelector<HTMLElement>(".code-window")!;
  let errors: Generator<number> | undefined,
    follow = true,
    raf = 0,
    alive = true;
  function announce(message = "") {
    notice.textContent = message;
  }
  function showSearch() {
    bar.hidden = true;
    find.hidden = false;
    field.value = "";
    field.focus();
    announce();
  }
  function dismiss() {
    bar.hidden = false;
    find.hidden = true;
    announce();
  }
  function findError() {
    errors ??= problems(view.state.doc.toString());
    let issue = errors.next();
    if (issue.done) {
      errors = problems(view.state.doc.toString());
      issue = errors.next();
    }
    if (issue.done) {
      announce("Derleme hatası yok.");
      return;
    }
    goto(issue.value);
    announce("Hata · Satır " + issue.value);
  }
  const view = new EditorView({
    doc,
    parent: frame,
    extensions: [
      lineNumbers(),
      history(),
      EditorView.lineWrapping,
      keymap.of([
        {
          key: "Mod-g",
          run: () => {
            showSearch();
            return true;
          },
        },
        {
          key: "F8",
          run: () => {
            findError();
            return true;
          },
        },
        ...defaultKeymap,
        ...historyKeymap,
      ]),
      EditorView.darkTheme.of(true),
      EditorView.contentAttributes.of({
        "aria-label": "Assembly kodu",
        "aria-keyshortcuts": "Control+g F8",
      }),
      EditorView.updateListener.of((e) => {
        if (e.docChanged) {
          announce();
          errors = undefined;
          update(e.state.doc.toString());
        }
        if (e.docChanged || e.geometryChanged || e.viewportChanged) later();
      }),
    ],
  });
  // Never swap CodeMirror documents to page. Size the viewport to a whole
  // number of rendered rows so wrapped parts of long lines remain reachable.
  const pane = view.scrollDOM;
  let readingOffset = 0,
    previousWidth = 0,
    previousLineHeight = 0;
  // Remember a source position, not a relative scroll percentage. A change
  // of gutter width or orientation can split one comment into many rows.
  function rememberTop() {
    const rect = pane.getBoundingClientRect();
    if (rect.width && rect.height) {
      readingOffset = view.posAtCoords(
        {
          x: view.contentDOM.getBoundingClientRect().left + 7,
          y: rect.top + 2,
        },
        false,
      );
    }
    later();
  }
  function refresh() {
    raf = 0;
    if (!alive || !pane.clientHeight) return;
    const top = pane.scrollTop;
    const at = (y: number) =>
      view.state.doc.lineAt(view.lineBlockAtHeight(y).from).number;
    const a = at(top + 1),
      b = at(top + pane.clientHeight - 1);
    const pos = a === b ? String(a) : a + "–" + b;
    range.textContent = pos + " / " + view.state.doc.lines;
    range.setAttribute(
      "aria-label",
      `Satıra veya etikete git. Satırlar ${pos}, toplam ${view.state.doc.lines}`,
    );
    first.disabled = top < 1;
    last.disabled = top + pane.clientHeight >= pane.scrollHeight - 1;
  }
  function later() {
    if (!raf && alive) raf = requestAnimationFrame(refresh);
  }
  function measure() {
    const height = frame.clientHeight;
    if (!alive || !height) return;
    const line = parseFloat(getComputedStyle(view.contentDOM).lineHeight);
    if (!Number.isFinite(line)) return;
    const rows = Math.max(1, Math.floor(height / line));
    if (
      previousWidth &&
      (previousWidth !== frame.clientWidth || previousLineHeight !== line) &&
      !view.composing
    ) {
      const pos = Math.min(readingOffset, view.state.doc.length);
      const place = view.coordsAtPos(pos);
      if (place) {
        const y = pane.scrollTop + place.top - pane.getBoundingClientRect().top;
        pane.scrollTop = Math.round(y / line) * line;
      } else {
        pane.scrollTop = view.lineBlockAt(pos).top;
      }
    }
    previousWidth = frame.clientWidth;
    previousLineHeight = line;
    view.dom.style.height = rows * line + "px";
    view.requestMeasure();
    later();
  }
  function page(dir: number) {
    const line = view.defaultLineHeight;
    const y = Math.round(pane.scrollTop / line) * line;
    pane.scrollTop = y + dir * pane.clientHeight;
    refresh();
  }
  first.onclick = () => page(-1);
  last.onclick = () => page(1);
  range.onclick = showSearch;
  function goto(n: number, execute = false) {
    const doc = view.state.doc;
    if (n < 1 || n > doc.lines || !Number.isInteger(n)) return;
    const pos = doc.line(n).from;
    if (!execute) {
      view.dispatch({ selection: { anchor: pos } });
      view.focus();
    }
    const top = view.lineBlockAt(pos).top;
    if (
      !execute ||
      top < pane.scrollTop ||
      top >= pane.scrollTop + pane.clientHeight
    )
      pane.scrollTop = top;
    later();
  }
  find.onsubmit = (e) => {
    e.preventDefault();
    const value = field.value.trim().replace(/:$/, "").toUpperCase();
    let line = /^\d+$/.test(value) ? Number(value) : 0;
    const text = view.state.doc;
    if (/^[A-Z_]\w*$/.test(value))
      for (let i = 1; i <= text.lines; i++) {
        if (
          text
            .line(i)
            .text.trimStart()
            .toUpperCase()
            .startsWith(value + ":")
        ) {
          line = i;
          break;
        }
      }
    if (line < 1 || line > text.lines) {
      announce("Satır 1–" + text.lines + " veya tanımlı bir etiket gir.");
      field.focus();
      return;
    }
    dismiss();
    goto(line);
  };
  function cancel() {
    dismiss();
    range.focus();
  }
  find.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      cancel();
    }
  };
  find.querySelector<HTMLButtonElement>('button[type="button"]')!.onclick =
    cancel;
  tools.onchange = () => {
    const action = tools.value;
    tools.selectedIndex = 0;
    announce();
    if (action === "goto") showSearch();
    if (action === "error") findError();
    if (action === "follow") {
      follow = !follow;
      tools.querySelector('option[value="follow"]')!.textContent = follow
        ? "Yürütmeyi izlemeyi bırak"
        : "Yürütmeyi izle";
      if (follow) followExecution();
      announce(follow ? "Yürütme izleniyor." : "İzleme kapalı.");
    }
    if (action === "undo") undo(view);
    if (action === "redo") redo(view);
    if (action === "reset")
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: init },
        selection: { anchor: 0 },
        scrollIntoView: true,
      });
  };
  // Follow CPU execution without moving the insertion point or disturbing IME.
  const visual = host.parentElement?.querySelector("#visual");
  function followExecution() {
    const n = Number(
      visual?.querySelector<HTMLElement>("[data-source-line]")?.dataset
        .sourceLine,
    );
    if (follow && n && !view.composing) goto(n, true);
  }
  const changes = new MutationObserver(followExecution);
  if (visual) changes.observe(visual, { childList: true });
  const resize = new ResizeObserver(measure);
  resize.observe(frame);
  const settings = new MutationObserver(measure);
  settings.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class"],
  });
  pane.addEventListener("scroll", rememberTop);
  window.visualViewport?.addEventListener("resize", measure);
  document.fonts.ready.then(measure);
  measure();
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    changes.disconnect();
    resize.disconnect();
    settings.disconnect();
    pane.removeEventListener("scroll", rememberTop);
    window.visualViewport?.removeEventListener("resize", measure);
    view.destroy();
  };
}
