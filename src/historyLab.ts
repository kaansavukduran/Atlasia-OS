import { btn, esc, icon, seq, type Icon } from "./common";
import { models, type Frame } from "./historyModels";
import "./history.css";

const cog = seq(10)
  .flatMap((i) =>
    [0, 4, 20, 24].map((offset, j) => {
      const angle = ((i * 36 + offset - 12) * Math.PI) / 180;
      const r = j === 0 || j === 3 ? 81 : 88;
      return (
        (r * Math.sin(angle)).toFixed(1) +
        "," +
        (-r * Math.cos(angle)).toFixed(1)
      );
    }),
  )
  .join(" ");

function wheels(
  now: number,
  prev: number | undefined,
  pascal: boolean,
  at: number,
  frames: Frame[],
) {
  const digits = (v: number) => String(v).padStart(3, "0");
  const position = pascal ? (at === 0 ? 2 : 3 - at) : -1;
  const c = frames[at].values.find(([k]) => k === "Elde")?.[1];
  return `<svg class="histWheels" viewBox="0 0 648 245" aria-label="Çarklar ${digits(now).split("").join(", ")}" role="img">
  <defs>
   <g id="hist-cog">
    <polygon points="${cog}" fill="var(--h-iron)" stroke="currentColor" stroke-width="1.6"/>
    <circle r="76" fill="none" stroke="currentColor" stroke-width="1.3"/>
    ${seq(10)
      .map(
        (i) => `<g transform="rotate(${-i * 36})">
     <path d="M0 -76v4 M-10 -75v2 M10 -75v2" stroke="currentColor" stroke-width="1.35"/>
     <text y="-53" fill="currentColor" font-size="18">${i}</text>
     <circle cy="-44" r="2.6" fill="var(--h-face)"/>
    </g>`,
      )
      .join("")}
    <circle r="38" fill="var(--h-face)" stroke="currentColor"/>
   </g>
  </defs>
  ${["Yüzler", "Onlar", "Birler"]
    .map((title, j) => {
      const digit = +digits(now)[j],
        last = prev == null ? digit : +digits(prev)[j];
      const turns =
        prev != null && ((position === j && c) || (!pascal && last > digit))
          ? 1
          : 0;
      const selected = position === j || (!pascal && digit !== last);
      return `<g transform="translate(${108 + j * 216} 108)" class="${selected ? "histOn" : ""}">
       <g transform="translate(0 4)" opacity=".6"><polygon points="${cog}" fill="var(--h-face)"/></g>
       <g style="--start:${last * 36}deg;--finish:${(digit + turns * 10) * 36}deg" class="histSpin ${(prev != null && last !== digit) || turns ? "turn" : ""}"><use href="#hist-cog"/></g>
       <path d="M-8 -101H8L0 -89Z" fill="currentColor"/>
       <text y="14" font-size="46" fill="var(--text)">${digit}</text>
       <text y="120" font-size="20" fill="currentColor">${title}</text>
       ${j > 0 && pascal ? `<g class="${c && position === j ? "histOn" : "histArrow"}" stroke-width="2.6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-94 0h-28l8 -8 M-122 0l8 8"/>${c && position === j ? '<text x="-108" y="-14" font-size="17" stroke="none" fill="currentColor">+1</text>' : ""}</g>` : ""}
     </g>`;
    })
    .join("")}</svg>`;
}
function diagram(frame: Frame, rowCount: number, lab: string) {
  const { columns = 0, pixels = [], timeline } = frame;
  if (timeline)
    return `<div class="histTime">${timeline.map((name, i) => `<span>${i + 1}<b>${esc(name)}</b></span>`).join("")}</div>`;
  if (!columns) return "";
  const weave = lab === "weave";
  const rows = weave ? rowCount : pixels.length;
  return `<div class="histPixels ${weave ? "histWeave" : ""}" style="--cols:${columns}" role="img" aria-label="${weave ? "Dokuma" : "Görüntü"} ${pixels.map((row) => row.toString(2).padStart(columns, "0")).join(", ")}">
    ${seq(rows)
      .map((i) =>
        seq(columns)
          .map(
            (col) =>
              `<i class="${pixels[i] === undefined ? "empty" : pixels[i] & (1 << (columns - col - 1)) ? "on" : "off"}"></i>`,
          )
          .join(""),
      )
      .join("")}
  </div>`;
}
const button = (action: string, label: string, symbol?: Icon, cls = "") =>
  `<button type="button" data-history="${action}" class="${cls}">${symbol ? icon(symbol) : ""}${label}</button>`;

