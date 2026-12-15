import "./codePages.css";
import { state, save } from "./storage";
import { Kernel, AtlasFS } from "./kernel";
import { icon } from "./common";
export function computer(host: HTMLElement) {
  const chosen = location.hash.split("/")[2];
  const source =
    /^(?:ders|proje)[0-9]+\.at$/.test(chosen) &&
    typeof state.disk[chosen] === "string"
      ? chosen
      : "merhaba.at";
  const file = source.slice(0, -3);
  const k = new Kernel(new AtlasFS(state.disk));
  const help: Record<string, string> = {
    help: "Komutların kısa listesini gösterir.",
    ls: "Kaynak dosyalarını ve derlenmiş programları listeler.",
    cat: "Seçilen dosyanın içeriğini okur.",
    atlasc:
      "Atlas kodunu 32 bitlik makineye çevirir. Program şimdi çalıştırılabilir.",
    "./": "Programı başlatır ve hazır görevleri çalıştırır.",
    başlat: "İşi hazır kuyruğa alır. ps ile süreci incele.",
    ps: "PC sıradaki komutun adresidir. SP yığının konumudur.",
    adım: "Bir komut işlenir. Dilimi dolan iş sırayı devreder.",
    sürdür: "İşler bitene veya 10.000 komuta kadar yürütür.",
    bellek:
      "Bölüm başlangıçlarını gösterir. Veri için bellek ve süreç kimliği yaz. Örneğin bellek P1 yaz.",
    bloklar: "Dosyaların kapladığı 256 baytlık blokları gösterir.",
  };
  const explain = (cmd: string) =>
    help[cmd.startsWith("./") ? "./" : cmd.split(/\s+/)[0]] ?? "";

  // Atlas-32 is a local, line-oriented shell. Its output is plain text.
  // Keep the command field independent of the archive so a new response,
  // font load or viewport change never discards an in-progress command.
  host.innerHTML = `<div class="labhead"><h2>Bilgisayarım · Atlas-32</h2><span class="term-summary"></span></div>
   <div id="display">
    <div class="term-pages" role="group" aria-label="Terminal çıktısı">
     <button data-prev aria-label="Önceki çıktı sayfası" title="Önceki çıktı sayfası">${icon("ChevronLeft")}</button>
     <span data-at role="status"></span>
     <button data-next aria-label="Sonraki çıktı sayfası" title="Sonraki çıktı sayfası">${icon("ChevronRight")}</button>
     <button data-tail title="En yeni çıktıya git">Son</button>
    </div>
    <div id="terminal-stage"><pre class="xterm" tabindex="0" aria-label="Komut ve çıktı" role="region" aria-live="polite"></pre></div>
    <form class="term-entry">
      <label for="atlas-command"><span>kaan@atlasia:~</span>$</label>
      <input id="atlas-command" aria-label="Terminal komutu" placeholder="Komut" enterkeyhint="send" maxlength="4096" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off">
      <button aria-label="Komutu çalıştır" title="Komutu çalıştır">${icon("ArrowRight")}</button>
      <select aria-label="Hazır komutu çalıştır"><option value="">Seç</option></select>
    </form>
   </div><div class="shortcuts" role="group" aria-label="Terminal komutları"></div>`;
  const stage = host.querySelector<HTMLElement>("#terminal-stage")!;
  const output = host.querySelector("pre")!;
  const summary = host.querySelector<HTMLElement>(".term-summary")!;
  const at = host.querySelector<HTMLElement>("[data-at]")!;
  const first = host.querySelector<HTMLButtonElement>("[data-prev]")!;
  const last = host.querySelector<HTMLButtonElement>("[data-next]")!;
  const latest = host.querySelector<HTMLButtonElement>("[data-tail]")!;
  const input = host.querySelector("input")!;
  const shortcuts = host.querySelector<HTMLElement>(".shortcuts")!;
  const list = host.querySelector("select")!;
  const archive: string[] = [];
  const history: string[] = [];
  let block = 0,
    anchor = 0,
    follow = true,
    pos = 0,
    draft = "",
    cursor = 0,
    end = 0;
  const graphics = document.createElement("canvas").getContext("2d")!;
  let split: Row[] = [],
    signature = "",
    capacity = 1,
    offset = 0;
  let alive = true;
  function display() {
    if (!alive || !stage.clientWidth || !stage.clientHeight) return;
    const style = getComputedStyle(output);
    const font = style.fontSize + " " + style.fontFamily;
    const key = [block, stage.clientWidth, font].join("/");
    if (signature !== key) {
      graphics.font = font;
      const widths = new Map<string, number>();
      split = wrapLines(archive[block], stage.clientWidth - 4, (ch) => {
        const width = widths.get(ch) ?? graphics.measureText(ch).width;
        widths.set(ch, width);
        return width;
      });
      signature = key;
    }
    capacity = Math.max(
      1,
      Math.floor(stage.clientHeight / parseFloat(style.lineHeight)),
    );
    const row = split.findLastIndex((r) => r.from <= anchor);
    offset = Math.floor(Math.max(0, row) / capacity) * capacity;
    const page = Math.floor(offset / capacity) + 1,
      count = Math.ceil(split.length / capacity);
    const label = `Çıktı ${block + 1} / ${archive.length} · Sayfa ${page} / ${count}`;
    at.textContent = `${block + 1} · ${page}/${count}`;
    at.title = label;
    at.setAttribute("aria-label", label);
    first.disabled = block === 0 && offset === 0;
    last.disabled =
      block === archive.length - 1 && offset + capacity >= split.length;
    latest.disabled = follow;
    const pending = archive.length - 1 - block;
    latest.textContent = pending ? "+" + pending : "Son";
    latest.setAttribute(
      "aria-label",
      pending ? pending + " yeni çıktı, en yeniye git" : "En yeni çıktıyı izle",
    );
    const value = split
      .slice(offset, offset + capacity)
      .map((r) => r.text)
      .join("\n");
    if (output.textContent !== value) output.textContent = value;
  }
  function goLatest() {
    follow = true;
    block = archive.length - 1;
    anchor = 0;
    display();
  }
  function turn(dir: number) {
    const next = offset + dir * capacity;
    if ((dir < 0 && first.disabled) || (dir > 0 && last.disabled)) return;
    follow = false;
    if (next < 0 || next >= split.length) {
      block += dir;
      anchor = dir < 0 ? archive[block].length : 0;
    } else anchor = split[next].from;
    display();
  }
  first.onclick = () => turn(-1);
  last.onclick = () => turn(1);
  latest.onclick = goLatest;
  function turnKeys(e: KeyboardEvent) {
    if (e.isComposing) return;
    if (e.key === "PageUp" || e.key === "PageDown") {
      e.preventDefault();
      turn(e.key === "PageUp" ? -1 : 1);
    } else if (e.key === "End" && (e.ctrlKey || e.currentTarget === output)) {
      e.preventDefault();
      goLatest();
    }
  }
  output.onkeydown = turnKeys;
  function append(text: string) {
    const state = `${k.queue.length} hazır süreç · Dilim ${k.quantum} komut · AtlasFS ${k.disk.blocks.filter(Boolean).length}/256 blok`;
    summary.textContent = k.queue.length + " hazır";
    archive.push(text + "\n\n" + state);
    if (follow) goLatest();
    else display();
  }
  function run(cmd: string) {
    const line = cmd.trim();
    if (!line) return;
    history.push(line);
    pos = history.length;
    if (line === "clear") {
      archive.length = 0;
      signature = "";
      follow = true;
      append("Ekran temizlendi.");
      return;
    }
    let result = "",
      hint = "";
    try {
      result = k.shell(line);
      if (/^yaz\s/.test(line)) {
        state.disk = Object.fromEntries(k.disk.files);
        void save();
      }
      hint = explain(line) || k.trace.slice(-5).join(" → ");
    } catch (e) {
      result = (e as Error).message;
    }
    const safe = (s: string) => s.replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, "");
    append(
      "$ " +
        safe(line) +
        "\n" +
        safe(result) +
        (hint ? "\n\n" + safe(hint) : ""),
    );
  }
  host.querySelector("form")!.onsubmit = (e) => {
    e.preventDefault();
    const command = input.value;
    input.value = "";
    run(command);
    input.focus({ preventScroll: true });
  };
  input.onkeydown = (e) => {
    if (e.isComposing) return;
    turnKeys(e);
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (pos === history.length) {
        draft = input.value;
        cursor = input.selectionStart ?? draft.length;
        end = input.selectionEnd ?? cursor;
      }
      pos = Math.max(
        0,
        Math.min(history.length, pos + (e.key === "ArrowUp" ? -1 : 1)),
      );
      input.value = history[pos] ?? draft;
      const restored = pos === history.length;
      input.setSelectionRange(
        restored ? cursor : input.value.length,
        restored ? end : input.value.length,
      );
    } else if (
      e.ctrlKey &&
      e.key === "c" &&
      input.selectionStart === input.selectionEnd &&
      input.value
    ) {
      input.value = "";
      pos = history.length;
      append("^C");
    }
  };
  for (const cmd of [
    "help",
    "ls",
    `cat ${source}`,
    `atlasc ${source}`,
    `./${file}`,
    `başlat ${file}`,
    "ps",
    "adım",
    "sürdür",
    "bellek",
    "bloklar",
  ]) {
    const button = document.createElement("button");
    button.textContent = cmd;
    button.title = explain(cmd);
    button.onclick = () => run(cmd);
    shortcuts.append(button);
    list.add(new Option(cmd, cmd));
  }
  list.onchange = () => {
    const command = list.value;
    list.selectedIndex = 0;
    run(command);
  };
  append(
    `Atlasia OS   /   Eğitim çekirdeği\nAtlas-32  ·  16 MiB  ·  AtlasFS\n\nİlk programını şu sırayla çalıştır.\n  cat ${source}\n  atlasc ${source}\n  ./${file}\n\nKomutlar için help yaz. Geçmiş için ↑ veya ↓ kullan. Çıktıyı okurken yeni yanıtlar Son düğmesinde birikir.`,
  );
  function resize() {
    if (!host.isConnected || !alive) return;
    const height = host.clientHeight,
      width = host.clientWidth;
    host.classList.toggle("term-small", height < 440 || width < 520);
    host.classList.toggle("term-short", height < 260);
    display();
  }
  const size = new ResizeObserver(resize);
  const settings = new MutationObserver(resize);
  settings.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class"],
  });
  size.observe(stage);
  size.observe(host);
  function fonts() {
    signature = "";
    resize();
  }
  document.fonts.ready.then(fonts);
  document.fonts.addEventListener("loadingdone", fonts);
  window.visualViewport?.addEventListener("resize", resize);
  resize();
  if (innerWidth > 900) input.focus({ preventScroll: true });
  return () => {
    alive = false;
    size.disconnect();
    settings.disconnect();
    document.fonts.removeEventListener("loadingdone", fonts);
    window.visualViewport?.removeEventListener("resize", resize);
    host.classList.remove("term-small", "term-short");
  };
}

type Row = { from: number; text: string };
// UTF-16 source offsets keep the same text in view after wrapping changes.
// Never split a combining accent or a multi-code-point grapheme if supported.
const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("tr", { granularity: "grapheme" })
    : null;
export function wrapLines(
  text: string,
  limit: number,
  width: (grapheme: string) => number,
): Row[] {
  const rows: Row[] = [];
  let from = 0;
  for (const line of text.split("\n")) {
    let current = "",
      used = 0;
    const add = (ch: string) => {
      const w = width(ch);
      if (current && used + w > limit) {
        rows.push({ from, text: current });
        from += current.length;
        used = 0;
        current = "";
      }
      current += ch;
      used += w;
    };
    if (segmenter) {
      for (const part of segmenter.segment(line)) add(part.segment);
    } else for (const ch of line) add(ch);
    rows.push({ from, text: current });
    from += current.length + 1;
  }
  return rows;
}
