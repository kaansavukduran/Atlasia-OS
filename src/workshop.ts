import { editorPages } from "./textPages";
import { AtlasFS, translate } from "./kernel";
import { btn, esc, icon, q } from "./common";
import { experiment, experiments, type Frame } from "./experiments";
import { lessons } from "./lessons";
import { state, save } from "./storage";
import { fieldHint, labFields, structured } from "./labFields";
import { diagram } from "./labDiagrams";
import { sideLab } from "./labSystems";
import { versionsBar } from "./labVersions";

export function workshop(id: number) {
  const l = lessons[id],
    kind = l.lab,
    form = structured(kind),
    host = q("#workspace");
  let frames: Frame[] = [],
    idx = 0,
    timer = 0,
    worker: Worker | undefined;
  const source =
    '<textarea aria-label="' +
    (form ? "Girdi satırı" : "Kaynak") +
    '" spellcheck="false" id="source" maxlength="4096" rows="' +
    Math.max(1, l.initial.split("\n").length) +
    '"></textarea>';
  host.innerHTML =
    '<div class="labhead">' +
    icon("FlaskConical") +
    "<h2>" +
    experiments[kind] +
    "</h2>" +
    btn("expand", "Maximize", "Genişlet") +
    "</div>" +
    '<div class="work"><div class="script">' +
    (form ? "Deney ayarları" : '<label for="source">Kaynak</label>') +
    '<button id="original">' +
    icon("RotateCcw") +
    "Örneği yükle</button></div>" +
    (form ? '<div class="lab-fields"></div>' : source) +
    '<p class="lab-hint">' +
    fieldHint(kind) +
    "</p>" +
    (form
      ? '<details class="raw-source"><summary>Girdi satırını düzenle</summary>' +
        source +
        "</details>"
      : "") +
    '<div class="walk"><button id="restart" title="Başa dön" aria-label="Başa dön">' +
    icon("RotateCcw") +
    '</button><button id="back">' +
    icon("ArrowLeft") +
    ' Geri</button><span></span><button id="go">Adım ' +
    icon("StepForward") +
    '</button><button id="end">Sonucu gör</button><button class="primary" id="run"></button></div>' +
    '<div id="result"></div>' +
    '<div class="lab-compare"><button id="pin">' +
    icon("Copy") +
    'Bu adımı sabitle</button><button id="unpin">Sabitlemeyi kaldır</button><details><summary>Karşılaştır</summary><div></div></details></div>' +
    (kind === "compiler"
      ? '<div class="compiler-actions"><button data-a="compare">Atlas-8 ve Atlas-32’yi karşılaştır</button><button id="transfer">Atlas-32’ye kaydet ve aç →</button><p id="transferInfo" role="status"></p></div>'
      : kind === "os"
        ? '<a class="row" href="#/bilgisayarim">Atlas-32 terminalini aç →</a>'
        : "") +
    '<div class="trail" aria-label="Adımlar"></div></div>';
  const work = q("#workspace .work"),
    area = host.querySelector<HTMLTextAreaElement>("#source")!;
  const updatePages = editorPages(area);
  const run = q("#run"),
    result = q("#result"),
    trail = q("#workspace .trail"),
    compare = q("#workspace .lab-compare"),
    details = compare.querySelector("details")!;
  const buttons = ["go", "back", "end", "restart", "run"].map((name) =>
    q("#" + name),
  );
  area.value = state.programs[id] ?? l.initial;
  const refresh = form
    ? labFields(q("#workspace .lab-fields"), kind, area, edit)
    : () => {};
  let invalid = false;
  const load = (value: string) => {
    if (value.length > 4096) throw Error();
    area.value = value;
    refresh();
    edit();
  };
  const versions = versionsBar(
    id,
    () => {
      if (invalid) throw Error();
      return area.value;
    },
    load,
  );
  work.insertBefore(versions, trail);
  sideLab(work, kind);
  if (kind === "compiler")
    q("#transfer").onclick = () => {
      try {
        translate(area.value);
        const fs = new AtlasFS(state.disk);
        const name = "ders" + (id + 1) + ".at";
        if (
          fs.files.has(name) &&
          fs.files.get(name) !== area.value &&
          !confirm(name + " üzerindeki mevcut metin değişecek. Kaydedilsin mi?")
        )
          return;
        fs.write(name, area.value);
        state.disk = Object.fromEntries(fs.files);
        void save();
        location.hash = "#/bilgisayarim/" + name;
      } catch (e) {
        q("#transferInfo").textContent = (e as Error).message;
      }
    };
  const snapshot = (frame: Frame, source?: string) =>
    "<b>" +
    esc(frame.title) +
    "</b><code>" +
    esc(
      [source, frame.values?.join(" "), frame.body].filter(Boolean).join("\n"),
    ) +
    "</code>";
  let pinned = "";
  function compareSteps() {
    const previous = pinned || (idx ? snapshot(frames[idx - 1]) : "");
    q("#unpin").hidden = !pinned;
    details.querySelector("div")!.innerHTML =
      "<section><h4>" +
      (pinned ? "Sabitlenen" : "Önceki adım") +
      "</h4>" +
      (previous || "İlerle veya ilk adımı sabitleyip girdiyi değiştir.") +
      "</section>" +
      "<section><h4>Şimdi</h4>" +
      snapshot(frames[idx], pinned ? area.value : undefined) +
      "</section>";
  }
  q("#pin").onclick = () => {
    pinned = snapshot(frames[idx], area.value);
    compareSteps();
    details.open = true;
  };
  q("#unpin").onclick = () => {
    pinned = "";
    compareSteps();
  };
  function pause() {
    clearInterval(timer);
    timer = 0;
    run.innerHTML = icon("Play") + "Çalıştır";
  }
  function paint() {
    const f = frames[idx],
      end = idx === frames.length - 1;
    if (end) pause();
    q(".walk span").textContent = idx + 1 + " / " + frames.length;
    q("#go").toggleAttribute("disabled", end);
    q("#back").toggleAttribute("disabled", idx === 0);
    q("#restart").toggleAttribute("disabled", idx === 0 && !timer);
    q("#end").toggleAttribute("disabled", end);
    run.toggleAttribute("disabled", frames.length < 2);
    result.innerHTML =
      '<h3 aria-live="polite">' +
      esc(f.title) +
      "</h3>" +
      diagram(kind, frames, idx) +
      (kind === "compiler" && idx === 0 && f.syntax
        ? ""
        : "<pre>" +
          esc(f.body || "Bu adımda ekrana yazılan bir çıktı yok.") +
          "</pre>") +
      (f.why
        ? '<div class="lab-why"><b>Neden?</b> ' + esc(f.why) + "</div>"
        : "");
    compare.hidden = !f.why;
    compareSteps();
    trail
      .querySelector('[aria-current="step"]')
      ?.removeAttribute("aria-current");
    const current = trail.children[idx] as HTMLElement | undefined;
    current?.setAttribute("aria-current", "step");
    if (current) {
      const y = current.offsetTop;
      if (
        y < trail.scrollTop ||
        y + current.offsetHeight > trail.scrollTop + trail.clientHeight
      )
        trail.scrollTop = y;
    }
  }
  function show(data: Frame[]) {
    updatePages();
    frames = data;
    idx = 0;
    trail.innerHTML =
      data.length > 1
        ? data
            .map(
              (f, i) =>
                '<button data-idx="' +
                i +
                '">' +
                (i + 1) +
                " · " +
                esc(f.title) +
                "</button>",
            )
            .join("")
        : "";
    paint();
  }
  const error = (text: string) =>
    show([{ title: "Girdiyi düzenle", body: text }]);
  function compute(changed = false, message?: string) {
    pause();
    worker?.terminate();
    worker = undefined;
    if (message) return error(message);
    if (
      changed &&
      ["os", "compiler"].includes(kind) &&
      typeof Worker !== "undefined"
    ) {
      worker = new Worker(new URL("./runner.ts", import.meta.url), {
        type: "module",
      });
      const active = worker;
      result.textContent = "Program çalışıyor…";
      compare.hidden = true;
      trail.innerHTML = "";
      for (const button of buttons) button.toggleAttribute("disabled", true);
      active.onmessage = (e) => {
        if (active !== worker || !host.isConnected) return;
        active.terminate();
        show(e.data);
      };
      active.onerror = () => {
        if (active === worker && host.isConnected) compute();
      };
      active.postMessage({ kind, input: area.value });
      return;
    }
    try {
      show(experiment(kind, area.value));
    } catch (e) {
      error((e as Error).message);
    }
  }
  function edit(message?: string) {
    invalid = !!message;
    if (!invalid) {
      state.programs[id] = area.value;
      void save();
    }
    compute(true, message);
  }
  q("#original").onclick = () => load(l.initial);
  area.oninput = () => {
    refresh();
    edit();
  };
  function go(i: number) {
    pause();
    idx = i;
    paint();
  }
  q("#restart").onclick = () => go(0);
  q("#back").onclick = () => go(Math.max(0, idx - 1));
  q("#go").onclick = () => go(Math.min(frames.length - 1, idx + 1));
  q("#end").onclick = () => go(frames.length - 1);
  run.onclick = () => {
    if (timer) {
      pause();
      paint();
      return;
    }
    if (idx === frames.length - 1) idx = 0;
    run.innerHTML = icon("Pause") + "Duraklat";
    timer = window.setInterval(
      () => {
        idx++;
        paint();
      },
      kind === "orbit" &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 100
        : 850,
    );
    paint();
  };
  trail.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>("[data-idx]")
      ?.dataset.idx;
    if (k !== undefined) go(Number(k));
  };
  compute();
  return () => {
    pause();
    worker?.terminate();
    worker = undefined;
  };
}
