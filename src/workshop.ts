import { AtlasFS, translate } from "./kernel";
import { btn, esc, icon, q } from "./common";
import { experiment, experiments, type Frame } from "./experiments";
import { lessons } from "./lessons";
import { state, save } from "./storage";
export function workshop(id: number) {
  const l = lessons[id],
    host = q("#workspace");
  let frames: Frame[] = [],
    idx = 0;
  host.innerHTML = `<div class="labhead">${icon("FlaskConical")}<h2>${experiments[l.lab]}</h2>${btn("expand", "Maximize", "Genişlet")}</div>
 <div class="work"><div class="script"><label for="source">${["os", "compiler", "git", "rust", "shell"].includes(l.lab) ? "Kaynak" : "Girdi"}</label><button id="original">Örneği yükle</button></div>
 <textarea spellcheck="false" id="source" maxlength="4096" rows="${Math.max(1, l.initial.split("\n").length)}"></textarea>
 <div class="walk"><button id="back">${icon("ArrowLeft")} Geri</button><span></span><button id="go">Adım ${icon("StepForward")}</button><button class="primary" id="end">Sonucu gör</button></div>
 ${l.lab === "compiler" ? '<button id="transfer">Atlas-32’ye kaydet ve aç →</button><p id="transferInfo"></p>' : l.lab === "os" ? '<a class="row" href="#/bilgisayarim">Atlas-32 terminalini aç →</a>' : ""}
 <div id="result" aria-live="polite"></div></div>`;
  const area = host.querySelector("textarea")!;
  if (l.lab === "compiler")
    q("#transfer").onclick = () => {
      try {
        translate(area.value);
        const fs = new AtlasFS(state.disk);
        const name = "ders" + (id + 1) + ".at";
        fs.write(name, area.value);
        state.disk = Object.fromEntries(fs.files);
        void save();
        location.hash = "#/bilgisayarim/" + name;
      } catch (e) {
        q("#transferInfo").textContent = (e as Error).message;
      }
    };
  area.value = state.programs[id] ?? l.initial;
  function paint() {
    const frame = frames[idx];
    q(".walk span").textContent = idx + 1 + " / " + frames.length;
    q("#go").toggleAttribute("disabled", idx === frames.length - 1);
    q("#back").toggleAttribute("disabled", idx === 0);
    q("#result").innerHTML =
      `<h3>${esc(frame.title)}</h3><div class="vals">${frame.values?.map((x) => `<code>${esc(x)}</code>`).join("") ?? ""}</div><pre>${esc(frame.body)}</pre><div class="trail">${frames.length > 1 ? frames.map((f, j) => `<button data-idx="${j}" aria-current="${j === idx ? "step" : "false"}">${j + 1} · ${esc(f.title)}</button>`).join("") : ""}</div>`;
  }
  function compute() {
    try {
      frames = experiment(l.lab, area.value);
    } catch (e) {
      frames = [{ title: "Girdiyi düzenle", body: (e as Error).message }];
    }
    idx = 0;
    paint();
  }
  q("#original").onclick = () => {
    area.value = l.initial;
    area.dispatchEvent(new Event("input"));
  };
  area.oninput = () => {
    state.programs[id] = area.value;
    void save();
    compute();
  };
  q("#back").onclick = () => {
    idx = Math.max(0, idx - 1);
    paint();
  };
  q("#go").onclick = () => {
    idx = Math.min(frames.length - 1, idx + 1);
    paint();
  };
  q("#end").onclick = () => {
    idx = frames.length - 1;
    paint();
  };
  q("#result").onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>("[data-idx]")
      ?.dataset.idx;
    if (k) {
      idx = +k;
      paint();
    }
  };
  compute();
}
