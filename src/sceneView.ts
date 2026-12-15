import { icon, esc, btn } from "./common";
import { state, save } from "./storage";
import { scenes } from "./journey";
import { limit, replay } from "./session";
import "./scene.css";

import { speak, hush } from "./narrate";

export function openScene(id: number, host: HTMLElement) {
  const a = scenes[id],
    child = id >= 388 && id < 400;
  const trail = (state.trails[id] ??= { version: 1, moves: [] });
  let stack = replay(a, trail.moves);
  trail.moves.length = stack.length - 1;
  const control = (
    key: string,
    text: string,
    ico: Parameters<typeof icon>[0],
    cls = "",
  ) =>
    '<button class="' +
    cls +
    '" data-scene="' +
    key +
    '">' +
    icon(ico) +
    "<span>" +
    text +
    "</span></button>";
  host.className = "scene" + (child ? " early" : "");
  host.innerHTML =
    '<div class="labhead">' +
    icon("FlaskConical") +
    "<h2>" +
    esc(a.title) +
    "</h2>" +
    btn("expand", "Maximize", "Genişlet") +
    "</div>" +
    '<div class="xp-page" tabindex="0" role="region" aria-label="Deney sahnesi"><div class="xp-inner"><div class="xp-lead"></div>' +
    '<div id="visual"></div><div class="xp-choices"></div><div class="xp-feedback" role="status" aria-atomic="true"></div>' +
    '<div class="xp-tools">' +
    control("listen", "Dinle", "Volume2") +
    control("undo", "Geri al", "Undo2") +
    control("reset", "Başa al", "RotateCcw") +
    control("step", "Göster", "StepForward", "primary") +
    "</div>" +
    '<details class="xp-more"><summary>Deney defterim</summary><p>' +
    esc(a.tryIt) +
    "</p><div>" +
    control("keep", "Bu hâli sakla", "Save") +
    control("open", "Sakladığımı aç", "FolderOpen") +
    "</div></details></div></div>";
  const q = (s: string) => host.querySelector<HTMLElement>(s)!;
  const button = (s: string) =>
    q('[data-scene="' + s + '"]') as HTMLButtonElement;
  let f = a.render(stack.at(-1)!);
  const say = (t: string) => {
    q(".xp-feedback").textContent = t;
  };
  const draw = (message = "") => {
    const focused = (document.activeElement as HTMLElement)?.dataset.move;
    f = a.render(stack.at(-1)!);
    q(".xp-lead").textContent = child ? f.note : a.prompt;
    q("#visual").innerHTML = f.art;
    q(".xp-choices").innerHTML = f.controls
      .map(
        (m, i) =>
          '<button data-move="' +
          i +
          '"' +
          (m.active === undefined ? "" : ' aria-pressed="' + m.active + '"') +
          (m.hint ? ' title="' + esc(m.hint) + '"' : "") +
          ">" +
          (m.active ? icon("Check") : "") +
          esc(m.label) +
          "</button>",
      )
      .join("");
    say(message || (child ? "" : f.note));
    if (child) q(".xp-lead").setAttribute("aria-live", "polite");
    button("undo").disabled = button("reset").disabled = stack.length <= 1;
    button("step").disabled = !f.step;
    button("open").disabled = !trail.kept;
    if (focused)
      q('.xp-choices [data-move="' + focused + '"]')?.focus({
        preventScroll: true,
      });
  };
  const click = (e: Event) => {
    const t = (e.target as Element).closest<HTMLElement>(
      "[data-move],[data-scene]",
    );
    if (!t) return;
    const act = t.dataset.scene;
    hush();
    let message = "";
    switch (act) {
      case "listen": {
        const text = f.speak || f.note || a.prompt;
        speak(id, text, () => say("Bu cihazda Türkçe ses açılamadı. " + text));
        return;
      }
      case "keep":
        trail.kept = trail.moves.slice();
        message = "Deneyin bu hâli saklandı.";
        break;
      case "open":
        if (trail.kept) {
          trail.moves = trail.kept.slice();
          stack = replay(a, trail.moves);
        }
        break;
      case "reset":
        stack = [a.initial];
        trail.moves = [];
        break;
      case "undo":
        if (stack.length > 1) {
          stack.pop();
          trail.moves.pop();
        }
        break;
      default: {
        const index = act === "step" ? -1 : Number(t.dataset.move);
        const next = index === -1 ? f.step : f.controls[index]?.next;
        if (!next) return;
        if (trail.moves.length >= limit) {
          say(
            "Deney geçmişi doldu. Bu hâli saklayıp Başa al ile yeni bir deneme yapabilirsin.",
          );
          return;
        }
        trail.moves.push(index);
        stack.push(next);
        break;
      }
    }
    draw(message);
    if (act && ["step", "undo", "open", "reset"].includes(act))
      body.dispatchEvent(new Event("locate-model"));
    void save();
  };
  const tools = q(".xp-tools"),
    body = q(".xp-page");
  const screen = matchMedia(
    "(max-width:900px) and (max-height:760px) and (min-height:360px)",
  );
  const dock = () => {
    if (screen.matches) host.append(tools);
    else q(".xp-more").before(tools);
  };
  screen.addEventListener("change", dock);
  dock();
  host.addEventListener("click", click);
  draw();
  return () => {
    screen.removeEventListener("change", dock);
    host.removeEventListener("click", click);
    hush();
  };
}
