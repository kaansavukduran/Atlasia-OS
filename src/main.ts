import { eras, chronology } from "./chronology";
import { checkpoint, versions, recover } from "./storage";
import { projects, snippets } from "./projects";
import { dictionary, normalize } from "./dictionary";
import "./style.css";
import { lessons, stages, order } from "./lessons";
import { btn, esc, icon, q, pad } from "./common";
import { mount, action, names, cleanup } from "./labs";
import { load, state, save, warning, restore } from "./storage";
let disposeComputer = () => {};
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
const sequence = () => (state.technical ? order : chronology);
const link = (i: number) =>
  `<a class="row ${current === i ? "selected" : ""}" href="${route(i)}"><code>${pad(state.technical ? lessons[i].j + 1 : chronology.indexOf(i) + 1)}</code>${lessons[i].title}${icon("ChevronRight")}</a>`;
const fmt = (s: string) =>
  esc(s).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
function settings() {
  document.documentElement.style.setProperty("--size", state.size + "px");
  document.documentElement.style.setProperty("--width", state.width + "px");
}
function render() {
  modal.close();
  disposeComputer();
  disposeComputer = () => {};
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
    : era[0] + " · " + era[1];
  document.title = l.title + " · Atlasia OS";
  settings();
  q("#app").innerHTML =
    `<header><a href="${route(state.last)}" class="brand"><img src="${import.meta.env.BASE_URL}mark.svg" alt="">Atlasia <span>OS</span></a><nav>${btn("lessons", "BookOpen", "Dersler", true, labOnly ? "" : "active")}${btn("labs", "FlaskConical", "Laboratuvar", true, labOnly ? "active" : "")}${btn("history", "History", "Tarih", true)}${btn("library", "LibraryBig", "Kütüphane", true)}</nav><div class="tools"><button class="search" data-a="search" title="Ara" aria-keyshortcuts="Control+k">${icon("Search")}<span>Ara</span><kbd>Ctrl K</kbd></button>${btn("computer", "SquareTerminal", "Bilgisayarım")}${btn("projects", "FolderOpen", "Projelerim")}${btn("settings", "Settings", "Ayarlar")}</div></header>
 <aside id="warn">Kalıcı kayıt kullanılamıyor. Projelerim menüsünden yedek alabilirsin.</aside>
 <main class="${labOnly ? "solo" : ""}">
 <aside id="lesson">
 <div class="chapter"><button class="mobilelab" data-a="jump">Laboratuvara geç ↓</button><button data-a="lessons">${icon("List")}<span>${chapter}</span> ${icon("ChevronDown")}</button>
 ${btn("mark", "Bookmark", "Yer imi", false, state.bookmarks.includes(i) ? "marked" : "")}</div>
 <div class="article"><div class="progress"><span>Ders ${pad(step)} <em>/ ${count}</em></span><div><i style="width:${(step * 100) / count}%"></i></div></div>
 ${state.technical ? "" : `<details class="context" ${era[3][0] === i ? "open" : ""}><summary>${era[0]} · Dönemin sorusu</summary><p>${era[2]}</p></details>`}<h1>${l.title}</h1><p>${fmt(l.intro)}</p>
 ${l.head ? `<h2>${l.head}</h2><p>${fmt(l.detail)}</p><p>${fmt(l.extra)}</p>` : `<h2>${l.module}</h2><p>${l.lab === "cpu" ? "Adım ile tek komut yürüt. PC sıradaki adresi, IR son işlem kodunu gösterir. Değişen yazmaçları komutla birlikte oku." : names[l.lab] + " bölümünde bir seferde tek değeri değiştir. İşlem günlüğünde önceki ve yeni durumları karşılaştır."}</p>`}
 <div class="try"><h3>${icon("MousePointerClick")}Şimdi sen dene</h3>${l.task}</div>
 <div class="extra">${btn("notes", "StickyNote", state.notes[i] ? "Notlarım" : "Not ekle", true)}${btn("sources", "ExternalLink", "Kaynaklar", true)}</div></div>
 <footer>${btn("prev", "ArrowLeft", "Önceki", true)}<button class="primary" data-a="next">${i === sequence().at(-1) ? "Müfredat" : "Sonraki ders"} ${icon("ArrowRight")}</button></footer><div id="resizer"></div>
 </aside><section id="workspace" aria-label="Etkileşimli laboratuvar"></section></main>`;
  q('[data-a="prev"]').toggleAttribute("disabled", i === sequence()[0]);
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
  if (l.j === count - 1)
    q(".article").insertAdjacentHTML(
      "beforeend",
      btn("guides", "FolderOpen", "Aşama projesi", true),
    );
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
    if (/^ders[0-9]+\.at$/.test(lab) && typeof state.disk[lab] === "string")
      q(".article").innerHTML = q(".article")
        .innerHTML.replaceAll("merhaba.at", lab)
        .replaceAll("./merhaba", "./" + lab.slice(0, -3));
    q("footer").innerHTML =
      '<a class="row" href="' +
      route(state.last) +
      '">← Derse dön</a>' +
      btn("projects", "FolderOpen", "Projelerim", true);
    const host = q("#workspace");
    void import("./computer").then(({ computer }) => {
      if (host.isConnected) disposeComputer = computer(host);
    });
  } else mount(i);
  if (labOnly)
    q(".labhead h2").insertAdjacentHTML(
      "afterend",
      `<a href="${route(i)}" class="open-lesson">Derse git</a>`,
    );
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
  if (a === "library") {
    show(
      "Kütüphane",
      btn("sources", "ExternalLink", "Kaynak belgeler", true) +
        '<input id="lookup" placeholder="Terim ara" aria-label="Sözlükte ara"><div id="entries"></div>',
    );
    dictionary(terms, current);
  }
  if (a === "search") {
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
        lessons
          .map((l, j) =>
            match([l.title, l.module, l.intro, l.detail, l.task].join(" "))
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
  if (a.startsWith("recover:")) {
    void recover(a.slice(8))
      .then(() => {
        location.hash = route(state.last);
        render();
      })
      .catch(() => show("Depolama", "Kayıt geri yüklenemedi."));
    return;
  }
  switch (a) {
    case "jump":
      q("#workspace").scrollIntoView();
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
    case "first":
      modal.close();
      location.hash = route(sequence()[0]);
      break;
    case "lessons":
      show(
        "Ders planı",
        `<div class="choices"><button data-a="historical" aria-pressed="${!state.technical}">Kronolojik</button><button data-a="technical" aria-pressed="${state.technical}">Teknik sıra</button></div><p class="path-intro">${state.technical ? "Konular teknik ön koşullara göre sıralanır." : "Tarihler dönüm noktalarını gösterir. Aynı dönemin derslerinde günümüzden örnekler de kullanılır."}</p><button data-a="first">İlk derse git →</button>` +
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
    case "labs":
      show(
        "Laboratuvar",
        btn("computer", "SquareTerminal", "Bilgisayarım · Atlas-32", true) +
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
      q("dialog textarea").oninput = (e) => {
        state.notes[current] = (e.target as HTMLTextAreaElement).value;
        q("[data-a=notes] span").textContent = state.notes[current]
          ? "Notlarım"
          : "Not ekle";
        void save();
      };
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
    case "guides":
      show(
        "Proje rehberleri",
        projects
          .map(
            ([name, first, last, href], j) =>
              `<details ${j === lessons[current].stage ? "open" : ""}><summary>${pad(j + 1)} · ${esc(name)}</summary><p>${esc(first)}</p>${snippets[j] ? "<pre>" + esc(snippets[j]) + "</pre>" : ""}<p>${esc(last)}</p><a class="row" href="${href}">İlgili dersi aç →</a></details>`,
          )
          .join(""),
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
                    new Date(+key.slice(2)).toLocaleString("tr-TR"),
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
