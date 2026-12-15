import { editorPages } from "./textPages";
import { studyBlock, collections, findStudies, showStudy } from "./study";
import { eras, chronology } from "./chronology";
import { checkpoint, versions, recover, resetTraining } from "./storage";
import { showProjects } from "./projectView";
import { teaching, references, guidance } from "./teaching";
import { lexicon } from "./lexicon";

import { museum, wireMuseum } from "./museum";
import { guidedId, guidedRoute, hasGuide, openGuide } from "./child/guide";
import { mathRoute } from "./math/catalog";
import { mountMath, relatedMath, findMath } from "./math/view";
import { version } from "../package.json";
import {
  dictionary,
  normalize,
  systemMap,
  selectPart,
  annotation,
  meaning,
} from "./dictionary";
import "./style.css";
import { lessons, stages, order, route } from "./lessons";
import { btn, esc, icon, q, pad } from "./common";
import { openScene } from "./sceneView";
import { precision } from "./precision";
import { sceneNames, scenes, firstVisit, related } from "./journey";
import { mount, action, names as oldNames, cleanup } from "./labs";
import { load, state, save, warning, restore } from "./storage";
import "./reading.css";
import { pages, bindPages } from "./pages";
let disposeReading = () => {},
  disposeDialog = () => {};
const setHeight = () =>
  document.documentElement.style.setProperty(
    "--visible",
    (visualViewport?.height ?? innerHeight) + "px",
  );
window.visualViewport?.addEventListener("resize", setHeight);
setHeight();
const names = { ...sceneNames(), ...oldNames };
let disposeScene = () => {};
let disposeComputer = () => {};
let current = 0,
  labOnly = false;
const modal = document.querySelector("dialog")!;
const sequence = () => (state.technical ? order : chronology);
const link = (i: number) =>
  `<a class="row ${current === i ? "selected" : ""}" href="${route(i)}"><code>${pad(state.technical ? lessons[i].j + 1 : chronology.indexOf(i) + 1)}</code>${lessons[i].title}${icon("ChevronRight")}</a>`;
const sourceLinks = (i: number) =>
  references(i)
    .map(
      ([label, url]) =>
        `<a class="row" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}${icon("ExternalLink")}</a>`,
    )
    .join("");