type Saved = { active: number[]; own?: number[] };
export function historyLab(
  root: HTMLElement,
  lab: string,
  initial: string,
  save: (s: string) => void,
  saved?: string,
) {
  const model = models[lab],
    { fields, grid } = model;
  const example: number[] = JSON.parse(initial);
  function valid(a: unknown): a is number[] {
    return (
      Array.isArray(a) &&
      a.length === example.length &&
      a.every((v, i) => {
        const { min, max } = fields[i] ?? {
          min: 0,
          max: 2 ** (grid?.columns.length ?? 0) - 1,
        };
        return Number.isInteger(v) && v >= min && v <= max;
      })
    );
  }
  let input = [...example],
    own: number[] | undefined;
  if (saved) {
    try {
      const record: Saved = JSON.parse(saved);
      if (valid(record?.active)) input = record.active;
      if (valid(record?.own)) own = record.own;
    } catch {
      /* An incompatible local draft must not prevent the lesson opening. */
    }
  }
  const persist = () => save(JSON.stringify({ active: input, own }));
  let at = 0,
    timer = 0,
    frames = model.frames(input);
  const rows = input.length - fields.length;
  root.innerHTML = `<div class="labhead histHead">${icon("Cpu")}<h2>${esc(model.name)}</h2><small>Eğitim modeli</small>${btn("expand", "Maximize", "Genişlet")}</div>
    <div class="historyLab" id="result">
     <div class="histInner">
      <div class="histFields">${fields.map((f, i) => `<label>${esc(f.name)}${f.choices ? `<select data-field="${i}">${f.choices.map((v, j) => `<option value="${j}">${esc(v)}</option>`).join("")}</select>` : `<input data-field="${i}" type="number" inputmode="numeric" min="${f.min}" max="${f.max}" required>`}</label>`).join("")}</div>
      <div class="histError" role="alert"></div>
      <div class="histScene">
       ${
         grid
           ? `<div class="histGrid" role="group" aria-label="${grid.label}" style="--cols:${grid.columns.length}">
         ${grid.columns.map((c) => `<span>${c}</span>`).join("")}
         ${seq(rows)
           .map((i) =>
             grid.columns
               .map(
                 (c, j) =>
                   `<button type="button" data-history="hole-${i}-${j}" aria-label="${grid.row} ${i + 1}, ${c}"></button>`,
               )
               .join(""),
           )
           .join("")}
        </div>`
           : ""
       }
       <div class="histDiagram"></div>
      </div>
      <div class="histReadout"></div>
      <div class="histActions">
       ${button("reset", "Başa al", "RotateCcw")}${button("undo", "Geri", "Undo2")}<span class="histAt"></span>${button("step", "Adım", "StepForward")}${button("play", "Çalıştır", "Play", "primary")}
      </div>
      <div class="histLive" role="status" aria-atomic="true"></div>
      <details class="histCompare"><summary>Adımları karşılaştır</summary><div></div></details>
      <div class="histDraft">
        ${button("example", "Örneğe dön", "RotateCcw")}${button("own", "Kendi sürümümü sakla", "Save")}${button("restore", "Sürümümü aç", "FolderOpen")}
      </div>
      <div class="histMessage" role="status"></div>
      <details><summary>Deney nasıl kullanılır?</summary>
       <p>Adım tek işlem yapar. Geri son işlemden önceki durumu gösterir. Çalıştır işlemleri sırayla oynatır. Duraklat ile bekleyebilir, Başa al ile girdilerini koruyarak ilk adıma dönebilirsin.</p>
       <p>${grid ? "Bir kareye dokunarak aç veya kapat. Dolu işaret 1, boş işaret 0 demek. " : ""}Girdileri değiştirince deney başa döner. Örneğe dön ilk ayarları getirir. Kendi sürümümü sakla bu dersteki girdi düzenini ayrı tutar. Sürümümü aç ile o düzene dönebilirsin.</p>
       <p>Bu deney belirli bir ilkeyi gösterir. Tarihsel donanımın tamamını taklit etmez.</p>
      </details>
     </div>
    </div>`;
  const q = (s: string) => root.querySelector<HTMLElement>(s)!;
  const control = (key: string) =>
    q('[data-history="' + key + '"]') as HTMLButtonElement;
  const editors = Array.from(
    root.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-field]"),
  );
  const message = q(".histMessage");
  function stop() {
    clearInterval(timer);
    timer = 0;
  }
  function paint(animate = false) {
    if (at === frames.length - 1) stop();
    const frame = frames[at];
    if (grid) {
      for (let i = 0; i < rows; i++)
        grid.columns.forEach((_, j) => {
          const pos = grid.columns.length - 1 - j;
          const on = Boolean(input[fields.length + i] & (1 << pos));
          const cell = control("hole-" + i + "-" + j);
          cell.setAttribute("aria-pressed", String(on));
          cell.classList.toggle("histRow", i === at - 1);
          cell.textContent = on ? "●" : "○";
        });
    }
    q(".histDiagram").innerHTML =
      frame.wheels == null
        ? diagram(frame, rows, lab)
        : wheels(
            frame.wheels,
            animate ? frames[at - 1]?.wheels : undefined,
            lab === "pascaline",
            at,
            frames,
          );
    q(".histReadout").innerHTML = frame.values
      .map(([name, value]) => `<div>${esc(name)}<b>${esc(value)}</b></div>`)
      .join("");
    q(".histLive").innerHTML =
      `<strong>${esc(frame.change)}</strong><p>${esc(frame.why)}</p>`;
    q(".histCompare div").innerHTML = frames
      .slice(0, at + 1)
      .map(
        (f, i) =>
          `<div><b>${i} · ${esc(f.change)}</b><br>${f.values.map(([k, v]) => esc(k) + " " + esc(v)).join(" · ")}</div>`,
      )
      .join("");
    q(".histAt").textContent = at + " / " + (frames.length - 1);
    control("play").innerHTML = timer
      ? icon("Pause") + "Duraklat"
      : icon("Play") + "Çalıştır";
    control("restore").hidden = !own;
    control("undo").setAttribute("aria-disabled", String(!at));
    control("step").setAttribute(
      "aria-disabled",
      String(at === frames.length - 1),
    );
  }
  function setup() {
    stop();
    editors.forEach((el, i) => (el.value = String(input[i])));
    q(".histError").textContent = "";
    at = 0;
    frames = model.frames(input);
    paint();
  }
  function check() {
    const invalid = editors.findIndex((el) => !el.checkValidity());
    const f = fields[invalid];
    q(".histError").textContent = f
      ? f.name +
        " için " +
        f.min +
        " ile " +
        f.max +
        " arasında bir tam sayı gir. Son geçerli değer korunuyor."
      : "";
    return !f;
  }
  function edit() {
    stop();
    message.textContent = "";
    if (check()) {
      editors.forEach((el, i) => (input[i] = Number(el.value)));
      at = 0;
      frames = model.frames(input);
      persist();
    }
    paint();
  }
  function advance() {
    if (at < frames.length - 1) at++;
    paint(true);
  }
  function click(e: MouseEvent) {
    const action = (e.target as HTMLElement).closest("button")?.dataset.history;
    if (!action) return;
    const playing = !!timer;
    stop();
    message.textContent = "";
    if (action === "example" || action === "restore") {
      input = [...(action === "example" ? example : (own ?? input))];
      setup();
      persist();
      message.textContent =
        action === "example"
          ? "Çalışan örneğe döndün."
          : "Kendi sürümün açıldı.";
      return;
    }
    if (!check()) {
      editors.find((el) => !el.validity.valid)?.focus();
      paint();
      return;
    }
    if (action.startsWith("hole-") && grid) {
      const [, i, j] = action.split("-");
      input[fields.length + Number(i)] ^=
        1 << (grid.columns.length - 1 - Number(j));
      edit();
      return;
    }
    if (action === "play" && !playing) {
      if (at === frames.length - 1) at = 0;
      timer = window.setInterval(advance, 1150);
      advance();
      return;
    }
    if (action === "step" && at < frames.length - 1) {
      advance();
      return;
    }
    if (action === "undo" && at) at--;
    if (action === "reset") at = 0;
    if (action === "own") {
      own = [...input];
      persist();
      message.textContent =
        "Kendi sürümün hazır. Örneğe döndükten sonra Sürümümü aç ile geri getirebilirsin.";
    }
    paint();
  }
  setup();
  const area = q(".historyLab");
  editors.forEach((el) => el.addEventListener("input", edit));
  area.addEventListener("click", click);
  return () => {
    stop();
    area.removeEventListener("click", click);
    editors.forEach((el) => el.removeEventListener("input", edit));
  };
}
