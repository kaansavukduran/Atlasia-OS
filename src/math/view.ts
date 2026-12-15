import { btn, icon, q, esc, type Icon } from "../common";
import { save, state } from "../storage";
import { lessons, route } from "../lessons";
import { pages } from "../pages";
import { normalize } from "../lexicon";
import { guidedRoute, hasGuide } from "../child/guide";
import { mathClip, narration, type VoicePart } from "./audio";
import { speak, hush } from "../narrate";
import {
  byTime,
  byLearning,
  byId,
  groupOf,
  groups,
  levels,
  eras,
  prepare,
  mathRoute,
} from "./catalog";
import type { Topic } from "./model";
import { termIndex, termLink, explainTerms } from "./vocabulary";
import "./view.css";

type Dialog = (title: string, body: string) => void;
const stages = ["Öykü", "Örnek", "Birlikte", "Dene"];
const actions = ["Örneği gör", "Birlikte dene", "Kendin dene", "Sonraki konu"];
const shortcuts = [
  ["cebir-logaritma", "Logaritma"],
  ["cebir-karmasik", "Karmaşık sayılar"],
  ["riemann", "Riemann"],
  ["p-np", "P = NP?"],
  ["cs-makine-dili", "Makine dili"],
  ["first-proof", "2026"],
];
const keywords: Record<string, string> = {
  "p-np": "p=np p = np p vs np karmaşıklık",
  "cs-ikilik": "ikili taban binary",
  "ilk-es": "taş devri esleme taşlar",
  "first-proof": "ai 2026",
  "cebir-karmasik": "kompleks karmaşık sayılar",
  "cebir-logaritma": "log logaritma",
};
const tool = (m: string, i: Icon, label: string, cls = "") =>
  `<button data-m="${m}" class="${cls}" aria-label="${label}" title="${label}">${icon(i)}<span>${label}</span></button>`;
const resolution: Record<string, string> = {
  fermat: "1994’te düzeltildi, 1995’te yayımlandı",
  "dort-renk": "1976’da duyuruldu",
  konigsberg: "1735’te yazıldı",
  "hilbert-on": "1970’te tamamlandı",
  durma: "1936’da genel bir yöntemin olamayacağı gösterildi",
  poincare: "2002 ve 2003’te kanıtlandı",
  "sureklilik-hipotezi": "1938 ve 1963’te iki yön de gösterildi",
};
const dateLine = (t: Topic) =>
  `<span class="mx-date">${esc(t.when)}</span>${t.status ? `<strong class="mx-status">${t.status}</strong>` : ""}`;
const timeline = (t: Topic) =>
  t.events
    ?.map(
      ([date, event]) =>
        `<p class="mx-event"><b>${esc(date)}</b> ${esc(event)}</p>`,
    )
    .join("") ?? "";
function linked(t: Topic) {
  const i = t.link;
  return i === undefined
    ? ""
    : `<a href="${route(i)}" class="mx-link">${icon("FlaskConical")}Atölye · ${esc(lessons[i].title)}</a>` +
        (hasGuide(i)
          ? `<a class="mx-link" href="${guidedRoute(i)}">${icon("Footprints")}Resimlerle dene</a>`
          : "");
}
const listLink = (t: Topic, href = mathRoute(t.id)) =>
  `<a class="row mx-entry" href="${href}" ${t.id === state.math.id ? 'aria-current="step"' : ""}><span>${esc(t.title)}<small>${dateLine(t)} · ${levels[t.level]}${resolution[t.id] ? "<br>" + resolution[t.id] : ""}</small></span>${state.math.kept[t.id] !== undefined ? '<span aria-label="Sakladığın deney">' + icon("Bookmark") + "</span>" : icon("ChevronRight")}</a>`;

