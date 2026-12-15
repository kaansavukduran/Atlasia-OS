import { circuit, adder, validCircuit } from "./circuit";
import { historyLab } from "./historyLab";
import { historyLabs } from "./historyLessons";
import { versionsBar } from "./labVersions";
import { relay, bus, reason, carries } from "./labHardware";
import "./lab.css";
import { experiments } from "./experiments";
import { workshop } from "./workshop";
import { btn, esc, icon, q, seq, pad } from "./common";
import { lessons } from "./lessons";
import { state, save } from "./storage";
import { alu, CPU, assemble, bin, hex } from "./machine";
export const names: Record<string, string> = {
  ...historyLabs,
  ...experiments,
  bits: "Bit laboratuvarı",
  gate: "Mantık kapıları",
  tape: "Turing makinesi",
  alu: "Atlas ALU",
  reg: "Yazmaç",
  ram: "Bellek görünümü",
  cpu: "Atlas-8 işlemcisi",
};
type Snapshot = { values: number[]; mode: string; wires?: number[] };
let id = 0,
  lab = "",
  v: number[] = [],
  init = "",
  gate = "",
  past: Snapshot[] = [],
  previous = "",
  changed = "",
  timer = 0,
  cpu: CPU | undefined,
  error = "",
  messages: string[] = [],
  speed = 450;
let dispose = () => {};
export function cleanup() {
  clearInterval(timer);
  timer = 0;
  dispose();
  dispose = () => {};
}
const operations: Record<string, (a: number, b: number) => number> = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  XOR: (a, b) => a ^ b,
  NAND: (a, b) => 1 - (a & b),
  NOR: (a, b) => 1 - (a | b),
  XNOR: (a, b) => 1 - (a ^ b),
  NOT: (a) => 1 - a,
  ADD: (a, b) => (a + b) & 255,
};
const choices = (items: string[], active: string) =>
  `<div class="choices">${items.map((t) => `<button data-a="op:${t}" aria-pressed="${active === t}">${t}</button>`).join("")}</div>`;
