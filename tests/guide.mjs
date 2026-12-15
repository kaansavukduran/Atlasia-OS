import { chromium, webkit } from "playwright-core";
import assert from "node:assert/strict";
const isWebkit = process.env.ENGINE === "webkit";
const b = isWebkit
  ? await webkit.launch()
  : await chromium.launch({
      executablePath: process.env.CHROME || "/usr/bin/chromium",
      args: ["--no-sandbox"],
    });
const url = process.env.URL || "http://localhost:5173/Atlasia-OS/";
const p = await b.newPage({
  viewport: { width: 390, height: 844 },
  hasTouch: true,
  locale: "tr-TR",
  reducedMotion: "reduce",
});
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(9000);
const tool = (name) => p.locator('[data-tiny="' + name + '"]').first();
const target = (n) => p.locator('[data-touch="' + n + '"]');
const picture = (key) => p.waitForSelector('[data-picture="' + key + '"]');
const say = () => p.locator(".tiny-instruction p").innerText();
const tap = async (...indices) => {
  for (const i of indices) await target(i).tap();
};
try {
  await p.goto(url);
  await picture("388-0");
  assert.equal(await target(0).getAttribute("aria-label"), "Taş");
  assert.equal(await p.locator(".picture-target").count(), 1);
  assert.equal(await p.locator(".tap-cue").count(), 1);
  await p.locator("header [data-a=settings]").click();
  await p.waitForSelector('#offline-state:text("çevrimdışı kullanıma hazır")', {
    timeout: 105000,
  });
  await p.locator("dialog [data-a=close]").click();
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  if (!isWebkit) await p.context().setOffline(true);
  await p.evaluate(() => {
    const Base = Audio;
    window.Audio = class extends Base {
      constructor() {
        super();
        window.guideAudio = this;
      }
    };
  });
  await tap(0);
  await picture("388-1");
  await p.waitForFunction(() => window.guideAudio?.currentTime > 0);
  assert.ok(
    await p.evaluate(() => window.guideAudio.src.startsWith("data:audio/mpeg")),
  );
  await tool("quiet").tap();
  assert.equal(await p.evaluate(() => window.guideAudio.paused), true);
  await tap(1, 0, 0);
  await picture("388-4");
  await tap(0);
  assert.match(await say(), /zaten/);
  await tap(1, 0);
  await picture("388-6");
  assert.equal(await p.locator(".tap-cue").count(), 0);
  await tap(1);
  await picture("388-6");
  await tool("hint").click();
  assert.equal(await p.locator(".tap-cue").count(), 1);
  await p.reload();
  await picture("388-6");
  assert.equal(await tool("quiet").getAttribute("aria-label"), "Sesi aç");
  await tap(0, 0, 1);
  await picture("388-9");
  await tool("next").tap();
  await picture("389-0");
  await tool("lab").tap();
  await p.waitForSelector(".xp-fig");
  await p.locator("header [data-a=settings]").click();
  await p.locator("dialog [data-a=guide]").click();
  await picture("389-0");
  await tool("list").first().click();
  assert.equal(await p.locator('dialog a[href^="#/birlikte/"]').count(), 44);
  await p.locator("dialog [data-a=close]").click();
  await p.setViewportSize({ width: 640, height: 320 });
  await p.evaluate(() => (location.hash = "#/birlikte/469"));
  await picture("469-0");
  await target(0).press("Enter");
  await tap(0, 0, 0, 0);
  await picture("469-5");
  await tap(0, 0);
  await p.reload();
  await picture("469-5");
  await tool("hint").tap();
  assert.ok(
    await p
      .locator(".tap-cue")
      .evaluate((el) => parseFloat(el.style.left) > 80),
  );
  await tap(0, 0);
  await p.waitForSelector('.tiny-instruction p:text("Daha sağda")');
  await tap(0, 0);
  await p.waitForSelector("[data-tiny=next]:visible");
  assert.match(await say(), /elmaya ulaştı/);
  await tool("again").tap();
  await picture("469-0");
  assert.deepEqual(errors, []);
  console.log(
    "Çocuk akışı, bağımsız seçim, programı düzeltme, kayıt ve ses geçti.",
    isWebkit ? "WebKit" : "Chromium, çevrimdışı",
    url,
  );
} finally {
  await b.close();
}
