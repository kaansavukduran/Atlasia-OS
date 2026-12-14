import "./style.css";
import { lessons, stages } from "./lessons";
import { btn, esc, icon, q, pad } from "./common";
import { mount, action, names, cleanup } from "./labs";
import { load, state, save, warning, restore } from "./storage";
let current = 0,
  labOnly = false;
const modal = document.querySelector("dialog")!;
const route = (i: number) => {
  const l = lessons[i];
  return (
    "#/ders/" +
    [l.stage + 1, Math.floor(l.j / 4) + 1, (l.j % 4) + 1].map(pad).join("/")
  );
};
const link = (i: number) =>
  `<a class="row ${current === i ? "selected" : ""}" href="${route(i)}"><code>${pad(lessons[i].j + 1)}</code>${lessons[i].title}${icon("ChevronRight")}</a>`;
const fmt = (s: string) =>
  esc(s).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
function settings() {
  document.documentElement.style.setProperty("--size", state.size + "px");
  document.documentElement.style.setProperty("--width", state.width + "px");
}
function render() {
  modal.close();
  cleanup();
  const hash = location.hash;
  const lab = hash.split("/")[2];
  labOnly = hash.startsWith("#/laboratuvar/") && Object.hasOwn(names, lab);
  let i = labOnly
    ? lab === "cpu"
      ? 36
      : lessons.findIndex((l) => l.lab === lab)
    : lessons.findIndex((_, i) => route(i) === hash);
  if (i < 0) i = state.last;
  current = i;
  if (!labOnly) {
    state.last = i;
    void save();
  }
  const l = lessons[i];
  document.title = l.title + " · Atlasia OS";
  settings();
  q("#app").innerHTML =
    `<header><a href="${route(state.last)}" class="brand"><img src="${import.meta.env.BASE_URL}mark.svg" alt="">Atlasia <span>OS</span></a><nav>${btn("lessons", "BookOpen", "Dersler", true, labOnly ? "" : "active")}${btn("labs", "FlaskConical", "Laboratuvar", true, labOnly ? "active" : "")}${btn("history", "History", "Tarih", true)}${btn("library", "LibraryBig", "Kütüphane", true)}</nav><div class="tools"><button class="search" data-a="search" title="Ara" aria-keyshortcuts="Control+k">${icon("Search")}<span>Ara</span><kbd>Ctrl K</kbd></button>${btn("projects", "FolderOpen", "Projelerim")}${btn("settings", "Settings", "Ayarlar")}</div></header>
 <aside id="warn">Kalıcı kayıt kullanılamıyor. Projelerim menüsünden yedek alabilirsin.</aside>
 <main class="${labOnly ? "solo" : ""}">
 <aside id="lesson">
 <div class="chapter"><button class="mobilelab" data-a="jump">Laboratuvara geç ↓</button><button data-a="lessons">${icon("List")}${pad(l.stage + 1)} · ${stages[l.stage]} ${icon("ChevronDown")}</button>
 ${btn("mark", "Bookmark", "Yer imi", false, state.bookmarks.includes(i) ? "marked" : "")}</div>
 <div class="article"><div class="progress"><span>Ders ${pad(l.j + 1)} <em>/ 24</em></span><div><i style="width:${((l.j + 1) * 100) / 24}%"></i></div></div>
 <h1>${l.title}</h1><p>${fmt(l.intro)}</p>
 ${l.head ? `<h2>${l.head}</h2><p>${fmt(l.detail)}</p><p>${fmt(l.extra)}</p>` : `<h2>${l.module}</h2><p>${l.lab === "cpu" ? "Adım ile tek komut yürüt. PC sıradaki adresi, IR son işlem kodunu gösterir. Değişen yazmaçları komutla birlikte oku." : names[l.lab] + " bölümünde bir seferde tek değeri değiştir. İşlem günlüğünde önceki ve yeni durumları karşılaştır."}</p>`}
 <div class="try"><h3>${icon("MousePointerClick")}Şimdi sen dene</h3>${l.task}</div>
 <div class="extra">${btn("notes", "StickyNote", state.notes[i] ? "Notlarım" : "Not ekle", true)}${btn("sources", "ExternalLink", "Kaynaklar", true)}</div></div>
 <footer>${btn("prev", "ArrowLeft", "Önceki", true)}<button class="primary" data-a="next">${i === 71 ? "Müfredat" : "Sonraki ders"} ${icon("ArrowRight")}</button></footer><div id="resizer"></div>
 </aside><section id="workspace" aria-label="Etkileşimli laboratuvar"></section></main>`;
  q('[data-a="prev"]').toggleAttribute("disabled", !i);
  q("#resizer").onpointerdown = (e) => {
    e.preventDefault();
    const target = q("#resizer");
    target.setPointerCapture(e.pointerId);
    target.onpointermove = (p) => {
      state.width = Math.min(640, innerWidth * 0.49, Math.max(320, p.clientX));
      settings();
    };
    target.onlostpointercapture = () => {
      target.onpointermove = null;
      void save();
    };
  };
  mount(i);
  if (innerWidth <= 900) window.scrollTo(0, 0);
  if (hash.startsWith("#/tarih/")) void resource("history", hash.split("/")[2]);
}
function show(title: string, html: string) {
  modal.innerHTML = `<div class="dialoghead"><h2 id="dialogtitle">${title}</h2>${btn("close", "X", "Kapat")}</div><div class="dialogbody">${html}</div>`;
  modal.setAttribute("aria-labelledby", "dialogtitle");
  modal.showModal();
  modal.scrollTop = 0;
}
async function resource(a: string, year = "") {
  const { history, terms, sources } = await import("./resources");
  if (a === "sources") show("Kaynaklar", sources);
  if (a === "history") {
    show(
      "Bilgisayar tarihi",
      history
        .map(
          ([when, title, body, index]) =>
            `<article id="y${when}"><code>${when}</code><h3>${title}</h3><p>${body}</p>${link(+index)}</article>`,
        )
        .join(""),
    );
    if (year) document.getElementById("y" + year)?.scrollIntoView();
  }
  if (a === "library")
    show(
      "Kütüphane",
      btn("sources", "ExternalLink", "Kaynak belgeler", true) +
        terms
          .map(
            ([key, body]) =>
              `<details><summary>${key}</summary><p>${body}</p></details>`,
          )
          .join(""),
    );
  if (a === "search") {
    show(
      "Ara",
      '<input id="query" placeholder="Ders, terim veya kişi ara" aria-label="Arama metni"><div id="results"></div>',
    );
    const field = modal.querySelector("input")!;
    field.oninput = () => {
      const match = (s: string) =>
        s
          .toLocaleLowerCase("tr")
          .includes(field.value.toLocaleLowerCase("tr").trim());
      q("#results").innerHTML =
        lessons
          .map((l, j) =>
            match([l.title, l.module, l.intro, l.task].join(" "))
              ? link(j)
              : "",
          )
          .join("") +
          terms
            .filter((x) => match(x.join(" ")))
            .map(([t, b]) => `<h3>${t}</h3><p>${b}</p>`)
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
function command(a: string) {
  switch (a) {
    case "jump":
      q("#workspace").scrollIntoView();
      break;
    case "close":
      modal.close();
      break;
    case "lessons":
      show(
        "Ders planı",
        stages
          .map((s, j) =>
            j < 3
              ? `<details ${lessons[current].stage === j ? "open" : ""}><summary>${pad(j + 1)} · ${s}</summary>${lessons.map((l, k) => (l.stage === j ? (k % 4 === 0 ? "<h3>" + l.module + "</h3>" : "") + link(k) : "")).join("")}</details>`
              : `<div class="row muted">${pad(j + 1)} · ${s}<small>Planlandı</small></div>`,
          )
          .join(""),
      );
      break;
    case "labs":
      show(
        "Laboratuvar",
        Object.entries(names)
          .map(
            ([code, t]) =>
              `<a class="row" href="#/laboratuvar/${code}">${icon("CircuitBoard")}${t}${icon("ChevronRight")}</a>`,
          )
          .join(""),
      );
      break;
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
      q("textarea").oninput = (e) => {
        state.notes[current] = (e.target as HTMLTextAreaElement).value;
        q("[data-a=notes] span").textContent = state.notes[current]
          ? "Notlarım"
          : "Not ekle";
        void save();
      };
      q("textarea").focus();
      break;
    case "prev":
    case "next":
      if (current === 71 && a === "next") command("lessons");
      else location.hash = route(current + (a === "prev" ? -1 : 1));
      break;
    case "settings":
      show(
        "Ayarlar",
        `<div class="row">Metin boyutu ${btn("smaller", "Minus", "Küçült")}${state.size} px${btn("larger", "Plus", "Büyüt")}</div>${btn("resize", "PanelLeft", "Panel genişliğini sıfırla", true)}<p>Aramak için Ctrl K, açık pencereyi kapatmak için Esc kullanabilirsin.</p>${btn("projects", "FolderOpen", "Projelerim", true)}`,
      );
      break;
    case "resize":
      state.width = 390;
      settings();
      void save();
      modal.close();
      break;
    case "smaller":
    case "larger":
      state.size = Math.max(
        14,
        Math.min(24, state.size + (a === "larger" ? 1 : -1)),
      );
      settings();
      void save();
      command("settings");
      break;
    case "projects":
      show(
        "Projelerim",
        `<p>Programlar, notlar ve deney değerleri bu tarayıcıya kaydedilir. Başka bir cihaza taşımak için yedek al.</p>${btn("export", "Download", "Dışa aktar", true)}${btn("import", "Upload", "İçe aktar", true)}<input hidden id="file" type="file" accept=".json"><p id="info" role="status"></p><h3>Yer imleri</h3>${state.bookmarks.map(link).join("") || "Henüz yer imi yok."}<h3>Notlar ve programlar</h3>${
          Array.from(
            new Set([
              ...Object.keys(state.notes),
              ...Object.keys(state.programs),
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
          location.hash = route(state.last);
          render();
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
  if (t.closest("a")) modal.close();
  const el = t.closest<HTMLElement>("[data-a]");
  if (el) command(el.dataset.a!);
});
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    command("search");
  }
  if (e.key === "Escape" && !modal.open && q(".full")) action("expand");
});
load()
  .catch(warning)
  .then(() => {
    window.onhashchange = render;
    render();
  });
if (import.meta.env.PROD && "serviceWorker" in navigator)
  navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js");
