import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import { FitAddon } from "@xterm/addon-fit";
import { state, save } from "./storage";
import { Kernel, AtlasFS } from "./kernel";
import { q, esc, icon } from "./common";
export function computer(host: HTMLElement) {
  const chosen = location.hash.split("/")[2];
  const source =
    /^(?:ders|proje)[0-9]+\.at$/.test(chosen) &&
    typeof state.disk[chosen] === "string"
      ? chosen
      : "merhaba.at";
  const file = source.slice(0, -3);
  const k = new Kernel(new AtlasFS(state.disk));
  host.innerHTML = `<div class="labhead">${icon("Cpu")}<h2>Bilgisayarım · Atlas-32</h2></div><div id="display"><div id="terminal-stage"></div></div><div class="shortcuts" role="group" aria-label="Terminal komutları"></div><div class="status" role="status"></div>`;
  const term = new Terminal({
    theme: { background: "#121419", foreground: "#e2e6ed", cursor: "#ff854c" },
    fontFamily: "Ubuntu, monospace",
    fontSize: state.size,
    allowProposedApi: false,
    convertEol: true,
    screenReaderMode: true,
    cursorBlink: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
  const fit = new FitAddon();
  term.loadAddon(fit);
  term.open(q("#terminal-stage"));
  const resize = new ResizeObserver(() => {
    if (host.isConnected && host.offsetWidth) fit.fit();
  });
  resize.observe(q("#terminal-stage"));
  fit.fit();
  const safe = (s: string) => s.replace(/[\x00-\x09\x0b-\x1f\x7f-\x9f]/g, "");
  const home = () => term.write("\x1b[38;2;255;131;78mkaan@atlasia\x1b[0m:~$ ");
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
  const update = (cmd = "") => {
    q(".status").innerHTML =
      `<b>${k.queue.length} hazır süreç</b> · Dilim ${k.quantum} komut · AtlasFS ${k.disk.blocks.filter(Boolean).length}/256 blok <br>${esc(explain(cmd) || k.trace.slice(-5).join(" → ") || "İşlemci boşta")}`;
  };
  const history: string[] = [];
  let text = "",
    pos = 0;
  function enter() {
    const line = text.trim();
    text = "";
    term.writeln("");
    if (line) {
      history.push(line);
      pos = history.length;
    }
    let ok = false;
    try {
      if (line === "clear") term.clear();
      else {
        const result = k.shell(line);
        if (result) term.writeln(safe(result));
        if (/^yaz\s/.test(line)) {
          state.disk = Object.fromEntries(k.disk.files);
          void save();
        }
      }
      ok = true;
    } catch (e) {
      term.writeln(safe((e as Error).message));
    }
    update(ok ? line : "");
    home();
  }
  function replace(s: string) {
    term.write("\b \b".repeat(text.length));
    text = s;
    term.write(s);
  }
  term.onData((data) => {
    if (data === "\x1b[A" || data === "\x1b[B") {
      pos = Math.max(
        0,
        Math.min(history.length, pos + (data.endsWith("A") ? -1 : 1)),
      );
      replace(history[pos] ?? "");
      return;
    }
    if (data.startsWith("\x1b")) return;
    for (const ch of data.slice(0, 4096)) {
      if (ch === "\r" || ch === "\n") enter();
      else if (ch === "\x7f" || ch === "\b") {
        if (text) {
          term.write("\b \b");
          text = text.slice(0, -1);
        }
      } else if (ch === "\x03") {
        text = "";
        term.writeln("^C");
        home();
      } else if (ch >= " " && text.length < 4096) {
        text += ch;
        term.write(ch);
      }
    }
  });
  term.writeln(
    `Atlasia OS   /   Eğitim çekirdeği\nAtlas-32  ·  16 MiB  ·  AtlasFS\n\nKomutlar için help yaz. İlk programını şu sırayla çalıştır.\n  cat ${source}\n  atlasc ${source}\n  ./${file}\n`,
  );
  home();
  update();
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
    const el = document.createElement("button");
    el.textContent = cmd;
    el.title = explain(cmd);
    el.onclick = () => {
      replace(cmd);
      enter();
    };
    q(".shortcuts").append(el);
  }
  if (innerWidth > 900) term.focus();
  return () => {
    resize.disconnect();
    term.dispose();
  };
}
