import { chromium, webkit } from "playwright-core";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const version = JSON.parse(await readFile("package.json", "utf8")).version;
const wk = process.env.ENGINE === "webkit";
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: process.env.CHROME || "/usr/bin/chromium",
      args: ["--no-sandbox"],
    });
const url = process.env.URL || "http://localhost:5173/Atlasia-OS/";
const p = await browser.newPage({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  locale: "tr-TR",
  reducedMotion: "reduce",
});
p.setDefaultTimeout(10000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const q = (s) => p.locator(s);
const ctl = (m) => q('[data-m="' + m + '"]').first();
const tap = (m) => ctl(m).tap();
const action = (a) =>
  q('[data-a="' + a + '"]')
    .first()
    .click();
const current = (id) => q('.mx[data-id="' + id + '"]').waitFor();
const advance = async () => {
  for (let i = 0; i < 16; i++) {
    await p.waitForTimeout(85);
    const more = (await ctl("next").innerText()) === "Devam et";
    await tap("next");
    if (!more) return;
  }
  assert.fail("Adım bitmedi");
};
const play = async (button) => {
  await button.tap();
  await p.waitForFunction(
    () => window.mathAudio?.currentTime > 0 && !window.mathAudio?.paused,
  );
  const source = await p.evaluate(() => window.mathAudio.src);
  assert.match(source, /^data:audio\/(?:mpeg|mp3);base64,/);
  await button.tap();
  assert.equal(await p.evaluate(() => window.mathAudio.paused), true);
  return source;
};
const pages = async () => {
  await p.waitForTimeout(100);
  const exceeds = await p.evaluate(() =>
    [
      document.documentElement,
      document.body,
      ...document.querySelectorAll(
        "header,.mx,.mx-nav,.mx-reading,.mx-board,.mx-stages,.mx-bar,.dialogbody",
      ),
    ]
      .filter(
        (x) =>
          x.scrollWidth > x.clientWidth + 1 ||
          x.getBoundingClientRect().right > innerWidth + 1 ||
          x.getBoundingClientRect().bottom > innerHeight + 1,
      )
      .map((x) => [x.className, x.scrollWidth, x.clientWidth]),
  );
  assert.deepEqual(exceeds, []);
};
try {
  await p.goto(url);
  await p.waitForSelector("#playfield");
  await action("settings");
  assert.ok((await q(".dialogbody").innerText()).includes(version));
  await p.waitForSelector('#offline-state:text("çevrimdışı kullanıma hazır")', {
    timeout: 135000,
  });
  await action("close");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  if (!wk) await p.context().setOffline(true);
  await p.evaluate(() => {
    const Base = window.Audio;
    window.Audio = class extends Base {
      constructor() {
        super();
        window.mathAudio = this;
      }
    };
  });
  await action("math");
  await current("ilk-es");
  await pages();
  const first = await play(ctl("speak"));
  assert.ok(await ctl("plus").isVisible());
  await tap("words");
  assert.match(await q("dialog .mx-terms").innerText(), /Eşleme/);
  await q('dialog [data-m="concept-0"]').tap();
  assert.equal(await q('dialog [lang="en"]').innerText(), "bowl");
  assert.equal(await q("dialog .mx-concept svg.mx-drawing").count(), 1);
  await q('dialog [data-m="words"]').tap();
  const word = await play(q('dialog [data-m="term-1"]'));
  assert.notEqual(first, word);
  await action("close");
  await advance();
  assert.equal(await ctl("stage-1").getAttribute("aria-pressed"), "true");
  await advance();
  assert.equal(await ctl("stage-2").getAttribute("aria-pressed"), "true");
  assert.equal(await q(".mx-live strong").innerText(), "Boş kâse var");
  const before = await play(ctl("speak"));
  await advance();
  assert.equal(
    await q(".mx-live strong").innerText(),
    "Her kâsenin bir taşı var",
  );
  const middle = await play(ctl("speak"));
  assert.notEqual(middle, before);
  await advance();
  assert.equal(await q(".mx-live strong").innerText(), "Taş arttı");
  await tap("prev");
  assert.equal(await ctl("frame-1").getAttribute("aria-pressed"), "true");
  await tap("try-frame");
  assert.equal(await q("#mx-range").inputValue(), "3");
  const value = await play(ctl("value"));
  assert.notEqual(value, middle);
  await tap("keep");
  assert.ok(await ctl("compare").isDisabled());
  await tap("plus");
  assert.equal(await q("#mx-range").inputValue(), "4");
  await tap("compare");
  assert.deepEqual(await q(".mx-compare strong").allTextContents(), [
    "Her kâsenin bir taşı var",
    "Taş arttı",
  ]);
  assert.equal(await q(".mx-compare svg[role=img]").count(), 2);
  await pages();
  await action("close");
  await advance();
  await current("ilk-iz");
  await tap("saved");
  await tap("kept-ilk-es");
  await current("ilk-es");
  await q(".mx-compare").waitFor();
  await tap("restore");
  assert.equal(await q("#mx-range").inputValue(), "3");
  await tap("stage-2");
  assert.equal(await ctl("frame-1").getAttribute("aria-pressed"), "true");
  await p.keyboard.press("Control+k");
  assert.equal(await q("#mx-results a").count(), 180);
  await q("#mx-search").fill("complex conjugate");
  assert.ok(await q('#mx-results a[href$="cebir-karmasik"]').count());
  await q("#mx-search").fill("logaritma");
  assert.ok(await q('#mx-results a[href$="cebir-logaritma"]').count());
  await q('.mx-quick a[href$="cebir-logaritma"]').tap();
  await current("cebir-logaritma");
  await tap("stage-3");
  await tap("keep");
  await q("#mx-range").press("ArrowRight");
  assert.match(await q(".mx-live strong").innerText(), /9.*3,17/);
  await tap("prep");
  await q('dialog a[href*="/us/"]').click();
  await current("us");
  await tap("back");
  await current("cebir-logaritma");
  assert.equal(await q("#mx-range").inputValue(), "9");
  await tap("order");
  await tap("learn");
  assert.equal(await ctl("order").innerText(), "Temelden ileriye");
  await p.reload();
  await current("cebir-logaritma");
  assert.equal(await q("#mx-range").inputValue(), "9");
  await tap("saved");
  assert.equal(await q('dialog [data-m^="kept-"]').count(), 2);
  await action("close");
  await tap("order");
  await tap("time");
  await tap("problems");
  assert.equal(await q("#mx-results a").count(), 16);
  await q("#mx-status").selectOption({ label: "Açık" });
  assert.equal(await q("#mx-results a").count(), 9);
  await q("#mx-status").selectOption({ label: "Çözüldü" });
  assert.equal(await q("#mx-results a").count(), 6);
  await q(".mx-quick a[href$=riemann]").tap();
  await current("riemann");
  assert.equal(await q(".mx-heading .mx-status").innerText(), "Açık");
  await tap("sources");
  assert.ok(await q('dialog a[href*="claymath.org"]').count());
  await action("close");
  await p.setViewportSize({ width: 1280, height: 800 });
  await q("#mx-range").waitFor();
  await tap("plus");
  assert.match(await q(".mx-live strong").innerText(), /21,02204/);
  await tap("problems");
  await q('.mx-quick a[href$="p-np"]').tap();
  await current("p-np");
  await tap("stage-3");
  for (let i = 0; i < 3; i++) await tap("plus");
  assert.match(await q(".mx-live strong").innerText(), /13 · Evet/);
  await pages();
  await action("settings");
  await action("reset-training");
  await action("confirm-reset");
  await p.waitForSelector('#playfield[data-picture="388-0"]');
  await action("undo-reset");
  await current("p-np");
  await tap("saved");
  assert.equal(await q('dialog [data-m^="kept-"]').count(), 2);
  await action("close");
  assert.equal(await q("#mx-range").inputValue(), "12");
  await tap("index");
  await q('.mx-quick a[href$="cs-makine-dili"]').click();
  await current("cs-makine-dili");
  await tap("plus");
  assert.equal(await q(".mx-live strong").innerText(), "MOV R0, 6 → çıktı 6");
  await tap("stage-3");
  await q(".mx-text a.mx-link").first().click();
  await p.waitForSelector("#workspace");
  assert.ok(await q('.article a[href$="cs-makine-dili"]').count());
  await action("math");
  await current("cs-makine-dili");
  assert.equal(await q("#mx-range").inputValue(), "6");
  await q(".mx-text a.mx-link").first().click();
  await action("search");
  await q("#query").fill("karmaşık sayılar");
  await q('#results a[href$="cebir-karmasik"]').first().click();
  await current("cebir-karmasik");
  assert.match(await q(".mx-heading").innerText(), /1545 ve 1572/);
  await tap("index");
  await q('.mx-quick a[href$="first-proof"]').click();
  await current("first-proof");
  await q("#mx-range").press("End");
  await tap("minus");
  assert.match(await q(".mx-live p").innerText(), /41 × 41/);
  await p.setViewportSize({ width: 320, height: 568 });
  await pages();
  await tap("stage-2");
  await pages();
  await tap("stage-3");
  await pages();
  await action("settings");
  await action("reset-training");
  await action("confirm-reset");
  await q("[data-a=undo-reset]").waitFor();
  await action("close");
  await action("math");
  await current("ilk-es");
  await tap("saved");
  assert.equal(await q('dialog [data-m^="kept-"]').count(), 2);
  await action("close");
  await tap("stage-3");
  assert.equal(await q("#mx-range").inputValue(), "2");
  await pages();
  await action("settings");
  await action("reset-training");
  await q("#keep-work").uncheck();
  await action("confirm-reset");
  await q("[data-a=undo-reset]").waitFor();
  await action("close");
  await action("math");
  await current("ilk-es");
  await tap("saved");
  assert.equal(await q('dialog [data-m^="kept-"]').count(), 0);
  await action("close");
  assert.deepEqual(errors, []);
  console.log(
    version,
    wk ? "WebKit" : "Chromium, çevrimdışı",
    url,
    "Matematik · ses, sözlük, adımlar, karşılaştırma, arama, sıralama, ön bilgi, Atlas-8, sıfırlama ve geri alma geçti.",
  );
} finally {
  await browser.close();
}