export function relatedMath(i: number) {
  const list = byTime.filter((t) => t.link === i);
  return list.length
    ? `<details><summary>Matematik deneyleri · ${list.length}</summary>${list.map((t) => listLink(t)).join("")}</details>`
    : "";
}
export function findMath(query: string) {
  const hits = byTime.filter((t) =>
    normalize(
      [
        t.title,
        t.when,
        keywords[t.id],
        t.events?.flat().join(" "),
        termIndex(t),
      ].join(" "),
    ).includes(query),
  );
  return hits.length
    ? "<h3>Matematik</h3>" + hits.map((t) => listLink(t)).join("")
    : "";
}
const seq = () => (state.math.learn ? byLearning : byTime);
const orderName = () =>
  state.math.learn ? "Temelden ileriye" : "Tarih sırası";
function directory(show: Dialog, problemsOnly = false) {
  const select = (name: string, items: string[]) =>
    `<select id="mx-${name}" aria-label="${items[0]}">${items.map((s, i) => `<option value="${i}">${s}</option>`).join("")}</select>`;
  const status = [
    "Tüm durumlar",
    "Açık",
    "Çözüldü",
    "Bağımsız",
    "Kısmi sonuç",
  ].filter((s, i) => !i || byTime.some((t) => t.status === s));
  show(
    problemsOnly ? "Büyük problemler" : "Matematik konuları",
    `
 <input id="mx-search" type="search" autocomplete="off" aria-label="Konu ara" placeholder="Konu, yıl veya kişi ara">
 <div class="mx-filter">${select("group", ["Tüm alanlar", ...groups.map((g) => g.name)])}${select("level", levels)}${select(
   "era",
   eras.map((a) => a[1]),
 )}${select("status", status)}</div>
 <div class="mx-quick">${shortcuts
   .filter((_, i) => !problemsOnly || [2, 3].includes(i))
   .map(([id, name]) => `<a href="${mathRoute(id)}">${name}</a>`)
   .join("")}</div>
 <div class="mx-count" role="status"></div><div id="mx-results"></div>`,
  );
  const search = q("#mx-search") as HTMLInputElement;
  const inputs = Array.from(
    document.querySelectorAll<HTMLSelectElement>(".mx-filter select"),
  );
  if (problemsOnly) inputs[0].value = String(groups.length);
  function filter() {
    const [g, l, e, s] = inputs.map((el) => +el.value);
    const words = normalize(search.value.trim()).split(/\s+/);
    const score = (t: Topic) => {
      const short = normalize(
        [t.title, t.when, t.year, keywords[t.id]].join(" "),
      );
      if (words.every((w) => short.includes(w))) return 0;
      const full = normalize(
        [
          short,
          t.history,
          t.idea,
          t.uses,
          t.events?.flat().join(" "),
          termIndex(t),
        ].join(" "),
      );
      return words.every((w) => full.includes(w)) ? 1 : 2;
    };
    const hits = seq()
      .filter(
        (t) =>
          (!g || groups[g - 1].topics.includes(t)) &&
          (!l || l === t.level) &&
          (!e ||
            (t.year >= eras[e][0] &&
              t.year < (eras[e + 1]?.[0] ?? Infinity))) &&
          (!s || status[s] === t.status),
      )
      .map((t) => ({ t, rank: score(t) }))
      .filter((r) => r.rank < 2)
      .sort((a, b) => a.rank - b.rank);
    q(".mx-count").textContent = hits.length + " konu · " + orderName();
    q("#mx-results").innerHTML =
      hits.map(({ t }) => listLink(t)).join("") ||
      "<p>Bu seçimde konu yok. Farklı bir sözcük dene veya filtreyi kaldır.</p>";
  }
  search.oninput = filter;
  inputs.forEach((input) => (input.onchange = filter));
  filter();
  if (!problemsOnly && innerWidth > 780) search.focus({ preventScroll: true });
}

