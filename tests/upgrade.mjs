import { chromium } from "playwright-core";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import assert from "node:assert/strict";
const version = JSON.parse(await readFile("package.json", "utf8")).version;
let root = process.env.LEGACY_DIST;
assert.ok(root, "LEGACY_DIST must point to an earlier dist folder");
let holdWorker;
const server = createServer(async (req, res) => {
  let path =
    new URL(req.url, "http://127.0.0.1").pathname.replace(
      /^\/Atlasia-OS\//,
      "",
    ) || "index.html";
  if (path === "sw.js" && holdWorker) await holdWorker;
  try {
    if (!/^[\w.\/-]+$/.test(path) || path.includes("..")) throw Error();
    let data = await readFile(root + "/" + path);
    res.writeHead(200, {
      "Content-Type":
        {
          ".html": "text/html",
          ".js": "application/javascript",
          ".css": "text/css",
          ".woff2": "font/woff2",
          ".mp3": "audio/mpeg",
          ".svg": "image/svg+xml",
          ".webmanifest": "application/manifest+json",
        }[extname(path)] || "text/plain",
      "Cache-Control": "no-store",
    });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + server.address().port + "/Atlasia-OS/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const ctx = await browser.newContext();
try {
  // Settings may open before the browser even receives the worker script.
  const legacyRoot = root;
  root = "dist";
  const slow = await browser.newPage();
  let release;
  holdWorker = new Promise((resolve) => (release = resolve));
  try {
    await slow.goto(url);
    await slow.locator("header [data-a=settings]").click();
    const status = slow.locator("#offline-state");
    assert.match(await status.innerText(), /indiriliyor|hazırlanıyor/);
    release();
    await slow.waitForSelector(
      '#offline-state:text("çevrimdışı kullanıma hazır")',
      { timeout: 10000 },
    );
    console.log("slow initial registration: pending to ready");
  } finally {
    release();
    holdWorker = undefined;
    await slow.close();
    root = legacyRoot;
  }
  let p = await ctx.newPage();
  p.setDefaultTimeout(15000);
  await p.goto(url);
  await p.waitForSelector(".cells, .histWheels, .xp-fig, #playfield");
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  const oldMath = await p.locator("header [data-a=math]").count();
  if (oldMath) {
    await p.locator("header [data-a=math]").click();
    await p.locator('[data-m="stage-2"]').click();
    await p.locator('[data-m="plus"]').click();
    assert.equal(await p.locator("#mx-range").inputValue(), "3");
  }
  await p.evaluate(() => (location.hash = "#/ders/08/01/01"));
  await p.locator("#source").fill("print(42)");
  await p.locator("[data-a=mark]").click();
  await p.locator("[data-a=notes]").click();
  await p.locator("dialog textarea").fill("eski sürüm • ışık");
  await p.locator("[data-a=close]").click();
  await p.waitForFunction(() => !localStorage.getItem("atlasia-os:pending:v1"));
  console.log("legacy ready", await p.evaluate(() => caches.keys()));
  root = "dist";
  await p.evaluate(async () => {
    const reg = await navigator.serviceWorker.ready;
    await reg.update();
  });
  await p.waitForFunction(
    async () => !!(await navigator.serviceWorker.getRegistration())?.waiting,
  );
  assert.equal(await p.locator("#source").inputValue(), "print(42)");
  console.log("new version waiting, current tab retained");
  await p.close();
  await new Promise((r) => setTimeout(r, 700));
  p = await ctx.newPage();
  p.setDefaultTimeout(10000);
  await ctx.setOffline(true);
  await p.goto(url);
  await p.waitForSelector("#source");
  assert.equal(await p.locator("#source").inputValue(), "print(42)");
  assert.equal(
    await p.locator("[data-a=mark]").getAttribute("aria-pressed"),
    "true",
  );
  await p.locator("[data-a=notes]").click();
  assert.equal(
    await p.locator("dialog textarea").inputValue(),
    "eski sürüm • ışık",
  );
  await p.locator("[data-a=close]").click();
  await p.locator("header [data-a=lessons]").click();
  assert.equal(await p.locator("dialog a.row").count(), 489);
  await p.locator("[data-a=first]").click();
  await p.waitForSelector(".xp-fig");
  assert.deepEqual(
    await p.evaluate(() =>
      caches
        .keys()
        .then((ks) => ks.map((k) => k.split("-").slice(0, 3).join("-"))),
    ),
    ["atlasia-os-v2"],
  );
  await p.locator("header [data-a=settings]").click();
  assert.ok((await p.locator("dialog p").nth(1).innerText()).includes(version));
  console.log(
    "restored offline and old cache deleted",
    await p.locator("dialog p").nth(1).innerText(),
  );
  if (oldMath) {
    await p.locator("[data-a=close]").click();
    await p.locator("header [data-a=math]").click();
    await p.locator('.mx[data-id="ilk-es"]').waitFor();
    assert.equal(
      await p.locator('[data-m="stage-3"]').getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(await p.locator("#mx-range").inputValue(), "3");
    await p.reload();
    await p.locator('.mx[data-id="ilk-es"]').waitFor();
    assert.equal(
      await p.locator('[data-m="stage-3"]').getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(await p.locator("#mx-range").inputValue(), "3");
    console.log("5.0 math value and free experiment retained offline");
  }
} finally {
  await browser.close();
  server.close();
}