function numberInput(name: string, n: number, j: number) {
  return `<label>${name} <input aria-label="${name}" type="number" required min="0" max="255" value="${n}" data-num="${j}"></label>`;
}
function bitBoard(n: number) {
  const bits = [...bin(n)];
  const wires = bits
    .map((b, i) => {
      const x = 50 + 100 * i,
        offset = i - 3.5,
        start = 400 + offset * 18,
        y = 21 + (3.5 - Math.abs(offset)) * 13;
      return `<g class="wire v${b}"><path d="M${start} 0 V${y} l${Math.sign(offset) * 13} 13 H${x - Math.sign(offset) * 14} L${x} ${y + 27} V102"/><circle cx="${x}" cy="102" r="4"/></g>`;
    })
    .join("");
  return `<div class="board"><div class="chip">${icon("Cpu")} 1 BAYT</div>
 <svg aria-hidden="true" class="traces" viewBox="0 0 800 110">${wires}</svg>
 <div class="switches">${bits.map((b, i) => `<button title="Bit ${7 - i}, ağırlık ${128 >> i}" aria-pressed="${b === "1"}" data-a="flip:${7 - i}"><span class="sr">Bit ${7 - i}, değer ${b}, ağırlık ${128 >> i}</span><small aria-hidden="true">2<sup>${7 - i}</sup></small><strong aria-hidden="true">${b}</strong><em aria-hidden="true">${128 >> i}</em></button>`).join("")}</div>
 <div class="readout">${[
   ["İkili", bits.join("")],
   ["Onluk", n],
   ["Onaltılık", hex(n)],
 ]
   .map(
     ([t, x], i) =>
       `<div><label>${t} <small>${["BIN", "DEC", "HEX"][i]}</small></label><b>${x}</b></div>`,
   )
   .join("")}</div>
 ${id === 1 ? `<p>ASCII · ${n >= 32 && n <= 126 ? esc(String.fromCharCode(n)) : "Yazdırılabilir karakter yok"}</p>` : id === 7 ? `<p>Sekizlik · ${n.toString(8)}</p>` : [9, 10].includes(id) ? `<p>İşaretli · ${n > 127 ? n - 256 : n}</p>` : ""}</div>`;
}
const desc = () => {
  const [a, b] = v;
  switch (lab) {
    case "bits":
      return (
        bin(a) +
        "₂ = " +
        (seq(8)
          .reverse()
          .filter((j) => a & (1 << j))
          .map((j) => 1 << j)
          .join(" + ") || "0") +
        " = " +
        a +
        "₁₀"
      );
    case "tape":
      return v[9]
        ? "Durdu · " +
            (v[8] === 8 ? "Bant sınırı" : "İlk boş kareye 1 yazıldı.")
        : "Kafa " + (v[8] + 1) + ". kareyi okuyor.";
    case "reg":
      return "Giriş " + a + " · Q = " + b + " · Saat " + v[2];
    case "alu":
      return a + " " + gate + " " + b + " → " + operations[gate](a, b);
    case "ram":
      return hex(8192 + v[16], 4) + " adresinde " + v[v[16]] + " saklı.";
    case "gate":
      if (gate === "Devre")
        return "NAND · " + state.circuit.length / 2 + " kapı";
      return (
        (gate === "NOT" ? "NOT " + a : a + " " + gate + " " + b) +
        " → " +
        operations[gate](a, b)
      );
    default:
      return (
        error ||
        (cpu?.last || "Program belleğe yüklendi.") +
          " · PC " +
          hex(cpu?.pc ?? 0, 4)
      );
  }
};
function log(msg: string) {
  messages.unshift(msg);
  messages.length = Math.min(messages.length, 60);
  journal();
}
function journal() {
  q("#lines").innerHTML = messages
    .map(
      (m, j) =>
        `<div><span>${pad(messages.length - j)}</span><i>›</i> ${esc(m)}</div>`,
    )
    .join("");
}
function renderCPU() {
  if (!cpu) return '<p class="error">' + esc(error) + "</p>";
  const {
    r,
    pc,
    ir,
    sp,
    zero,
    carry,
    negative,
    overflow,
    program,
    address,
    mem,
    ticks,
    out,
    halted,
  } = cpu;
  return `<div class="regs">${[...r].map((x, j) => `<div>R${j} <b>${x}</b></div>`).join("")}</div>
 ${bus(cpu, state.programs[id] ?? init)}
 <p>PC ${hex(pc, 4)} · SP ${hex(sp, 4)} · IR ${hex(ir)}</p><p>${["Z", "C", "N", "V"].map((k, i) => k + " " + Number([zero, carry, negative, overflow][i])).join("　")}</p><p>RAM[${hex(address, 4)}] = ${mem[address]}</p>
 <h3>Makine kodu</h3><div class="bytes">${program.bytes
   .slice(0, 256)
   .map(
     (_, i) =>
       `<span class="${pc === i ? "lit" : ""}">${hex(mem[i]).slice(2)}</span>`,
   )
   .join(" ")}${program.bytes.length > 256 ? " …" : ""}</div>
 <p data-source-line="${halted || !ticks ? 0 : (program.lines.get(pc) ?? -1) + 1}">${ticks} komut · ${halted ? "Durdu" : "Sıradaki satır " + ((program.lines.get(pc) ?? -1) + 1)}</p><p class="lit">Çıkış › ${esc(out.slice(-240))}</p><span class="error">${esc(error)}</span>`;
}
function content() {
  const [a, b] = v;
  if (lab === "bits") return bitBoard(a);
  if (lab === "cpu") return renderCPU();
  if (lab === "tape")
    return `<div class="reader"><div class="readerLabel">${icon("Cpu")} Okuma kafası</div><div class="rail" style="--slot:${Math.min(v[8], 7)}"><i></i></div><div class="cells">${v
      .slice(0, 8)
      .map(
        (x, j) =>
          `<button data-a="cell:${j}" aria-label="${j + 1}. kare, değer ${x}" class="${j === v[8] ? "lit" : ""}">${x}</button>`,
      )
      .join(
        "",
      )}</div><div class="reading"><b>${v[9] ? "Durdu" : "Tarama"}</b> ${desc()}</div><div class="rules"><div><code>1</code> Sağa ilerle →</div><div><code>0</code> 1 yaz ve dur</div></div></div>`;
  if (lab === "reg")
    return `${choices(["Yükle", "Tut", "Artır"], gate)}<p>${numberInput("D", a, 0)}</p><div class="binary">${bin(b)}</div><h2>Q = ${b}</h2><p>Yükselen kenar sayacı · ${v[2]} (mod 256)</p>`;
  if (lab === "ram")
    return `${choices(["Yazılabilir", "Salt okunur"], gate)}<div class="memory">${v
      .slice(0, 16)
      .map(
        (x, i) =>
          `<button class="${v[16] === i ? "lit" : ""}" data-a="addr:${i}">${hex(8192 + i, 4)}<b>${hex(x)}</b></button>`,
      )
      .join(
        "",
      )}</div>${gate === "Yazılabilir" ? numberInput("Seçili bayt", v[v[16]], v[16]) : desc()}<p>İlk iki bayt · ${a + b * 256} (little-endian)</p>`;
  if (gate === "Devre")
    return (
      choices([...Object.keys(operations).slice(0, -1), "Devre"], gate) +
      circuit(state.circuit, a, b, v[2])
    );
  const result = operations[gate](a, b);
  if (lab === "alu") {
    let c = 0;
    const chain = seq(8)
      .map((j) => (c = (((a >> j) & 1) + ((b >> j) & 1) + c) >> 1))
      .reverse();
    return `${choices(["ADD", "AND", "OR", "XOR"], gate)}<p>${numberInput("A", a, 0)} ${numberInput("B", b, 1)}</p><div class="binary">${bin(a)}<br>${bin(b)}<hr>${bin(result)}</div><h2>${desc()}</h2>${gate === "ADD" ? `<p>Eldeler · ${chain.join(" ")}<br>C = ${c}　 V = ${+alu(a, b).overflow}</p>${carries(a, b)}<div class="choices"><button data-a="pascal">Pascaline ile karşılaştır · 99 + 1</button></div>${a === 99 && b === 1 ? "<p>Onluk 99 + 1 işleminde iki çark 9’dan 0’a döner. İkilik 01100011 sayısının en sağındaki iki 1 de aynı nedenle sıfırlanır. Her iki gösterimde sonuç 100’dür.</p>" : ""}` : ""}`;
  }
  return `${choices([...Object.keys(operations).slice(0, -1), "Devre"], gate)}<div class="logic"><div><button data-a="cell:0">A · ${a}</button>${gate !== "NOT" ? `<button data-a="cell:1">B · ${b}</button>` : ""}</div>━━<b>${gate}</b>━━<strong class="${result ? "lit" : ""}">${result}</strong></div>
 ${relay(gate, a, b)}
 <table><caption>Doğruluk tablosu</caption><thead><tr><th>A</th>${gate === "NOT" ? "" : "<th>B</th>"}<th>Çıkış</th></tr></thead><tbody>${seq(
   gate === "NOT" ? 2 : 4,
 )
   .map((j) => {
     const x = j % 2,
       y = j >> 1;
     return `<tr class="${a === x && (gate === "NOT" || b === y) ? "lit" : ""}"><td>${x}</td>${gate === "NOT" ? "" : `<td>${y}</td>`}<td>${operations[gate](x, y)}</td></tr>`;
   })
   .join("")}</tbody></table>`;
}
function compile(steps = 0) {
  error = "";
  try {
    cpu = new CPU(assemble(state.programs[id] ?? init));
    cpu.run(steps);
  } catch (e) {
    cpu = undefined;
    error = (e as Error).message;
  }
}
const modes: Record<string, string[]> = {
  gate: [...Object.keys(operations).slice(0, -1), "Devre"],
  ram: ["Yazılabilir", "Salt okunur"],
  reg: ["Yükle", "Artır", "Tut"],
  alu: ["ADD", "AND", "OR", "XOR"],
};
function validValues(data: number[]) {
  if (
    !Array.isArray(data) ||
    data.length !== v.length ||
    !data.every((x) => Number.isInteger(x) && x >= 0 && x <= 255)
  )
    return false;
  if (lab === "gate") return data.every((x) => x <= 1);
  if (lab === "ram") return data[16] <= 15;
  if (lab === "tape")
    return (
      data.slice(0, 8).every((x) => x <= 1) &&
      data[9] <= 1 &&
      data[8] <= 8 &&
      (data[8] < 8 || !!data[9])
    );
  return true;
}
function snapshot(): Snapshot {
  return {
    values: [...v],
    mode: gate,
    wires: lab === "gate" ? [...state.circuit] : undefined,
  };
}
function restoreSnapshot(s: Snapshot) {
  if (
    !validValues(s.values) ||
    (modes[lab] ? !modes[lab].includes(s.mode) : s.mode !== init) ||
    (lab === "gate" && (!Array.isArray(s.wires) || !validCircuit(s.wires)))
  )
    throw Error();
  v = [...s.values];
  gate = s.mode;
  if (lab === "gate" && s.wires) state.circuit = [...s.wires];
}
function remember() {
  if (lab === "cpu") return;
  past.push(snapshot());
  if (past.length > 128) past.shift();
}
function persist() {
  if (modes[lab]) state.modes[id] = gate;
  if (lab !== "cpu") state.values[id] = [...v];
  void save();
}
function start(reset = false) {
  past = [];
  previous = changed = error = "";
  gate = init;
  switch (lab) {
    case "bits":
      v = [+init];
      break;
    case "tape":
      v = [...bin(+init).split("").reverse().map(Number), 0, 0];
      break;
    case "reg":
      v = [+init, 0, 0];
      gate = "Yükle";
      break;
    case "ram":
      v = Array(17).fill(0);
      v[0] = +init;
      gate = "Yazılabilir";
      break;
    case "gate":
      v = [1, 0, 0];
      break;
    case "alu":
      v = init.split(",").map(Number);
      gate = "ADD";
      break;
    case "cpu":
      compile();
      v = [];
      break;
  }
  if (!reset && lab !== "cpu" && validValues(state.values[id]))
    v = [...state.values[id]];
  if (!reset && modes[lab]?.includes(state.modes[id])) gate = state.modes[id];
}
function paint(editingNumber = false) {
  const focus = document.activeElement?.getAttribute("data-a");
  const wire = document.activeElement?.getAttribute("data-wire");
  const open = q("#visual .carry-table")?.hasAttribute("open");
  const truth = q("#visual .truth-table")?.hasAttribute("open");
  const note = reason(lab, v, gate, state.circuit);
  const visual = q("#visual");
  const html =
    content() +
    (previous || note
      ? '<div class="lab-why">' +
        (previous
          ? "<b>Önce</b> " +
            esc(previous) +
            "<br><b>Şimdi</b> " +
            esc(desc()) +
            " " +
            esc(changed) +
            "<br>"
          : "") +
        (note ? "<b>Neden?</b> " + esc(note) : "") +
        "</div>"
      : "");
  // Preserve the input node (including caret, IME and spinner state) while
  // updating the rest of the display. Rebuilding on blur swallowed the click
  // on Step when the user had just changed a register input.
  const field =
    editingNumber && visual.querySelector(":scope > :has([data-num])");
  if (field) {
    const next = document.createElement("template");
    next.innerHTML = html;
    const wrapper =
      next.content.querySelector("[data-num]")!.closest("p") ??
      next.content.querySelector("label")!;
    while (field.previousSibling) field.previousSibling.remove();
    while (field.nextSibling) field.nextSibling.remove();
    while (wrapper.previousSibling) visual.prepend(wrapper.previousSibling);
    while (wrapper.nextSibling) visual.append(wrapper.nextSibling);
  } else visual.innerHTML = html;
  if (open) q("#visual .carry-table")?.setAttribute("open", "");
  if (truth) q("#visual .truth-table")?.setAttribute("open", "");
  const step = ["cpu", "tape", "reg"].includes(lab);
  q("#controls").innerHTML =
    btn("undo", "Undo2", "Geri al") +
    btn("reset", "RotateCcw", "Sıfırla", true) +
    (lab === "bits" ? btn("random", "Shuffle", "Rastgele", true) : "") +
    (step
      ? `<select aria-label="Adım süresi" id="speed">${[1200, 450, 100].map((x, i) => `<option value="${x}" ${x === speed ? "selected" : ""}>${["Yavaş", "Normal", "Hızlı"][i]}</option>`).join("")}</select>` +
        btn("step", "StepForward", "Adım", true) +
        btn(
          "play",
          timer ? "Pause" : "Play",
          timer ? "Duraklat" : "Çalıştır",
          true,
          "primary",
        )
      : "");
  q('[data-a="undo"]').toggleAttribute(
    "disabled",
    lab === "cpu" ? !cpu?.ticks : !past.length,
  );
  const stopped =
    (lab === "cpu" && (!cpu || cpu.halted || !!error)) ||
    (lab === "tape" && !!v[9]);
  for (const name of ["play", "step"])
    q('#controls [data-a="' + name + '"]')?.toggleAttribute(
      "disabled",
      stopped,
    );
  if (focus)
    q('#workspace [data-a="' + CSS.escape(focus) + '"]')?.focus({
      preventScroll: true,
    });
  if (wire)
    q('#workspace [data-wire="' + CSS.escape(wire) + '"]')?.focus({
      preventScroll: true,
    });
}
function stop() {
  clearInterval(timer);
  timer = 0;
}
function advance() {
  if (lab === "cpu") {
    try {
      const before = cpu && [...cpu.r];
      if (cpu && !cpu.halted && cpu.ticks < 10000) cpu.step();
      if (cpu && before)
        changed = before
          .flatMap((x, i) =>
            x === cpu!.r[i] ? [] : ["R" + i + " · " + x + " → " + cpu!.r[i]],
          )
          .join(" · ");
      if (!cpu || cpu.halted || cpu.ticks >= 10000) {
        stop();
        if (cpu?.ticks === 10000)
          error = "10.000 adım sınırı. Sıfırlayarak yeniden başlayabilirsin.";
      }
    } catch (e) {
      error = (e as Error).message;
      stop();
    }
  }
  if (lab === "reg") {
    if (gate === "Yükle") v[1] = v[0];
    if (gate === "Artır") v[1] = (v[1] + 1) & 255;
    v[2] = (v[2] + 1) & 255;
  }
  if (lab === "tape") {
    if (!v[9]) {
      if (v[v[8]] === 0) {
        v[v[8]] = 1;
        v[9] = 1;
      } else if (++v[8] === 8) v[9] = 1;
    }
    if (v[9]) stop();
  }
}
export function action(a: string) {
  const [op, k, n] = a.split(":"),
    i = Number(k);
  if (op === "clear") {
    messages = [];
    journal();
    return;
  }
  if (op === "wire") {
    previous = desc();
    remember();
    if (k === "add" && state.circuit.length < 36) state.circuit.push(0, 1);
    else if (k === "remove") state.circuit.splice(-2);
    else if (k === "adder") state.circuit = [...adder];
    else if (Number.isInteger(i) && i >= 0 && i < state.circuit.length) {
      const wires = [...state.circuit];
      wires[i] = Number(n);
      if (validCircuit(wires)) state.circuit = wires;
    }
    void save();
    paint();
    log(desc());
    return;
  }
  if (op === "expand") {
    const yes = q("#workspace").classList.toggle("full");
    q('[data-a="expand"]').outerHTML = btn(
      "expand",
      yes ? "Minimize" : "Maximize",
      yes ? "Küçült" : "Genişlet",
    );
    q('[data-a="expand"]').focus({ preventScroll: true });
    return;
  }
  if (
    ![
      "undo",
      "reset",
      "flip",
      "random",
      "pascal",
      "cell",
      "addr",
      "op",
      "num",
      "step",
      "play",
      "tick",
    ].includes(op)
  )
    return;
  if (op !== "tick" && op !== "play") stop();
  if (op === "play") {
    if (timer) stop();
    else {
      timer = window.setInterval(() => action("tick"), speed);
      action("tick");
    }
    paint();
    return;
  }
  previous = desc();
  changed = "";
  if (op === "undo") {
    if (lab === "cpu") compile(Math.max(0, (cpu?.ticks ?? 0) - 1));
    else if (past.length) restoreSnapshot(past.pop()!);
  } else if (op === "reset") {
    const stack = past;
    if (lab !== "cpu") remember();
    start(true);
    past = stack;
  } else {
    remember();
    switch (op) {
      case "op":
        if (modes[lab]?.includes(k)) gate = k;
        break;
      case "pascal":
        v = [99, 1];
        gate = "ADD";
        break;
      case "num":
        v[i] = Math.max(0, Math.min(255, Math.trunc(+n) || 0));
        break;
      case "flip":
        v[0] ^= 1 << i;
        break;
      case "random":
        v[0] = (v[0] + 1 + Math.floor(Math.random() * 255)) % 256;
        break;
      case "cell":
        v[i] ^= 1;
        if (lab === "tape") v[8] = v[9] = 0;
        break;
      case "addr":
        v[16] = i;
        break;
      default:
        advance();
    }
  }
  persist();
  paint(op === "num");
  log(
    (op === "flip"
      ? "Bit " + i + " " + (v[0] & (1 << i) ? "açıldı" : "kapandı") + " · "
      : "") + desc(),
  );
}
export function mount(index: number) {
  cleanup();
  id = index;
  ({ lab, initial: init } = lessons[id]);
  if (Object.hasOwn(historyLabs, lab)) {
    dispose = historyLab(
      q("#workspace"),
      lab,
      init,
      (s: string) => {
        state.programs[index] = s;
        void save();
      },
      state.programs[index],
    );
    return;
  }
  if (Object.hasOwn(experiments, lab)) {
    dispose = workshop(id);
    return;
  }
  start();
  q("#workspace").innerHTML =
    `<div class="labhead">${icon(lab === "cpu" ? "Cpu" : "CircuitBoard")}<h2>${names[lab]}</h2><small><i></i> Canlı</small>${btn("expand", "Maximize", "Genişlet")}</div>
 <div class="canvas ${lab}" tabindex="0" role="region" aria-label="Deney düzeneği">${lab === "cpu" ? '<div id="editor"></div>' : ""}<div id="visual" ${lab === "cpu" ? 'tabindex="0" role="region" aria-label="İşlemci durumu"' : ""}></div></div><div id="controls"></div>
 <section class="journal"><div>${icon("SquareTerminal")} İşlem günlüğü ${btn("clear", "Trash2", "Günlüğü temizle")}</div><div id="lines" tabindex="0" role="log" aria-label="İşlem günlüğü" aria-live="polite"></div></section>`;
  let reloadEditor = () => {};
  const own = versionsBar(
    id,
    () =>
      lab === "cpu" ? (state.programs[id] ?? init) : JSON.stringify(snapshot()),
    (source) => {
      stop();
      if (lab === "cpu") {
        state.programs[id] = source;
        void save();
        start();
        reloadEditor();
        paint();
        log(desc());
        return;
      }
      const old = snapshot();
      previous = desc();
      restoreSnapshot(JSON.parse(source));
      past.push(old);
      persist();
      paint();
      log(desc());
    },
  );
  q("#controls").after(own);
  q("#workspace").oninput = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.num && el.validity.valid && +el.value !== v[+el.dataset.num])
      action("num:" + el.dataset.num + ":" + el.value);
  };
  q("#workspace").onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.wire) action("wire:" + el.dataset.wire + ":" + el.value);
    if (el.dataset.num && !el.validity.valid) {
      log("0 ile 255 arasında bir tam sayı gir. Son geçerli değer korundu.");
      el.value = String(v[+el.dataset.num]);
      return;
    }
    if (el.id === "speed") {
      speed = +el.value;
      stop();
      paint();
    }
  };
  messages = [];
  paint();
  log(names[lab] + " hazır.");
  log(desc());
  if (lab === "cpu") {
    const host = q("#editor");
    import("./editor").then(({ editor }) => {
      if (!host.isConnected) return;
      reloadEditor = () => {
        dispose();
        host.replaceChildren();
        dispose = editor(
          host,
          state.programs[id] ?? init,
          (s) => {
            stop();
            state.programs[id] = s;
            previous = changed = "";
            void save();
            compile();
            paint();
            log(desc());
          },
          init,
        );
      };
      reloadEditor();
    });
  }
}