function reading(i: number) {
  const patch = precision[i];
  const l = lessons[i],
    t = teaching[i],
    fmt = annotation(i);
  const era = eras.find((e) => e[3].includes(i))!;
  const p = (s?: string) => (s ? `<p>${fmt(s)}</p>` : "");
  const next = sequence()[sequence().indexOf(i) + 1];
  return `<h1 tabindex="-1">${esc(l.title)}</h1>
 ${patch ? `<h2>${esc(patch.title)}</h2>${p(patch.prompt)}${p(patch.why)}<div class="try">${esc(patch.tryIt)}</div>${btn("swap", "Shuffle", "Klasik deneyi aç", true)}<h2>Klasik deney</h2>` : ""}
 ${p(t?.problem)}${p(l.intro)}
 ${i === firstVisit.id ? `<details class="context"><summary>Bu izler kaç yıllık?</summary>${p(firstVisit.fact)}</details>` : ""}
 ${i < 360 ? `<details class="context" ${!state.technical && era[3][0] === i ? "open" : ""}><summary>${era[0]} · Dönemin sorusu</summary>${p(era[2])}</details>` : ""}
 ${l.head ? `<h2>${esc(l.head)}</h2>` : ""}${p(l.detail)}${p(l.extra)}
 <div class="reader-actions">${btn("terms", "BookOpen", "Bu ne demek?", true)}${btn("map", "Layers", "Büyük resmi göster", true)}</div>
 ${i === 28 || i === 48 ? `<p><strong>Kodu okumadan önce</strong> Her satır işlemciye küçük bir iş verir. MOV bir sayı yükler. R0 ilk yazmacın adıdır. Virgülün solu hedefi, sağı aktarılacak değeri gösterir. Sayıyı değiştirirsen ilk satırdan yeniden başlarsın.</p>` : ""}
 <section class="practice"><h2>${icon("MousePointerClick")}Birlikte deneyelim</h2>
 ${p(t?.walk)}
 <details ${i < 360 && sequence().find((j) => lessons[j].lab === l.lab) === i ? "open" : ""}><summary>Kontroller nasıl çalışır?</summary><p>${esc(guidance(i))}</p></details>
 <div class="try"><h3>Kendi denemen</h3>${fmt(l.task)}</div></section>
 ${[8, 22, 11].includes(i) ? `<p>Pascaline’de 99 + 1 iki kez elde üretti. ADD seçip 99 ve 1 gir. 01100011 + 1 işleminde iki kez elde oluşur ve 01100100 yani 100 çıkar. 255 + 1 işlemi ise sekiz basamağın hepsini aşar.</p><a class="row" href="${route(360)}">Çarklara dön ${icon("ArrowRight")}</a>` : ""}
 ${[359, 119, 22, 356].includes(i) ? btn("guides-final", "Cpu", "Taşma projesi · 255 + 1", true, "primary") : ""}
 ${studyBlock(i)}
 ${relatedMath(i)}
 ${i === 469 ? btn("inventory", "FolderOpen", "Tahıl ambarını aç", true, "primary") : ""}
 ${related[i]?.length ? `<details><summary>Bağlantılı dersler</summary>${related[i].map(link).join("")}</details>` : ""}
 <details class="depth"><summary>Mühendislik ayrıntıları</summary>${p(t?.depth)}<h3>Kaynakları incele</h3>${sourceLinks(i)}</details>
 ${[24, 32, 34, 44, 45, 48, 70, 338, 339].includes(i) || (i >= 372 && i < 388) ? btn("machines", "MemoryStick", "Tarihsel bilgisayarları karşılaştır", true) : ""}
 ${l.stage < 15 && l.j === lessons.filter((x) => x.stage === l.stage).length - 1 ? btn("guides", "FolderOpen", "Aşama projesi", true) : ""}
 ${t?.bridge ? `<div class="bridge">${p(t.bridge)}${next !== undefined ? `<p class="upcoming">Sırada · ${esc(lessons[next].title)}</p><a href="${route(next)}" aria-label="Derse git · ${esc(lessons[next].title)}">Derse git ${icon("ArrowRight")}</a>` : ""}</div>` : ""}
 <div class="extra">${btn("notes", "StickyNote", state.notes[i] ? "Notlarım" : "Not ekle", true)}${btn("sources", "ExternalLink", "Kaynaklar", true)}</div>`;
}
function settings() {
  document.documentElement.style.setProperty("--size", state.size + "px");
  document.documentElement.style.setProperty("--width", state.width + "px");
}
function goGuide(id: number, step?: number) {
  if (step !== undefined) state.guide.step = step;
  state.guide.id = id;
  history.replaceState(null, "", guidedRoute(id));
  render(false, true);
}
function render(classic = false, speak = false) {
  modal.close();
  disposeReading();
  disposeScene();
  disposeScene = () => {};
  disposeComputer();
  disposeComputer = () => {};
  cleanup();
  const hash = location.hash;
  if (
    hash === "#/matematik" ||
    hash.startsWith("#/matematik/") ||
    (!hash && state.math.active)
  ) {
    settings();
    state.guide.active = false;
    current = state.last;
    labOnly = false;
    disposeScene = mountMath(show);
    return;
  }
  state.math.active = false;
  const child = guidedId(hash);
  if (child !== undefined) {
    settings();
    current = child;
    labOnly = false;
    disposeScene = openGuide(child, show, goGuide, speak);
    return;
  }
  state.guide.active = false;
  const lab = hash.split("/")[2];
  labOnly = hash.startsWith("#/laboratuvar/") && Object.hasOwn(names, lab);
  let i = labOnly
    ? lab === "cpu"
      ? 36
      : lessons.findIndex((l) => l.lab === lab)
    : lessons.findIndex((_, i) => route(i) === hash);
  if (i < 0) i = state.last;
  current = i;
  const isComputer = hash.split("/")[1] === "bilgisayarim";
  if (!labOnly && !isComputer) {
    state.last = i;
    void save();
  }
  const l = lessons[i];
  const era = eras.find((e) => (e[3] as readonly number[]).includes(i))!;
  const count = state.technical
    ? lessons.filter((x) => x.stage === l.stage).length
    : chronology.length;
  const step = state.technical ? l.j + 1 : chronology.indexOf(i) + 1;
  const chapter = state.technical
    ? pad(l.stage + 1) + " · " + stages[l.stage]
    : era[0] + " · " + (i >= 360 ? l.module : era[1]);
  document.title = l.title + " · Atlasia OS";
  settings();
  q("#app").innerHTML =
    `<header><a href="${route(state.last)}" class="brand"><img src="${import.meta.env.BASE_URL}mark.svg" alt="">Atlasia <span>OS</span></a><nav>${btn("lessons", "BookOpen", "Dersler", true, labOnly || isComputer ? "" : "active")}${btn("labs", "FlaskConical", "Laboratuvar", true, labOnly ? "active" : "")}${btn("math", "Sigma", "Matematik", true)}${btn("history", "History", "Tarih", true)}${btn("library", "LibraryBig", "Kütüphane", true)}</nav><div class="tools"><button class="search" data-a="search" title="Ara" aria-keyshortcuts="Control+k">${icon("Search")}<span>Ara</span><kbd>Ctrl K</kbd></button>${btn("computer", "SquareTerminal", "Bilgisayarım", true, isComputer ? "active" : "")}${btn("projects", "FolderOpen", "Projelerim", true)}${btn("settings", "Settings", "Ayarlar", true)}</div></header>
 <aside id="warn" role="alert">Kalıcı kayıt kullanılamıyor. Projelerim menüsünden yedek alabilirsin.</aside>
 <main class="${labOnly ? "solo" : ""}">
 ${labOnly ? "" : `<div class="mobile-switch"><button data-a="read">${icon("BookOpen")}Anlatım</button><button data-a="jump">${icon("FlaskConical")}${isComputer ? "Terminal" : "Deney"}</button></div>`}
 <aside id="lesson">
 <div class="chapter"><button data-a="lessons">${icon("List")}<span>${chapter}</span> ${icon("ChevronDown")}</button>
 ${btn("mark", "Bookmark", "Yer imi", false, state.bookmarks.includes(i) ? "marked" : "")}</div>
 <div class="article" tabindex="0" role="region" aria-label="Ders anlatımı">${hasGuide(i) && !isComputer ? btn("guide-here", "Footprints", "Resimlerle öğren", true, "guide-link") : ""}<div class="progress"><span>Ders ${pad(step)} <em>/ ${count}</em></span><span>${esc(i >= 360 ? (state.technical ? "Teknik sıra" : "Kronolojik sıra") : l.module)}</span></div>
 ${reading(i)}</div>
 <footer>${btn("prev", "ArrowLeft", "Önceki", true)}<button class="primary" data-a="next">${i === sequence().at(-1) ? "Müfredat" : "Sonraki ders"} ${icon("ArrowRight")}</button></footer><div id="resizer" tabindex="0" role="separator" aria-label="Anlatım genişliği" aria-orientation="vertical" aria-valuemin="320" aria-valuemax="640" aria-valuenow="${Math.round(state.width)}"></div>
 </aside><section id="workspace" tabindex="-1" aria-label="Etkileşimli laboratuvar"></section></main>`;
  q('[data-a="prev"]').toggleAttribute("disabled", i === sequence()[0]);
  const resize = (x: number) => {
    state.width = Math.round(
      Math.min(640, innerWidth * 0.49, Math.max(320, x)),
    );
    q("#resizer").setAttribute("aria-valuenow", String(state.width));
    settings();
  };
  q("#resizer").onkeydown = (e) => {
    const x: Record<string, number> = {
      ArrowLeft: state.width - 20,
      ArrowRight: state.width + 20,
      Home: 320,
      End: 640,
    };
    if (Object.hasOwn(x, e.key)) {
      e.preventDefault();
      resize(x[e.key]);
      void save();
    }
  };
  q("#resizer").onpointerdown = (e) => {
    e.preventDefault();
    const target = q("#resizer");
    target.setPointerCapture(e.pointerId);
    target.onpointermove = (p) => {
      resize(p.clientX);
    };
    target.onlostpointercapture = () => {
      target.onpointermove = null;
      void save();
    };
  };
  if (isComputer) {
    document.title = "Bilgisayarım · Atlasia OS";
    q("h1").textContent = "Atlas-32";
    q(".chapter").innerHTML = btn("lessons", "BookOpen", "Derslere dön", true);
    q(".article").innerHTML =
      `<h1>Atlas-32</h1><p>Bu sanal bilgisayarın 16 MiB belleği var. Her süreç kendi 64 KiB alanında çalışır. Komutlar yerel bilgisayarına erişmez.</p><h2>İlk programın</h2><p><code>cat merhaba.at</code> ile kaynağı oku. <code>atlasc merhaba.at</code> ile derle. <code>./merhaba</code> ile çalıştır.</p><h2>İki görev, tek işlemci</h2><p>Aşağıdaki komutları sırayla gir. İki görevin bellekteki yerlerini gör ve sırayla çalıştır.</p><pre>atlasc say.at
dilim 1
başlat say
başlat say
bellek
adım
ps
sürdür</pre><div class="try">Kaynak dosyaların saklanır. Hazır kuyruk ve derlenen programlar bu ekrandan ayrıldığında sıfırlanır.</div>`;
    if (
      /^(?:ders|proje)[0-9]+\.at$/.test(lab) &&
      typeof state.disk[lab] === "string"
    )
      q(".article").innerHTML = q(".article")
        .innerHTML.replaceAll("merhaba.at", lab)
        .replaceAll("./merhaba", "./" + lab.slice(0, -3));
    if (/^proje[0-9]+\.at$/.test(lab) && Object.hasOwn(state.disk, lab))
      q(".article").insertAdjacentHTML(
        "afterbegin",
        `<h2>Projen yüklendi</h2><p>Kaynağı gör, derle, görevi başlat ve henüz bitmeden incele. Son satır işi tamamlar.</p><pre>cat ${lab}\natlasc ${lab}\nbaşlat ${lab.slice(0, -3)}\nps\nbellek\nbloklar\nadım\nsürdür</pre>`,
      );
    q("footer").innerHTML =
      '<a class="row" href="' +
      route(state.last) +
      '">← Derse dön</a>' +
      btn("projects", "FolderOpen", "Projelerim", true);
    const host = q("#workspace");
    void import("./computer").then(({ computer }) => {
      if (host.isConnected) disposeComputer = computer(host);
    });
  } else if (scenes[i] && !classic && (!labOnly || !precision[i])) {
    disposeScene = openScene(i, q("#workspace"));
  } else mount(i);
  if (precision[i] && !labOnly && !isComputer) {
    q(".labhead h2").insertAdjacentHTML(
      "afterend",
      btn("swap", "Shuffle", classic ? "Yeni deney" : "Klasik deney", true),
    );
    q(".article [data-a=swap]").outerHTML = btn(
      "swap",
      "Shuffle",
      classic ? "Yeni deneyi aç" : "Klasik deneyi aç",
      true,
    );
  }
  if (labOnly)
    q(".labhead h2").insertAdjacentHTML(
      "afterend",
      `<a href="${route(i)}" class="open-lesson">Derse git</a>`,
    );
  q("[data-a=mark]")?.setAttribute(
    "aria-pressed",
    String(state.bookmarks.includes(i)),
  );
  disposeReading = bindPages(i, isComputer);
  if (!labOnly) switchTab(false);
  if (innerWidth <= 900) window.scrollTo(0, 0);
  if (hash.startsWith("#/ders/")) q("h1").focus({ preventScroll: true });
  if (hash.startsWith("#/tarih/")) void resource("history", hash.split("/")[2]);
}
function switchTab(read: boolean) {
  q("main").classList.toggle("reading", read);
  q("[data-a=read]")?.setAttribute("aria-pressed", String(read));
  q("[data-a=jump]")?.setAttribute("aria-pressed", String(!read));
}
function show(title: string, html: string) {
  disposeDialog();
  modal.innerHTML = `<div class="dialoghead"><h2 id="dialogtitle">${title}</h2>${btn("close", "X", "Kapat")}</div><div class="dialogbody">${html}</div>`;
  modal.setAttribute("aria-labelledby", "dialogtitle");
  if (!modal.open) modal.showModal();
  q(".dialoghead button").focus({ preventScroll: true });
  modal.scrollTop = 0;
  disposeDialog = pages(q(".dialogbody"), "Sayfa");
}
async function resource(a: string, year = "") {
  const { history, sources } = await import("./resources");
  if (a === "sources")
    show(
      "Kaynaklar",
      `<h3>${esc(lessons[current].title)}</h3>${sourceLinks(current)}<p>Bağlantılar internet gerektirir. Dersler, örnekler ve sözlük bu cihazda çevrimdışı kullanılabilir.</p><h3>Genel başvuru</h3>${sources}`,
    );
  if (a === "history") {
    show(
      "Bilgisayar tarihi",
      btn(
        "machines",
        "MemoryStick",
        "Tarihsel bilgisayarları karşılaştır",
        true,
      ) +
        history
          .map(
            ([when, title, body, index]) =>
              `<article id="y${when}-${index}"><code>${when}</code><h3>${title}</h3><p>${body}</p>${link(+index)}</article>`,
          )
          .join(""),
    );
    if (year)
      Array.from(modal.querySelectorAll("article"))
        .find((node) => node.id.startsWith("y" + year + "-"))
        ?.scrollIntoView();
  }
  if (a === "library" || a === "terms") {
    show(
      a === "terms" ? "Bu ne demek?" : "Kütüphane",
      btn("map", "Layers", "Büyük resmi göster", true) +
        btn("sources", "ExternalLink", "Kaynak belgeler", true) +
        (a === "library"
          ? collections() +
            btn("math", "Sigma", "Matematik · Taş Devri’nden 2026’ya", true)
          : "") +
        '<input id="lookup" placeholder="Terim ara" aria-label="Sözlükte ara"><div id="entries"></div>',
    );
    dictionary(current, a === "terms");
  }
  if (a === "search") {
    // Normalize once per search session. Prefer exact titles over incidental mentions.
    const indexed = sequence().map((id) => {
      const l = lessons[id];
      return {
        id,
        title: normalize(l.title),
        body: normalize(
          [
            l.module,
            l.intro,
            l.detail,
            l.task,
            ...Object.values(teaching[id]),
            eras.find((e) => e[3].includes(id))?.[1],
          ].join(" "),
        ),
      };
    });
    show(
      "Ara",
      '<input id="query" placeholder="Ders, terim veya kişi ara" aria-label="Arama metni"><div id="results"></div>',
    );
    const field = modal.querySelector("input")!;
    field.oninput = () => {
      const query = normalize(field.value.trim());
      if (!query) {
        q("#results").textContent = "Ders başlığı, konu veya kişi adı yaz.";
        return;
      }
      const match = (s: string) => normalize(s).includes(query);
      q("#results").innerHTML =
        findMath(query) +
          indexed
            .filter((x) => x.title.includes(query) || x.body.includes(query))
            .sort(
              (a, b) =>
                Number(b.title.includes(query)) -
                Number(a.title.includes(query)),
            )
            .map((x) => link(x.id))
            .join("") +
          findStudies(query) +
          lexicon
            .map((t, i) =>
              match(t.key + " " + t.definition)
                ? `<button class="row" data-a="term:${i}">${esc(t.name)} · ${esc(t.en)}</button>`
                : "",
            )
            .join("") +
          history
            .filter((x) => match(x.join(" ")))
            .map(([y, t, b]) => `<h3>${y} · ${t}</h3><p>${b}</p>`)
            .join("") || "Sonuç bulunamadı.";
    };
    field.focus();
    field.dispatchEvent(new Event("input"));
  }
}
const registration =
  import.meta.env.PROD && "serviceWorker" in navigator
    ? navigator.serviceWorker
        .register(import.meta.env.BASE_URL + "sw.js", {
          updateViaCache: "none",
        })
        .catch(() => undefined)
    : undefined;
