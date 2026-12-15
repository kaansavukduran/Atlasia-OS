import { btn, esc, icon, q } from "../common";
import { route } from "../lessons";
import { state, save } from "../storage";
import { hush, speak } from "../narrate";
import { stories, storyIds } from "./stories";
import { flight, type Flight, fly } from "./flight";
import type { Target } from "./kit";
import "./guide.css";

export const guidedRoute = (id: number) => "#/birlikte/" + id;
export const hasGuide = (id: number) => Object.hasOwn(stories, id);
export function guidedId(hash: string) {
  const g = state.guide;
  if (!hash && g.active) return hasGuide(g.id) ? g.id : storyIds[0];
  const match = /^#\/birlikte\/(\d+)$/.exec(hash);
  if (match) return hasGuide(+match[1]) ? +match[1] : storyIds[0];
}

const chapter = (id: number) =>
  id < 400
    ? "İlk adımlar"
    : id < 419
      ? "Sayılar ve şekiller"
      : id < 440
        ? "Işık ve makineler"
        : "Bilgisayara iş ver";
const hand = `<svg class="tiny-hand" viewBox="-12 -15 84 98" aria-hidden="true">
<g transform="rotate(-17 12 2)">
 <path d="M9 45V3Q9-4 16-4Q23-4 23 4V25Q26 17 34 22L36 26Q41 22 47 27L49 31Q58 28 60 39L59 52Q57 68 48 73H22Q16 70 11 62L-1 46Q-5 39 2 37Q5 36 9 40Z" fill="#ffdc9d" stroke="#382b25" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M23 25v9m13-8v9m13-4v7" stroke="#884833" stroke-width="3" fill="none" stroke-linecap="round"/>
 <rect x="19" y="65" rx="5" width="36" height="13" fill="#e05a32" stroke="#382b25" stroke-width="3"/>
</g></svg>`;
const percent = (v: number, n: number) => (v * 100) / n + "%";
function aim(t: Target, i: number) {
  const left = Math.max(0, t.x - t.width / 2);
  const top = Math.max(0, t.y - t.height / 2);
  const width = Math.min(600, t.x + t.width / 2) - left;
  const height = Math.min(320, t.y + t.height / 2) - top;
  return `<button class="picture-target" data-touch="${i}" aria-label="${esc(t.label)}" style="left:${percent(left, 600)};top:${percent(top, 320)};width:${percent(width, 600)};height:${percent(height, 320)}"></button>`;
}
type Dialog = (title: string, html: string) => void;
export function openGuide(
  id: number,
  show: Dialog,
  go: (id: number, step?: number) => void,
  autoRead: boolean,
) {
  const g = state.guide;
  const story = stories[id],
    order = storyIds.indexOf(id);
  if (id !== g.id) g.step = 0;
  g.active = true;
  g.id = id;
  g.step = Math.min(g.step, story.steps.length - 1);
  const app = q("#app");
  document.title = story.title + " · Atlasia OS";
  app.innerHTML = `<header class="tiny-top">
 <button class="tiny-logo" data-tiny="list" aria-label="Atlasia OS · İlk adımlar"><img src="${import.meta.env.BASE_URL}mark.svg" alt="">Atlasia <span>OS</span></button>
 <button class="tiny-index" data-tiny="list" aria-label="${chapter(id)} · Bölümler">${icon("BookOpen")}<span>${chapter(id)}</span>${icon("ChevronDown")}</button>
 <button class="tiny-lab" data-tiny="lab" aria-label="Atölye">${icon("FlaskConical")}<span>Atölye</span></button>
 ${btn("math", "Sigma", "Matematik", true)}
 <button data-tiny="quiet"></button>
 ${btn("settings", "Settings", "Ayarlar", true)}
 </header>
 <aside id="warn" role="alert">Bu cihazda kayıt yapılamıyor.</aside>
 <div class="tiny" role="main">
 <div class="tiny-banner"><h1>${esc(story.title)}</h1><div class="tiny-dots" role="progressbar" aria-label="Bu bölümdeki adım" aria-valuemin="1" aria-valuemax="${story.steps.length}"></div></div>
 <div class="tiny-canvas"><div id="playfield" role="group" aria-label="${esc(story.title)}"></div></div>
 <div class="tiny-instruction"><button data-tiny="hear" aria-label="Tekrar dinle" title="Tekrar dinle">${icon("Volume2")}</button><p role="status" aria-live="polite" aria-atomic="true"></p></div>
 <div class="tiny-bottom"><button data-tiny="back">${icon("ArrowLeft")}Geri</button>
 <button data-tiny="hint">${icon("Pointer")}Göster</button>
 <button data-tiny="again">${icon("RotateCcw")}Tekrar</button>
 <button data-tiny="next" class="primary">Devam ${icon("ArrowRight")}</button>
 </div></div>`;
  const stage = q("#playfield"),
    instruction = q(".tiny-instruction p"),
    meter = q(".tiny-dots");
  const button = (name: string) =>
    q('[data-tiny="' + name + '"]') as HTMLButtonElement;
  let speech = 0,
    disposed = false,
    running = 0;
  let currentText = "",
    trial: Flight = { program: g.program, ran: -1 };
  const sim = () => id === 469 && g.step === story.steps.length - 1;
  const current = () => (sim() ? flight(trial) : story.steps[g.step]);
  const clips: Promise<Record<string, string>> = fetch(
    import.meta.env.BASE_URL + "ilk-adim/" + id + ".json",
  )
    .then((res) => (res.ok ? res.json() : {}))
    .catch(() => ({}));
  function stop() {
    ++speech;
    hush();
  }
  function read() {
    stop();
    if (g.quiet) return;
    const serial = speech;
    void clips.then((pack) => {
      if (
        disposed ||
        serial !== speech ||
        document.hidden ||
        document.querySelector("dialog[open]")
      )
        return;
      const data = pack[currentText];
      speak(
        id,
        currentText,
        () => {
          if (!disposed)
            button("hear").title = "Türkçe ses açılamadı. Yeniden dene.";
        },
        data ? "data:audio/mpeg;base64," + data : undefined,
      );
    });
  }
  function labelSound() {
    const b = button("quiet");
    b.innerHTML = icon(g.quiet ? "VolumeX" : "Volume2");
    b.title = g.quiet ? "Sesi aç" : "Sesi kapat";
    b.setAttribute("aria-label", b.title);
  }
  function cue(force = false) {
    const step = current();
    stage.querySelector(".tap-cue")?.remove();
    if (step.solo && !force) return;
    // A hint should complete a valid route, even if the child chose to fly up first.
    const pair = sim() && trial.ran === -1 && trial.program.length === 2;
    const target =
      pair && trial.program[0] === trial.program[1]
        ? step.targets[trial.program[0] === 1 ? 2 : 1]
        : step.targets.find((t) => !t.miss);
    if (!target) return;
    const x = target.x,
      y = target.y;
    stage.insertAdjacentHTML(
      "beforeend",
      `<div aria-hidden="true" class="tap-cue${y > 233 ? " flip-y" : ""}${x > 480 ? " flip-x" : ""}" style="left:${percent(x, 600)};top:${percent(y, 320)}">${hand}</div>`,
    );
  }
  function say(text: string, auto = true) {
    currentText = text;
    instruction.textContent = text;
    if (auto) read();
  }
  function draw(play = true, keyboard = false) {
    window.clearTimeout(running);
    const step = current(),
      done = !step.targets.length;
    const playing = sim() && trial.ran >= 0 && trial.ran < 3;
    stage.dataset.picture = id + "-" + g.step;
    stage.innerHTML =
      `<svg class="tiny-art" viewBox="0 0 600 320" aria-hidden="true">${step.art}</svg>` +
      step.targets.map(aim).join("");
    meter.innerHTML = story.steps
      .map(
        (_, i) =>
          `<i class="${i < g.step ? "past" : i === g.step ? "now" : ""}"></i>`,
      )
      .join("");
    meter.setAttribute("aria-valuenow", String(g.step + 1));
    button("back").disabled = !g.step && !order;
    button("hint").hidden = done || playing || (!g.step && !order);
    button("again").hidden = !done;
    button("next").hidden = !done;
    if (done) {
      const next = button("next");
      next.innerHTML = storyIds[order + 1]
        ? "Devam " + icon("ArrowRight")
        : "Matematik " + icon("Sigma");
      if (order < 3) next.insertAdjacentHTML("beforeend", hand);
    }
    if (!playing) cue();
    button("back").hidden = button("back").disabled;
    stage.classList.toggle("your-turn", !!step.solo);
    say(step.say, play && !playing);
    if (keyboard)
      (stage.querySelector("button") || button(done ? "next" : "back")).focus({
        preventScroll: true,
      });
    if (playing)
      running = window.setTimeout(() => {
        trial = fly(trial, -1);
        draw(true, keyboard);
      }, 850);
    void save();
  }
  function turn(n: number, keyboard = false) {
    if (n < 0) {
      const prev = storyIds[order - 1];
      if (prev !== undefined) go(prev, stories[prev].steps.length - 1);
      return;
    }
    g.step = n;
    trial = { program: g.program, ran: -1 };
    draw(true, keyboard);
  }
  function list() {
    const thumb = (k: number) => {
      const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320">' +
        stories[k].steps[0].art +
        "</svg>";
      return (
        '<img width="78" height="42" alt="" src="data:image/svg+xml,' +
        encodeURIComponent(svg) +
        '">'
      );
    };
    show(
      "İlk adımlar",
      `<p>Bir resim seç. Atölye düğmesiyle o konunun ayrıntılı dersine geçebilirsin.</p>` +
        storyIds
          .map(
            (k, i) =>
              (i === 0 || chapter(storyIds[i - 1]) !== chapter(k)
                ? "<h3>" + chapter(k) + "</h3>"
                : "") +
              `<a class="row tiny-row ${k === id ? "selected" : ""}" href="${guidedRoute(k)}" ${k === id ? 'aria-current="step"' : ""}>${thumb(k)}${esc(stories[k].title)}${icon("ChevronRight")}</a>`,
          )
          .join("") +
        btn("math", "Sigma", "Matematik · Taş Devri’nden 2026’ya", true) +
        btn("lessons", "BookOpen", "Tüm dersler", true) +
        btn("projects", "FolderOpen", "Projelerim", true),
    );
  }
  function tap(e: MouseEvent) {
    const el = (e.target as Element).closest("button");
    if (!el) {
      if (stage.contains(e.target as Node)) {
        say(current().say);
        cue();
      }
      return;
    }
    const keyboard = e.detail === 0;
    stop();
    if (el.hasAttribute("data-touch")) {
      const index = Number(el.dataset.touch);
      const step = current(),
        t = step.targets[index];
      if (!t) return;
      if (t.miss) {
        stage
          .querySelectorAll(".try-again")
          .forEach((n) => n.classList.remove("try-again"));
        el.classList.add("try-again");
        say(t.miss);
        return;
      }
      if (sim()) {
        trial = fly(trial, index);
        g.program = trial.program;
        draw(true, keyboard);
      } else turn(g.step + 1, keyboard);
      return;
    }
    switch (el.dataset.tiny) {
      case "lab":
        location.hash = route(id);
        break;
      case "list":
        list();
        break;
      case "quiet":
        g.quiet = !g.quiet;
        labelSound();
        if (!g.quiet) read();
        void save();
        break;
      case "hear":
        if (g.quiet) {
          g.quiet = false;
          labelSound();
          void save();
        }
        read();
        break;
      case "back":
        turn(g.step - 1, keyboard);
        break;
      case "again":
        if (id === 469) g.program = [];
        turn(0, keyboard);
        break;
      case "hint":
        cue(true);
        say(current().say);
        break;
      case "next":
        if (storyIds[order + 1]) go(storyIds[order + 1], 0);
        else location.hash = "#/matematik";
        break;
    }
  }
  labelSound();
  app.addEventListener("click", tap);
  const hide = () => {
    if (document.hidden) stop();
  };
  document.addEventListener("visibilitychange", hide);
  draw(autoRead);
  return () => {
    disposed = true;
    stop();
    window.clearTimeout(running);
    app.removeEventListener("click", tap);
    document.removeEventListener("visibilitychange", hide);
  };
}