export function mountMath(show: Dialog) {
  const p = state.math,
    app = q("#app");
  const parts = location.hash
    .split("/")
    .map((x) => (/^[a-z0-9-]+$/.test(x) ? x : ""));
  const t = byId.get(parts[2] || p.id) ?? byTime[0];
  const openSaved = parts[3] === "saklanan" && p.kept[t.id] !== undefined;
  if (openSaved) p.stage = 3;
  else if (t.id !== p.id) p.stage = 0;
  p.id = t.id;
  p.active = true;
  const back = byId.get(parts[3]);
  const backStage = Number(parts[4]) || 0;
  const topicRoute = mathRoute(t.id);
  if (!parts[2] || !byId.has(parts[2]))
    history.replaceState(null, "", topicRoute);
  const lab = t.lab;
  let n = p.values[t.id] ?? lab.start;
  let frame = p.walks[t.id] ?? 0;
  let dispose = () => {};
  const compact = matchMedia("(max-width: 800px)");
  document.title = t.title + " · Matematik · Atlasia OS";
  const basics = prepare(t);
  const prepLink = (item: Topic) =>
    mathRoute(item.id) +
    "/" +
    t.id +
    "/" +
    p.stage +
    (back ? "/" + parts.slice(3, 15).join("/") : "");
  function prerequisites() {
    show(
      "Önce bunlara bak",
      (basics.length
        ? `<p>Bir konu seç. Üstteki “Derse dön” düğmesiyle buraya geri gelebilirsin.</p>`
        : "<p>Başlamak için okumayı ya da saymayı bilmene gerek yok. İlk adımlarda taşı elin gösterdiği yere koy. Sesli yönergeyi duymak için hoparlöre dokun.</p>") +
        basics.map((item) => listLink(item, prepLink(item))).join("") +
        linked(t) +
        btn("guide", "Footprints", "İlk adımlar · Resimli ve sesli", true),
    );
  }
  function sources() {
    show(
      "Tarihler ve kaynaklar",
      `<h3>${esc(t.title)}</h3><p>${dateLine(t)}</p><p>${esc(t.history)}</p>${timeline(t)}
  <p>Tarihler günümüze kalan bir örneği, bir çalışmayı ya da bir dönemi gösterir. Bir fikrin ilk kez ne zaman düşünüldüğünü her zaman bilemiyoruz.</p>
  <h3>Kaynakları incele</h3><p>Bağlantılar internetle açılır.</p>${t.sources.map(([title, url]) => `<a class="row" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}${icon("ExternalLink")}</a>`).join("")}${linked(t)}`,
    );
  }
  function order() {
    show(
      "İlerleme sırası",
      `<div class="mx-order"><button data-m="time" aria-pressed="${!p.learn}">${icon("History")}Tarih sırası</button>
  <p>Taş Devri’nden 2026’ya uzanan öyküyü izle. Tarih, dersteki bulgunun veya çalışmanın dönemidir. Bir konu zor gelirse “Ön bilgi” ile ilgili dersleri aç.</p>
  <button data-m="learn" aria-pressed="${p.learn}">${icon("Layers")}Temelden ileriye</button><p>Önce ihtiyaç duyacağın kavramları öğren. Tarihler arasında ileri ve geri gidebilirsin.</p>
  <p>Sırayı değiştirince bu derste kalırsın. Sakladığın deneyler korunur.</p>
  <a class="row" href="${mathRoute("ilk-es")}">İlk derse dön ${icon("ArrowRight")}</a></div>`,
    );
  }
  // Contextual playback lets a beginner hear the drawing or word itself.
  const ear = (key: string, title: string) =>
    tool(key, "Volume2", esc(title), "mx-ear");
  function labHtml(short: boolean) {
    return `<div class="mx-experiment${short ? " mx-mini" : ""}"><div class="mx-prompt"></div>
   <svg class="mx-drawing" viewBox="0 0 480 200" role="img"></svg>
   <div class="mx-knob"><label for="mx-range">${esc(lab.knob)}<b id="mx-value"></b></label>${tool("reset", "RotateCcw", "İlk değer")}</div>
   <div class="mx-adjust">${tool("minus", "Minus", "Azalt")}<input type="range" min="${lab.min}" max="${lab.max}" value="${n}" id="mx-range">${tool("plus", "Plus", "Artır")}</div>
   <div class="mx-live" aria-live="polite" aria-atomic="true">${ear("value", "Sonucu dinle")}<strong></strong><p></p></div>
   <div class="mx-keep">${tool("keep", "Bookmark", "Sakla")}${tool("compare", "Layers", "Karşılaştır")}<span role="status"></span></div>
   </div>`;
  }
  function adjust(to: number) {
    if (
      playing?.dataset.m === "value" ||
      (p.stage === 3 && playing?.dataset.m === "speak")
    )
      silence();
    n = Math.min(lab.max, Math.max(lab.min, to));
    const value = lab.run(n);
    const range = q("#mx-range") as HTMLInputElement;
    range.value = String(n);
    q("#mx-value").textContent = String(n);
    const atEnd = n !== lab.start && (n === lab.min || n === lab.max);
    q(".mx-prompt").textContent = atEnd
      ? n === lab.max
        ? "En büyük değere geldin. Eksiye (−) dokunup geri gel."
        : "En küçük değere geldin. Artıya (+) dokunup ilerle."
      : lab.try;
    q('.mx-adjust [data-m="minus"]').toggleAttribute("disabled", n === lab.min);
    q('.mx-adjust [data-m="plus"]').toggleAttribute("disabled", n === lab.max);
    updateKept();
    const figure = q("#app .mx-drawing");
    figure.innerHTML = value.art;
    figure.setAttribute("aria-label", lab.knob + " " + n + ". " + value.result);
    q(".mx-live strong").textContent = value.result;
    q(".mx-live p").textContent = value.why;
    if (n !== (p.values[t.id] ?? lab.start)) {
      p.values[t.id] = n;
      void save();
    }
  }
  function updateKept() {
    const old = p.kept[t.id];
    const keep = q('[data-m="keep"]') as HTMLButtonElement;
    const compare = q('[data-m="compare"]') as HTMLButtonElement;
    keep.disabled = old === n;
    compare.disabled = old === undefined || old === n;
    const name =
      old === undefined ? "Sakla" : old === n ? "Saklandı" : "Değiştir";
    keep.querySelector("span")!.textContent = name;
    keep.title =
      old !== undefined && old !== n
        ? "Sakladığın değeri şimdikiyle değiştir"
        : name;
    keep.setAttribute("aria-label", keep.title);
    q(".mx-keep span[role]").textContent =
      old === undefined
        ? ""
        : old === n
          ? "Şimdi değeri değiştir."
          : "Önceki değer · " + old;
  }
  function saved() {
    const items = seq().filter((item) => p.kept[item.id] !== undefined);
    show(
      "Sakladıklarım",
      items
        .map((item) => {
          const num = p.kept[item.id];
          return `<button class="row mx-entry" data-m="kept-${item.id}"><span>${esc(item.title)}<small>${esc(item.lab.knob)} · ${num} · ${esc(item.lab.run(num).result)}</small></span>${icon("ChevronRight")}</button>`;
        })
        .join("") ||
        "<p>Henüz bir deney saklamadın. Dene bölümünde Sakla’ya dokun. Değeri değiştir ve iki çizimi görmek için Karşılaştır’a dokun.</p>",
    );
  }
  function figure(value: number) {
    const { art, result } = lab.run(value);
    return `<svg class="mx-drawing" viewBox="0 0 480 200" role="img" aria-label="${esc(lab.knob)} ${value}. ${esc(result)}">${art}</svg>`;
  }
  function compare() {
    const old = p.kept[t.id];
    if (old === undefined) return;
    const pair = [old, n].map((value, i) => {
      const { result, why } = lab.run(value);
      return `<section><h3>${i ? "Şimdi" : "Sakladığın"} · ${value}</h3>${figure(value)}${ear("hear-" + i, i ? "Şimdiki sonucu dinle" : "Sakladığın sonucu dinle")}<strong>${esc(result)}</strong><p>${esc(why)}</p></section>`;
    });
    show(
      "Karşılaştır",
      `<div class="mx-compare">${pair.join("")}</div>
      ${tool("restore", "Undo2", "Sakladığım değere dön", "row")}`,
    );
  }
  function terms() {
    return `<dl class="mx-terms">${t.terms.map(([word, meaning, en], i) => `<dt>${ear("term-" + i, "Açıklamayı dinle · " + word)}${termLink(i, word)} <small lang="en">${esc(en)}</small></dt><dd>${esc(meaning)}</dd>`).join("")}</dl>`;
  }
  function concept(i: number) {
    const [word, meaning, en] = t.terms[i];
    const value = p.stage === 2 ? t.explore[frame][0] : n;
    const { result, why } = lab.run(value);
    show(
      esc(word),
      `<div class="mx-concept">
      ${ear("term-" + i, "Açıklamayı dinle · " + word)}
      <b lang="en">${esc(en)}</b><p>${esc(meaning)}</p>
      <h3>Bu dersteki örnek</h3>${figure(value)}
      <strong>${esc(result)}</strong><p>${esc(why)}</p>
      <details><summary>Nasıl çalışır?</summary><p>${esc(t.idea)}</p>${t.worked.map((text) => `<p>${esc(text)}</p>`).join("")}</details>
      <h3>İlgili kavramlar</h3>${t.terms.map(([name], j) => (i === j ? "" : termLink(j, name))).join(" ")}
      ${basics.length ? "<h3>İlgili dersler</h3>" + basics.map((item) => listLink(item, prepLink(item))).join("") : ""}
      ${linked(t)}
      ${tool("words", "BookOpen", "Tüm terimler", "row")}
      </div>`,
    );
  }
  function walk() {
    const [value, caption] = t.explore[frame];
    const controls = t.explore
      .map(
        ([v], i) =>
          `<button data-m="frame-${i}" aria-pressed="${i === frame}" aria-label="${i + 1}. adım · ${esc(lab.knob)} ${v}">${i + 1}</button>`,
      )
      .join("");
    return `<div class="mx-experiment mx-walk">
       <div class="mx-frames" role="group" aria-label="Deney adımları">${controls}<b>${esc(lab.knob)} · ${value}</b></div>
       ${figure(value)}
       <div class="mx-live" aria-live="polite"><strong>${esc(lab.run(value).result)}</strong><p>${esc(caption)}</p></div>
       ${tool("try-frame", "FlaskConical", "Bu değerle dene", "mx-help")}
       </div>`;
  }
  function rendering(next?: Topic) {
    const explain = explainTerms(t);
    if (p.stage === 0) {
      const missing = basics.filter((item) => item.year > t.year);
      const intro = missing.length
        ? `<button class="mx-help" data-m="suggest">${icon("Layers")}Önce öğren · ${esc(missing[0].title)}</button>`
        : "";
      return `<h2>${explain(t.ask)}</h2>${intro}<p>${explain(t.idea)}</p><h3>${t.status ? "Sorunun hikâyesi" : "Nasıl ortaya çıktı?"}</h3><p>${esc(t.history)}</p>${timeline(t)}`;
    }
    if (p.stage === 1)
      return `<ol>${t.worked.map((w) => `<li>${explain(w)}</li>`).join("")}</ol>`;
    if (p.stage === 2)
      return compact.matches
        ? ""
        : `<h2>Birlikte deneyelim</h2><p>Resme bak. Sonraki adıma dokununca ne değişiyor? Aynı çizimi kendin değiştirmek için “Bu değerle dene”yi seç.</p>${terms()}`;
    return `<h2>Ne işe yarar?</h2><p>${explain(t.uses)}</p>${linked(t)}
       <p>İki durumu yan yana görmek için Sakla’ya dokun. Değeri değiştir ve Karşılaştır’a dokun.</p>
       ${next ? `<a class="mx-link" href="${mathRoute(next.id)}">${icon("ArrowRight")}Sırada · ${esc(next.title)}</a>` : ""}`;
  }
  const primaryRegion = () =>
    p.stage === 2 && !compact.matches ? ".mx-board" : ".mx-reading";
  function render(move = false) {
    dispose();
    silence();
    const routeList = seq(),
      i = routeList.indexOf(t);
    const narrow = compact.matches;
    const short = narrow && p.stage < 2 && !!mathClip(t, 0);
    const visual = !narrow || p.stage >= 2 || short;
    const body = rendering(routeList[i + 1]);
    const board = !visual ? "" : p.stage === 2 ? walk() : labHtml(short);
    const next =
      p.stage === 3
        ? i === routeList.length - 1
          ? "Konular"
          : actions[3]
        : p.stage === 2 && frame < 2
          ? "Sonraki adım"
          : actions[p.stage];
    app.innerHTML = `<header class="mx-top">
   <button class="mx-logo" data-a="guide" aria-label="Atlasia OS · Resimli ilk adımlar"><img src="${import.meta.env.BASE_URL}mark.svg" alt=""><span>Atlasia <b>OS</b></span></button>
   ${tool("index", "Search", "Konular")}${tool("problems", "Lightbulb", "Büyük problemler")}
   <div class="mx-more">${btn("lessons", "BookOpen", "Atölye", true)}${btn("guide", "Footprints", "İlk adımlar", true)}${btn("settings", "Settings", "Ayarlar", true)}</div></header>
   <aside id="warn" role="alert">Bu cihazda kayıt yapılamıyor.</aside>
   <div class="mx" role="main" data-id="${t.id}">
   <div class="mx-bar">${back ? tool("back", "ArrowLeft", "Derse dön") : tool("order", p.learn ? "Layers" : "History", orderName())}
   <span class="mx-where">${i + 1} / ${routeList.length}</span>
   <div class="mx-extras">${tool("words", "BookOpen", "Sözlük")}${tool("saved", "Bookmark", "Sakladıklarım")}</div></div>
   <div class="mx-columns">
   <div class="mx-sheet">
   <div class="mx-heading">
   <div class="mx-byline">${dateLine(t)}<span class="mx-level">${groupOf(t).name} · ${levels[t.level]}</span></div>
   <h1 tabindex="-1">${esc(t.title)}</h1></div>
   <div class="mx-stages" role="group" aria-label="Dersin adımları">${stages.map((name, k) => `<button data-m="stage-${k}" aria-pressed="${k === p.stage}">${name}</button>`).join("")}</div>
   <div class="mx-reading" tabindex="0" role="region" aria-label="${stages[p.stage]}">${narrow ? board : ""}${body ? `<div class="mx-text">${body}</div>` : ""}</div>
   </div>
   ${narrow ? "" : `<div class="mx-sheet mx-right"><div class="mx-board" role="region" aria-label="Etkileşimli deney" tabindex="0">${board}</div></div>`}
   </div>
   <div class="mx-nav">
   <button data-m="prev" aria-label="Geri" ${i === 0 && p.stage === 0 ? "disabled" : ""}>${icon("ArrowLeft")}<span>Geri</span></button>
   ${tool("prep", "Layers", "Ön bilgi")}${tool("sources", "LibraryBig", "Kaynaklar")}${tool("speak", "Volume2", "Dinle")}
   <button class="primary" data-m="next"><b>${next}</b> ${icon("ArrowRight")}</button>
   </div></div>`;
    if (visual && p.stage !== 2) {
      adjust(n);
      const range = q("#mx-range") as HTMLInputElement;
      range.oninput = () => adjust(range.valueAsNumber);
    }
    const cleanup = pages(q(".mx-reading"), "Adım");
    const cleanup2 = narrow ? undefined : pages(q(".mx-board"), "Deney");
    // The primary action continues a long passage before leaving the stage.
    const rail = q(primaryRegion() + " + .pages"),
      cta = q('.mx-nav [data-m="next"] b');
    const hint = () => {
      const more =
        !rail.hidden && rail.querySelector('[data-page="1"]:not(:disabled)');
      const label = more ? "Devam et" : next;
      if (cta.textContent !== label) cta.textContent = label;
    };
    const watch = new MutationObserver(hint);
    watch.observe(rail, {
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled", "hidden"],
    });
    dispose = () => {
      watch.disconnect();
      cleanup();
      cleanup2?.();
    };
    if (move) q(primaryRegion()).focus({ preventScroll: true });
    else q(".mx h1").focus({ preventScroll: true });
    void save();
  }
  function step(stage: number, position = frame) {
    p.stage = stage;
    if (stage === 2) p.walks[t.id] = frame = position;
    render(true);
  }
  function handle(e: MouseEvent) {
    const m = (e.target as Element).closest<HTMLElement>("[data-m]")?.dataset.m;
    if (!m) {
      if ((e.target as Element).closest("[data-a]")) silence();
      return;
    }
    const l = seq(),
      i = l.indexOf(t);
    if (
      m === "speak" ||
      m === "value" ||
      m.startsWith("term-") ||
      m.startsWith("hear-")
    ) {
      const button = (e.target as Element).closest<HTMLButtonElement>(
        "[data-m]",
      )!;
      if (playing === button) return silence();
      if (m === "speak" && p.stage === 3 && n !== lab.start)
        void playVoice(button, "value", n);
      else if (m === "speak") void playVoice(button, p.stage, frame);
      else if (m.startsWith("term-"))
        void playVoice(button, "term", +m.slice(5));
      else void playVoice(button, "value", m === "hear-0" ? p.kept[t.id] : n);
      return;
    }
    if (m.startsWith("stage-")) return step(+m.slice(6));
    if (m.startsWith("concept-")) {
      silence();
      concept(+m.slice(8));
      return;
    }
    if (m.startsWith("frame-")) return step(2, +m.slice(6));
    if (m.startsWith("kept-")) {
      const id = m.slice(5);
      if (p.kept[id] === undefined) return;
      document.querySelector("dialog")!.close();
      if (id === t.id) {
        step(3);
        if (p.kept[id] !== n) compare();
      } else location.hash = mathRoute(id) + "/saklanan";
      return;
    }
    if (
      [
        "prep",
        "sources",
        "index",
        "problems",
        "order",
        "words",
        "saved",
        "compare",
      ].includes(m)
    )
      silence();
    switch (m) {
      case "time":
      case "learn":
        p.learn = m === "learn";
        document.querySelector("dialog")!.close();
        render();
        break;
      case "order":
        order();
        break;
      case "index":
        directory(show);
        break;
      case "problems":
        directory(show, true);
        break;
      case "sources":
        sources();
        break;
      case "suggest": {
        const target = basics.find((item) => item.year > t.year);
        if (target) location.hash = prepLink(target);
        break;
      }
      case "prep":
        prerequisites();
        break;
      case "minus":
        adjust(n - 1);
        break;
      case "plus":
        adjust(n + 1);
        break;
      case "reset":
        adjust(lab.start);
        break;
      case "try-frame":
        p.values[t.id] = n = t.explore[frame][0];
        step(3);
        break;
      case "keep":
        p.kept[t.id] = n;
        updateKept();
        void save();
        break;
      case "compare":
        compare();
        break;
      case "restore":
        document.querySelector("dialog")!.close();
        silence();
        adjust(p.kept[t.id]);
        break;
      case "saved":
        saved();
        break;
      case "words":
        show(
          "Bu ne demek?",
          terms() + tool("prep", "Layers", "Ön bilgi", "row"),
        );
        break;
      case "back":
        if (back) {
          p.id = back.id;
          p.stage = [0, 1, 2, 3].includes(backStage) ? backStage : 0;
          location.hash =
            mathRoute(back.id) +
            (byId.has(parts[5]) ? "/" + parts.slice(5).join("/") : "");
        }
        break;
      case "prev":
        if (p.stage === 2 && frame > 0) step(2, frame - 1);
        else if (p.stage > 0) step(p.stage - 1);
        else if (i > 0) location.hash = mathRoute(l[i - 1].id);
        break;
      case "next": {
        const more = document.querySelector<HTMLButtonElement>(
          primaryRegion() +
            ' + .pages:not([hidden]) [data-page="1"]:not(:disabled)',
        );
        if (more) {
          more.click();
          break;
        }
        if (p.stage === 2 && frame < 2) step(2, frame + 1);
        else if (p.stage === 1) step(2, 0);
        else if (p.stage < 3) step(p.stage + 1);
        else if (l[i + 1]) location.hash = mathRoute(l[i + 1].id);
        else directory(show);
        break;
      }
    }
  }
  let playing: HTMLButtonElement | undefined,
    serial = 0;
  function updateIcon(button: HTMLButtonElement, on: boolean) {
    playing = on ? button : undefined;
    const label = on ? "Durdur" : button.dataset.label!;
    button.innerHTML =
      icon(on ? "VolumeX" : "Volume2") + "<span>" + esc(label) + "</span>";
    button.title = label;
    button.setAttribute("aria-label", label);
  }
  function silence() {
    serial++;
    hush();
    if (playing) updateIcon(playing, false);
  }
  async function playVoice(
    button: HTMLButtonElement,
    part: VoicePart,
    index: number,
  ) {
    silence();
    const key = serial;
    button.dataset.label = button.title;
    updateIcon(button, true);
    const src = mathClip(t, part, index);
    const clip = src ? await audioData(src) : undefined;
    if (key !== serial) return;
    if (
      document.hidden ||
      !button.isConnected ||
      document.querySelector("dialog[open]") !== button.closest("dialog")
    )
      return silence();
    speak(
      -1,
      narration(t, part, index),
      () => {
        if (key !== serial) return;
        updateIcon(button, false);
        show(
          "Sesli anlatım",
          "<p>Bu cihazda Türkçe anlatım açılamadı. İlk adımlardaki kayıtlı sesleri dinleyebilirsin.</p>" +
            btn("guide", "Footprints", "İlk adımlar", true),
        );
      },
      clip,
      () => {
        if (key === serial) updateIcon(button, false);
      },
    );
  }
  const hide = () => {
    if (document.hidden) silence();
  };
  const modal = document.querySelector("dialog")!;
  const closed = () => {
    if (playing?.closest("dialog")) silence();
  };
  modal.addEventListener("close", closed);
  document.addEventListener("visibilitychange", hide);
  const resize = () => render();
  document.addEventListener("click", handle);
  compact.addEventListener("change", resize);
  render();
  if (openSaved) {
    history.replaceState(null, "", topicRoute);
    if (p.kept[t.id] !== n) compare();
  }
  return () => {
    dispose();
    silence();
    modal.removeEventListener("close", closed);
    document.removeEventListener("click", handle);
    document.removeEventListener("visibilitychange", hide);
    compact.removeEventListener("change", resize);
  };
}

// A cached whole response cannot fulfil WebKit's audio byte range requests.
// Read one small MP3 with fetch so it also plays from the offline cache.
async function audioData(src: string): Promise<string | undefined> {
  try {
    const response = await fetch(src);
    if (!response.ok) return;
    const blob = await response.blob();
    return await new Promise<string | undefined>((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => resolve(undefined);
      reader.readAsDataURL(blob);
    });
  } catch {
    return;
  }
}