async function reportOfflineStatus(target: HTMLElement) {
  if (!registration) {
    target.textContent = "Bu oturumda çevrimdışı kayıt etkin değil.";
    return;
  }
  try {
    target.textContent = "Çevrimdışı kullanım hazırlanıyor.";
    const reg =
      (await registration) ?? (await navigator.serviceWorker.getRegistration());
    if (!target.isConnected) return;
    target.textContent =
      reg?.waiting && reg.active
        ? "Yeni sürüm hazır. Tüm Atlasia sekmelerini kapatıp yeniden aç."
        : reg?.active
          ? "Dersler çevrimdışı kullanıma hazır. Dış kaynaklar için internet gerekir."
          : reg?.installing || reg?.waiting
            ? "Dersler bu cihaza indiriliyor."
            : "Çevrimdışı kayıt yapılamadı. İnternete bağlanıp sayfayı yenile.";
    (reg?.installing ?? reg?.waiting)?.addEventListener(
      "statechange",
      () => {
        if (target.isConnected) void reportOfflineStatus(target);
      },
      { once: true },
    );
  } catch {
    target.textContent = "Çevrimdışı durum okunamadı.";
  }
}
function openActiveLesson() {
  window.history.replaceState(
    null,
    "",
    state.math.active
      ? mathRoute(state.math.id)
      : state.guide.active
        ? guidedRoute(state.guide.id)
        : route(state.last),
  );
  render();
}

