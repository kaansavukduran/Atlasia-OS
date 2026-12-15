import { pageKey } from "./positions";
import { icon } from "./common";
import "./pages.css";

type Mark = { y: number; bottom: number; node: Element };
// Derive page breaks from laid-out text lines, drawings and controls. Keep the
// actual editors and inputs mounted, including the selection and IME state.
export function pages(box: HTMLElement, label: string, remember = "") {
  const rail = document.createElement("div");
  rail.className = "pages";
  rail.hidden = true;
  rail.setAttribute("role", "group");
  rail.setAttribute("aria-label", label + " sayfaları");
  rail.innerHTML =
    '<button aria-label="' +
    label +
    ' Önceki sayfa" data-page="-1">' +
    icon("ChevronLeft") +
    '<span>Önceki</span></button><output aria-live="polite"></output><button aria-label="' +
    label +
    ' Sonraki sayfa" data-page="1"><span>Sonraki</span>' +
    icon("ChevronRight") +
    "</button>";
  box.after(rail);
  box.classList.add("paged");
  const [prev, next] = rail.querySelectorAll("button");
  const out = rail.querySelector("output")!;
  let starts = [0],
    current = 0,
    stop = false,
    raf = 0,
    space = 0,
    first = true;
  let saved = "";
  try {
    if (remember) saved = localStorage.getItem(pageKey(remember)) || "";
  } catch {}
  let marks: Mark[] = [];
  let origin: Mark | undefined;
  function draw() {
    prev.disabled = current === 0;
    next.disabled = current === starts.length - 1;
    const number = label + " " + (current + 1) + " / " + starts.length;
    if (out.textContent !== number) out.textContent = number;
    const clip =
      starts[current + 1] === undefined
        ? 0
        : Math.max(
            0,
            box.clientHeight - (starts[current + 1] - starts[current]),
          );
    box.style.clipPath = clip ? "inset(0 0 " + clip + "px 0)" : "";
  }
  function go(i: number, manual = false) {
    current = Math.max(0, Math.min(starts.length - 1, i));
    const pos = starts[current];
    box.scrollTop = pos;
    origin = marks.find((m) => m.y >= pos - 1);
    if (manual && remember) {
      let node = origin?.node;
      while (node && node.parentElement !== box)
        node = node.parentElement ?? undefined;
      const child = Array.from(box.children).indexOf(node as Element);
      try {
        const line = marks
          .filter((m) => node?.contains(m.node))
          .indexOf(origin!);
        localStorage.setItem(
          pageKey(remember),
          child + "." + Math.max(0, line),
        );
      } catch {}
    }
    draw();
  }
  function measure() {
    raf = 0;
    if (stop || !box.isConnected || !box.clientHeight) return;
    const anchor = origin?.node,
      old = current;
    const max = box.clientHeight + (rail.hidden ? 0 : rail.offsetHeight);
    box.style.removeProperty("--tail");
    space = 0;
    if (box.scrollHeight <= max + 1) {
      rail.hidden = true;
      starts = [0];
      marks = [];
      go(0);
      return;
    }
    rail.hidden = false;
    const h = box.clientHeight;
    if (h < 30) return;
    const base =
      box.getBoundingClientRect().top + box.clientTop - box.scrollTop;
    let total = box.scrollHeight;
    marks = [];
    // Walk visible content only. An SVG or a labelled control stays together
    // whenever it can fit. Larger passages are split between real line boxes.
    function collect(node: Node) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const r of range.getClientRects())
          if (r.height && r.width)
            marks.push({
              y: r.top - base,
              bottom: r.bottom - base,
              node: node.parentElement!,
            });
        return;
      }
      if (!(node instanceof Element)) return;
      if (node.matches("details:not([open])")) {
        const summary = node.querySelector(":scope > summary");
        if (summary) collect(summary);
        return;
      }
      const r = node.getBoundingClientRect();
      if (!r.height || !r.width) return;
      if (
        node.matches(
          "button, label, summary, select, textarea, input, a, svg, img, h1, h2, h3, #editor, #visual, .xp-cells, .xp-stats, .histFields, .histReadout, .xp-tools, .xp-lead, .xp-feedback, .walk, .labhead",
        ) &&
        r.height < h - 6
      ) {
        marks.push({ y: r.top - base, bottom: r.bottom - base, node });
        return;
      }
      node.childNodes.forEach(collect);
    }
    box.childNodes.forEach(collect);
    marks.sort((a, b) => a.y - b.y);
    starts = [0];
    let pos = 0;
    while (pos + h < total - 1 && starts.length < 4000) {
      let end = pos + h;
      const overflow = marks.find(
        (m) => m.y >= pos - 1 && m.bottom > end + 0.1,
      );
      if (overflow) {
        if (overflow.y > end) end = Math.floor(end);
        else if (overflow.y - pos > 5) end = Math.floor(overflow.y) - 1;
        // When columns are side by side, avoid cutting a neighbouring line.
        for (let j = 0; j < 6; j++) {
          const crosses = marks.find(
            (m) =>
              m.y < end - 0.5 && m.bottom > end + 0.5 && m.y > pos + h * 0.4,
          );
          if (!crosses) break;
          end = Math.floor(crosses.y) - 1;
        }
      }
      if (end <= pos + 4) end = pos + h;
      if (!marks.some((m) => m.bottom > end + 1) && total - end < 32) break;
      starts.push(end);
      pos = end;
    }
    space = Math.max(0, pos + h - total);
    if (space) box.style.setProperty("--tail", space + "px");
    const [group, indexInGroup = 0] = saved.split(".").map(Number);
    const target = first && saved ? box.children[group] : anchor;
    const candidates = target
      ? marks.filter((m) => target === m.node || target.contains(m.node))
      : [];
    const mark =
      first && saved
        ? candidates[Math.min(indexInGroup, candidates.length - 1)]
        : candidates[0];
    const guess = first && !saved ? box.scrollTop : undefined;
    const desired = mark?.y ?? guess;
    const index =
      desired === undefined
        ? old
        : starts.findLastIndex((y) => y <= desired + 1);
    go(index);
    first = false;
  }
  const queue = () => {
    if (!stop && !raf) raf = requestAnimationFrame(measure);
  };
  function reveal(el: Element) {
    if (rail.hidden || !el.isConnected) return;
    const top = box.getBoundingClientRect().top + box.clientTop;
    const rect = el.getBoundingClientRect();
    const y = rect.top - top + box.scrollTop;
    let target = starts.findLastIndex((p) => p <= y + 1);
    if (
      rect.height < box.clientHeight &&
      y + rect.height > starts[target] + box.clientHeight + 1
    )
      target++;
    if (current !== target) go(target, true);
  }
  box.addEventListener("locate-model", () =>
    requestAnimationFrame(() => {
      if (stop) return;
      const model =
        box.querySelector("#visual svg") ?? box.querySelector("#visual");
      if (model) reveal(model);
    }),
  );
  const keys = (e: KeyboardEvent) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      rail.hidden ||
      (e.target as Element)?.closest(
        "input,textarea,select,[contenteditable=true],.cm-editor",
      )
    )
      return;
    const delta = ["ArrowRight", "PageDown"].includes(e.key)
      ? 1
      : ["ArrowLeft", "PageUp"].includes(e.key)
        ? -1
        : 0;
    if (!delta) return;
    e.preventDefault();
    e.stopPropagation();
    go(current + delta, true);
    if (box.contains(document.activeElement))
      box.focus({ preventScroll: true });
  };
  rail.onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (!b) return;
    go(current + Number(b.dataset.page), true);
    if (b.disabled) (b === prev ? next : prev).focus({ preventScroll: true });
  };
  rail.onkeydown = keys;
  box.addEventListener("keydown", keys);
  if (!box.hasAttribute("tabindex")) box.tabIndex = 0;
  const resize = new ResizeObserver(queue);
  resize.observe(box);
  const ob = new MutationObserver(queue);
  ob.observe(box, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["open", "hidden", "aria-expanded"],
  });
  let pointer = false;
  box.addEventListener(
    "pointerdown",
    () => {
      pointer = true;
    },
    { capture: true },
  );
  box.addEventListener(
    "keydown",
    () => {
      pointer = false;
    },
    { capture: true },
  );
  box.addEventListener("focusin", (e) => {
    const el = e.target as Element;
    if (
      !pointer ||
      el.matches(":focus-visible:not(input,textarea,[contenteditable])")
    )
      reveal(el);
  });
  // Links from search and project tools use scrollIntoView. Align their target
  // with its measured page rather than discarding the requested destination.
  box.addEventListener("scroll", () => {
    if (stop || rail.hidden || Math.abs(box.scrollTop - starts[current]) < 2)
      return;
    const active = document.activeElement;
    if (!pointer && active && active !== box && box.contains(active))
      reveal(active);
    if (Math.abs(box.scrollTop - starts[current]) > 2) {
      current = Math.max(
        0,
        starts.findLastIndex((y) => y <= box.scrollTop + 2),
      );
      box.style.clipPath = "";
      prev.disabled = box.scrollTop <= 1;
      next.disabled =
        box.scrollTop + box.clientHeight >= box.scrollHeight - space - 2;
      out.textContent = label + " " + (current + 1) + " / " + starts.length;
    }
  });
  // Touch swipes are optional. Tapping the named buttons always works too.
  let touch: number | undefined;
  box.addEventListener(
    "touchstart",
    (e) => {
      touch =
        e.touches.length === 1 &&
        !(e.target as Element).closest(
          "textarea,input,select,button,[contenteditable=true]",
        )
          ? e.touches[0].clientY
          : undefined;
    },
    { passive: true },
  );
  box.addEventListener(
    "touchend",
    (e) => {
      if (touch === undefined || rail.hidden || e.touches.length) return;
      const diff = touch - e.changedTouches[0].clientY;
      touch = undefined;
      if (Math.abs(diff) > 50 && !window.getSelection()?.toString())
        go(current + Math.sign(diff), true);
    },
    { passive: true },
  );
  queue();
  document.fonts.ready.then(queue);
  return () => {
    stop = true;
    cancelAnimationFrame(raf);
    resize.disconnect();
    ob.disconnect();
  };
}

export function bindPages(id: number, computer: boolean) {
  const reader = document.querySelector<HTMLElement>(".article")!;
  const host = document.querySelector<HTMLElement>("#workspace")!;
  const exits = [pages(reader, "Anlatım", computer ? "terminal" : String(id))];
  if (!computer) {
    let panel = host.querySelector<HTMLElement>(".xp-page,.work,.historyLab");
    if (!panel) {
      const canvas = host.querySelector<HTMLElement>(".canvas");
      if (canvas) {
        panel = document.createElement("div");
        panel.className = "rig";
        canvas.before(panel);
        while (panel.nextElementSibling) panel.append(panel.nextElementSibling);
      }
    }
    if (panel) exits.push(pages(panel, "Deney"));
  }
  return () => exits.forEach((f) => f());
}
