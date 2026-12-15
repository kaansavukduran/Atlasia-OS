import { chromium, firefox, webkit } from "playwright-core";
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const url = process.env.URL || "http://localhost:5173/Atlasia-OS/";
const version = JSON.parse(await readFile("package.json", "utf8")).version;
const engine = { chromium, firefox, webkit }[process.env.ENGINE || "chromium"];
const browser = await engine.launch(
  engine === chromium
    ? {
        executablePath: process.env.CHROME || "/usr/bin/chromium",
        args: ["--no-sandbox"],
      }
    : {},
);
const p = await browser.newPage({
  viewport: { width: 320, height: 568 },
  reducedMotion: "reduce",
  locale: "tr-TR",
});
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
p.setDefaultTimeout(10000);
const click = async (s) => p.locator(s).first().click();
const nav = (a) => click('[data-a="' + a + '"]');
const scene = (a) => click('[data-scene="' + a + '"]');
const render = () =>
  p.evaluate(
    () =>
      new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(() => r())),
      ),
  );
async function lesson(path) {
  const hash = "#/ders/" + path;
  await p.evaluate((hash) => (location.hash = hash), hash);
  await p.waitForFunction(
    (h) => document.querySelector("header .brand")?.hash === h,
    hash,
  );
  await render();
}
const fit = async () => {
  await render();
  assert.ok(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth + 1 &&
        document.body.scrollHeight <= innerHeight + 1 &&
        Array.from(
          document.querySelectorAll(".paged,.pages,header,footer,#workspace"),
        ).every(
          (el) => el.scrollWidth <= el.clientWidth + 2 || !el.clientWidth,
        ),
    ),
    url,
  );
};
try {
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await p.locator('[data-tiny="lab"]').click({ timeout: 30000 });
  await p.waitForSelector(".xp-fig", { timeout: 30000 });
  await render();
  assert.match(await p.locator(".labhead h2").innerText(), /Her kâseye/);
  await fit();
  await nav("settings");
  assert.match(
    await p.locator("dialog").innerText(),
    new RegExp(version.replaceAll(".", "\\.")),
  );
  await p.waitForSelector('#offline-state:text("çevrimdışı kullanıma hazır")', {
    timeout: 100000,
  });
  await nav("close");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  if (engine === chromium) {
    await p.context().setOffline(true);
    await p.evaluate(() => {
      const AudioBase = Audio;
      window.Audio = class extends AudioBase {
        constructor() {
          super();
          window.lastSound = this;
        }
      };
    });
    await scene("listen");
    await p.waitForFunction(() => window.lastSound?.currentTime > 0);
  }
  await click(".xp-fig [data-move='0']");
  await scene("step");
  await scene("step");
  assert.match(await p.locator(".xp-lead").textContent(), /Her kâsede/);
  await p.reload();
  await p.waitForSelector(".xp-fig");
  await scene("undo");
  assert.equal(await p.locator(".xp-choices [aria-pressed=true]").count(), 2);
  await nav("read");
  await render();
  const page = p.locator("#lesson .pages");
  await page.locator("[data-page='1']").click();
  assert.match(await page.locator("output").innerText(), /2 \/ /);
  await page.locator("[data-page='-1']").click();
  await nav("jump");
  assert.equal(await p.locator(".xp-choices [aria-pressed=true]").count(), 2);
  await nav("next");
  await p.waitForSelector('.labhead h2:text("Yuvarlağın")');
  for (const [w, h] of [
    [640, 320],
    [320, 568],
    [390, 844],
    [768, 1024],
    [1440, 900],
  ]) {
    await p.setViewportSize({ width: w, height: h });
    await lesson("21/05/02");
    await fit();
    await lesson("19/08/04");
    await fit();
  }
  await nav("library");
  await nav("study:1");
  assert.equal(await p.locator("dialog .study-jump").count(), 10);
  await nav("close");
  await nav("library");
  await nav("study:0");
  await click('dialog [data-a="study:0:0"]');
  await click('.study-page a[href="#/ders/21/01/01"]');
  await p.waitForURL(/ders\/21\/01\/01$/);
  await scene("step");
  await lesson("01/04/01");
  await click(".labhead [data-a=swap]");
  await p.waitForSelector(".canvas.gate");
  await click(".labhead [data-a=swap]");
  await p.waitForSelector(".xp-choices");
  await lesson("20/08/04");
  await nav("inventory");
  await p.waitForSelector("#inventory");
  await click("[data-stock-crash]");
  assert.match(await p.locator("[data-stock-total]").textContent(), /0 çuval/);
  await click("[data-stock-add]");
  await click("[data-stock-add]");
  assert.match(
    await p.locator("[data-stock-total]").textContent(),
    /2 çuval · 1 fiş/,
  );
  assert.match(await p.locator("[data-stock-status]").innerText(), /değişmedi/);
  await p.reload();
  await nav("inventory");
  assert.match(
    await p.locator("[data-stock-total]").textContent(),
    /2 çuval · 1 fiş/,
  );
  await click("[data-stock-boundary]");
  assert.match(
    await p.locator("[data-stock-total]").textContent(),
    /256 çuval/,
  );
  await click("[data-stock-compile]");
  const final = p.locator('[data-project="14"]');
  await final.locator("[data-run]").click();
  assert.equal(
    (await final.locator('[data-bits="8"] pre').innerText()).trim(),
    "0",
  );
  assert.equal(
    (await final.locator('[data-bits="32"] pre').innerText()).trim(),
    "256",
  );
  await nav("close");
  await nav("lessons");
  const paths = await p
    .locator("dialog a.row")
    .evaluateAll((el) => el.map((a) => a.hash));
  assert.equal(new Set(paths).size, 489);
  await nav("close");
  await lesson("15/07/04");
  await nav("guides-final");
  await final.locator("[data-terminal]").click();
  for (const cmd of ["atlasc proje15.at", "./proje15"])
    await p.getByRole("button", { name: cmd, exact: true }).click();
  await p.waitForFunction(() =>
    document.querySelector(".xterm")?.textContent.includes("256"),
  );
  await p.setViewportSize({ width: 320, height: 568 });
  await lesson("19/08/04");
  await nav("settings");
  for (let i = 0; i < 16; i++) await nav("larger");
  await nav("close");
  await nav("read");
  await render();
  assert.equal(
    await p.locator(".article").evaluate((el) => getComputedStyle(el).fontSize),
    "32px",
  );
  // The next-lesson link must be reachable as a whole, even when the
  // multi-line title above it no longer fits on that page.
  assert.ok(
    await p.locator(".article").evaluate((el) => {
      const rail = el.nextElementSibling,
        forward = rail.querySelector("[data-page='1']"),
        link = el.querySelector(".bridge a");
      const start = el.getBoundingClientRect().top;
      for (let i = 0; i < 100; i++) {
        const r = link.getBoundingClientRect();
        const clipped = parseFloat(el.style.clipPath.split(" ")[2]) || 0;
        if (
          r.top >= start - 1 &&
          r.bottom <= start + el.clientHeight - clipped + 1
        )
          return true;
        if (forward.disabled) break;
        forward.click();
      }
      return false;
    }),
  );
  await p.locator(".article .bridge a").click();
  await p.waitForURL(/ders\/19\/09\/01$/);
  assert.deepEqual(errors, []);
  console.log(
    version,
    engine.name(),
    url,
    "489 adres, dar ekran, model geçişi, stok defteri ve Atlas-32 başarılı",
  );
} catch (e) {
  console.log(p.url(), errors);
  await p.screenshot({ path: "/tmp/atlas-" + engine.name() + ".png" });
  throw e;
} finally {
  await browser.close();
}