function confirmTrainingReset() {
  show(
    "Eğitimi sıfırla",
    `<p>Okuma konumların, deney adımların ve matematik ilerlemen sıfırlanır. İlk adımlardaki <strong>Taş ve kâse</strong> açılır.</p>
    <label class="keep-work"><input id="keep-work" type="checkbox" checked aria-describedby="reset-scope">Çalışmalarımı koru</label>
    <p id="reset-scope" aria-live="polite"></p>
    <p class="reset-backup">${icon("History")}<span>Önce bu tarayıcıya yedek alınır. Görünüm ayarların ve eski proje sürümlerin korunur.</span></p>
    <div class="reset-actions">${btn("cancel-reset", "ArrowLeft", "Vazgeç", true)}${btn("confirm-reset", "RotateCcw", "Eğitimi sıfırla", true, "primary")}</div>`,
  );
  const keep = modal.querySelector<HTMLInputElement>("#keep-work")!;
  const scope = q("#reset-scope");
  function describe() {
    scope.textContent = keep.checked
      ? "Notların, yer imlerin, kodların, projelerin, sakladığın deneyler ve sanal dosyaların kalır."
      : "Notların, yer imlerin, kodların, projelerin, sakladığın deneyler ve sanal dosyaların da sıfırlanır.";
    scope.classList.toggle("reset-alert", !keep.checked);
  }
  describe();
  keep.onchange = describe;
}

async function applyTrainingReset() {
  const keep = modal.querySelector<HTMLInputElement>("#keep-work")!.checked;
  const confirm = q("[data-a=confirm-reset]") as HTMLButtonElement;
  confirm.disabled = true;
  let key: string;
  try {
    key = await resetTraining(keep);
  } catch {
    show(
      "Eğitim sıfırlanamadı",
      "<p>Yedek kaydedilemedi. İlerlemen değişmedi. Tarayıcının depolama iznini ve boş alanını kontrol et.</p>" +
        btn("export", "Download", "Yedek indir", true) +
        btn("settings", "ArrowLeft", "Ayarlara dön", true),
    );
    return;
  }
  openActiveLesson();
  show(
    "Eğitim sıfırlandı",
    `<p>İlk adıma döndün. ${keep ? "Çalışmaların korundu." : "Çalışmaların da sıfırlandı."}</p>
    <p>Önceki kaydını daha sonra <strong>Projelerim → Proje sürümleri → Sıfırlama öncesi</strong> yolundan açabilirsin.</p>
    <div class="reset-actions">${btn("undo-reset", "Undo2", "Geri al", true)}${btn("close", "ArrowRight", "Başla", true, "primary")}</div>`,
  );
  q("[data-a=undo-reset]").dataset.backup = key;
}

function command(a: string) {
  if (a.startsWith("study:")) return showStudy(a, show);
  if (a.startsWith("term:")) {
    const i = Number(a.slice(5));
    show(esc(lexicon[i].name), meaning(i));
    return;
  }
  if (a === "undo-reset")
    a = "recover:" + q("[data-a=undo-reset]").dataset.backup;
  if (a.startsWith("recover:")) {
    void recover(a.slice(8))
      .then(openActiveLesson)
      .catch(() => show("Depolama", "Kayıt geri yüklenemedi."));
    return;
  }
  switch (a) {
    case "read":
      switchTab(true);
      q(".article").focus({ preventScroll: true });

      break;
    case "jump":
      switchTab(false);
      q("#workspace").focus({ preventScroll: true });

      break;
    case "computer":
      modal.close();
      location.hash = "#/bilgisayarim";
      break;
    case "close":
      modal.close();
      break;
    case "technical":
    case "historical":
      if (state.technical !== (a === "technical")) {
        state.technical = a === "technical";
        void save();
        render();
      }
      command("lessons");
      break;
    case "math":
      modal.close();
      location.hash = mathRoute(state.math.id);
      break;
    case "guide":
      goGuide(state.guide.id);
      break;
    case "guide-here":
      goGuide(current, state.guide.id === current ? state.guide.step : 0);
      break;
    case "first":
      modal.close();
      if (location.hash === route(sequence()[0])) render();
      else location.hash = route(sequence()[0]);
      break;
    case "lessons":
      show(
        "Ders planı",
        btn("guide", "Footprints", "İlk adımlar · Resimlerle öğren", true) +
          btn("math", "Sigma", "Matematik · Taş Devri’nden 2026’ya", true) +
          `<div class="choices"><button data-a="historical" aria-pressed="${!state.technical}">Kronolojik</button><button data-a="technical" aria-pressed="${state.technical}">Teknik sıra</button></div><p class="path-intro">${state.technical ? "Konular teknik ön koşullara göre sıralanır." : "Tarihler eldeki belgeyi, bulguyu veya çalışmayı gösterir. Deneylerde bugünün araçlarını da kullanıyoruz."}</p><button data-a="first">İlk derse git →</button>` +
          (!state.technical
            ? eras
                .map(
                  ([year, title, , ids]) =>
                    `<details ${(ids as readonly number[]).includes(current) ? "open" : ""}><summary>${year} · ${title}</summary>${ids.map(link).join("")}</details>`,
                )
                .join("")
            : stages
                .map((s, j) =>
                  lessons.some((l) => l.stage === j)
                    ? `<details ${lessons[current].stage === j ? "open" : ""}><summary>${pad(j + 1)} · ${s}</summary>${lessons.map((l, k) => (l.stage === j ? (l.j % 4 === 0 ? "<h3>" + l.module + "</h3>" : "") + link(k) : "")).join("")}</details>`
                    : `<div class="row muted">${pad(j + 1)} · ${s}<small>Planlandı</small></div>`,
                )
                .join("")),
      );
      break;
    case "machines":
      show("Tarihsel bilgisayar laboratuvarı", museum());
      wireMuseum();
      break;
    case "labs":
      show(
        "Laboratuvar",
        btn("computer", "SquareTerminal", "Bilgisayarım · Atlas-32", true) +
          btn(
            "machines",
            "MemoryStick",
            "Tarihsel bilgisayarları karşılaştır",
            true,
          ) +
          Object.entries(names)
            .map(
              ([code, t]) =>
                `<a class="row" href="#/laboratuvar/${code}">${icon("CircuitBoard")}${t}${icon("ChevronRight")}</a>`,
            )
            .join(""),
      );
      break;
    case "map":
      show("Büyük resmi göster", systemMap());
      selectPart(0);
      q(".system-map").onclick = (e) => {
        const el = (e.target as Element).closest<HTMLElement>("[data-part]");
        if (el) selectPart(Number(el.dataset.part));
      };
      break;
    case "terms":
    case "search":
    case "sources":
    case "library":
    case "history":
      void resource(a);
      break;
    case "mark": {
      const have = state.bookmarks.includes(current);
      state.bookmarks = have
        ? state.bookmarks.filter((x) => x !== current)
        : [...state.bookmarks, current];
      q("[data-a=mark]").classList.toggle("marked", !have);
      q("[data-a=mark]").setAttribute("aria-pressed", String(!have));
      void save();
      break;
    }
    case "notes":
      show(
        lessons[current].title + " · Notlar",
        '<textarea placeholder="Ders notların bu cihazda saklanır." aria-label="Ders notu">' +
          esc(state.notes[current] ?? "") +
          "</textarea>",
      );
      q("dialog textarea").oninput = (e) => {
        state.notes[current] = (e.target as HTMLTextAreaElement).value;
        q("[data-a=notes] span").textContent = state.notes[current]
          ? "Notlarım"
          : "Not ekle";
        void save();
      };
      editorPages(q("dialog textarea") as HTMLTextAreaElement);
      q("dialog textarea").focus();
      break;
    case "prev":
    case "next":
      if (current === sequence().at(-1) && a === "next") command("lessons");
      else
        location.hash = route(
          sequence()[sequence().indexOf(current) + (a === "prev" ? -1 : 1)],
        );
      break;
    case "reset-training":
      confirmTrainingReset();
      break;
    case "confirm-reset":
      void applyTrainingReset();
      break;
    case "cancel-reset":
    case "settings":
      show(
        "Ayarlar",
        `<div class="row">Anlatım boyutu ${btn("smaller", "Minus", "Küçült")}${state.size} px${btn("larger", "Plus", "Büyüt")}</div>${state.guide.active ? btn("lessons", "BookOpen", "Tüm dersler", true) : btn("guide", "Footprints", "İlk adımlar", true) + (state.math.active ? btn("lessons", "BookOpen", "Tüm dersler", true) : btn("resize", "PanelLeft", "Panel genişliğini sıfırla", true))}${btn("reset-training", "RotateCcw", "Eğitimi sıfırla", true)}<p>${state.math.active ? "Konular ile ara. Birlikte bölümünde değişimi adım adım izle. Dene bölümünde bir değeri sakla, başka bir değerle karşılaştır. Kaldığın adım bu cihazda hatırlanır." : state.guide.active ? "Resimlere dokun. Sesi yeniden duymak için resmin yanındaki hoparlöre bas. Göster, nereye dokunacağını işaret eder." : "Aramak için Ctrl K, açık pencereyi kapatmak için Esc kullanabilirsin. Panel ayırıcısında sağ ve sol oklarla genişliği değiştir."}</p><p>Atlasia OS · ${version} · Ayarlar bu cihazda saklanır.</p><p id="offline-state" role="status"></p>${btn("projects", "FolderOpen", "Projelerim", true)}`,
      );
      void reportOfflineStatus(q("#offline-state"));
      break;
    case "resize":
      state.width = 448;
      settings();
      q("#resizer")?.setAttribute("aria-valuenow", "448");
      void save();
      modal.close();
      break;
    case "smaller":
    case "larger":
      state.size = Math.max(
        14,
        Math.min(32, state.size + (a === "larger" ? 1 : -1)),
      );
      settings();
      void save();
      command("settings");
      break;
    case "swap":
      render(!!q("#workspace.scene"));
      break;
    case "inventory":
      showProjects(show, 14);
      q("[data-inventory-open]")?.click();
      break;
    case "guides":
      showProjects(show, lessons[current].stage);
      break;
    case "guides-final":
      showProjects(show, 14);
      break;
    case "compare":
      showProjects(
        show,
        14,
        document.querySelector<HTMLTextAreaElement>("#source")?.value,
      );
      break;
    case "checkpoint":
      checkpoint()
        .then(() => command("versions"))
        .catch(() =>
          show(
            "Depolama",
            "Sürüm kaydedilemedi. Projelerim bölümünden JSON yedeği alabilirsin.",
          ),
        );
      break;
    case "versions":
      versions()
        .then((keys) =>
          show(
            "Proje sürümleri",
            "<p>Bu tarayıcıda saklanan sürümler. Geri yüklersen mevcut çalışma da ayrı bir sürüm olarak korunur.</p>" +
              btn("checkpoint", "Save", "Sürümü kaydet", true) +
              keys
                .map((key) =>
                  btn(
                    "recover:" + key,
                    "History",
                    (key.startsWith("reset:") ? "Sıfırlama öncesi · " : "") +
                      new Date(Number(key.split(":")[1])).toLocaleString(
                        "tr-TR",
                      ),
                    true,
                  ),
                )
                .join(""),
          ),
        )
        .catch(() => show("Depolama", "Sürümler okunamadı."));
      break;
    case "projects":
      show(
        "Projelerim",
        btn("guides", "BookOpen", "15 proje rehberi", true) +
          btn("versions", "History", "Proje sürümleri", true) +
          `<p>Programlar, notlar ve deney değerleri bu tarayıcıya kaydedilir. Başka bir cihaza taşımak için yedek al.</p>${btn("export", "Download", "Dışa aktar", true)}${btn("import", "Upload", "İçe aktar", true)}<input hidden id="file" type="file" accept=".json"><p id="info" role="status"></p><h3>Yer imleri</h3>${state.bookmarks.map(link).join("") || "Henüz yer imi yok."}<h3>Notlar ve programlar</h3>${
            Array.from(
              new Set([
                ...Object.keys(state.notes),
                ...Object.keys(state.programs),
                ...Object.keys(state.variants),
                ...Object.keys(state.values),
              ]),
            )
              .map(Number)
              .filter((i) => lessons[i])
              .map(link)
              .join("") || "Henüz kayıt yok."
          }`,
      );
      break;
    case "export": {
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(
        new Blob([JSON.stringify(state)], { type: "application/json" }),
      );
      anchor.download = "atlasia.json";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
      break;
    }
    case "import": {
      const file = modal.querySelector<HTMLInputElement>("#file")!;
      file.onchange = async () => {
        const f = file.files?.[0];
        if (!f) return;
        try {
          const value = JSON.parse(await f.text());
          if (!confirm("Mevcut yerel kayıtlar bu yedekle değiştirilsin mi?"))
            return;
          restore(value);
          await save();
          openActiveLesson();
        } catch {
          q("#info").textContent =
            "Yedek okunamadı. Atlasia JSON dosyasını kontrol et.";
        }
      };
      file.click();
      break;
    }
    default:
      action(a);
  }
}
document.addEventListener("click", (e) => {
  const t = e.target as HTMLElement;
  if (t === modal) modal.close();
  if (t.closest("a")?.hash) modal.close();
  const el = t.closest<HTMLElement>("[data-a]");
  if (el) command(el.dataset.a!);
});
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    if (state.math.active) q('[data-m="index"]').click();
    else command("search");
  }
  if (e.key === "Escape" && !modal.open && q(".full")) action("expand");
});
load()
  .catch(warning)
  .then(() => {
    window.onhashchange = () => render();
    render();
  });
