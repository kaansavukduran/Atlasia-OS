import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
p.on("console", (m) => console.log(m.text()));
p.on("requestfailed", (r) => console.error(r.url(), r.failure()));
p.setDefaultTimeout(5000);
const errors = [];
p.on("pageerror", (e) => {
  errors.push(e);
  console.error(e);
});
await p.goto(process.env.URL || "http://127.0.0.1:5173/Atlasia-OS/");
await p.locator('[data-tiny="lab"]').click({ timeout: 12000 });
await p.waitForSelector(".xp-fig", { timeout: 12000 });
assert.equal(await p.locator("h1").textContent(), "Her kâseye bir taş");
assert.equal(await p.locator("[data-a=prev]").isDisabled(), true);
await p.locator('.xp-fig [data-move="0"]').first().click();
await p.locator('[data-scene="step"]').click();
await p.locator('.xp-choices [data-move="2"]').press("Enter");
assert.match(await p.locator(".xp-lead").innerText(), /Her kâsede/);
await p.reload();
await p.waitForSelector('.xp-choices [aria-pressed="true"]');
assert.equal(await p.locator('.xp-choices [aria-pressed="true"]').count(), 3);
await p.locator('[data-scene="undo"]').click();
assert.equal(await p.locator('.xp-choices [aria-pressed="true"]').count(), 2);
await p.evaluate(() => (location.hash = "#/ders/16/01/01"));
await p.waitForSelector(".histWheels", { timeout: 12000 });
assert.equal(await p.locator("h1").textContent(), "Pascaline");
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: "/tmp/desktop.png" });
await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
assert.deepEqual(
  await p.evaluate(async () =>
    (await axe.run()).violations.map((x) => [x.id, x.nodes[0].target]),
  ),
  [],
);
await p.setViewportSize({ width: 390, height: 844 });
await p.screenshot({ path: "/tmp/mobile.png", fullPage: true });
const click = (a) =>
  p
    .locator('[data-a="' + a + '"]')
    .first()
    .click({ timeout: 3500 });
const historyAction = (a) => p.locator('[data-history="' + a + '"]').click();
await click("jump");
for (const expected of [90, 0, 100]) {
  await historyAction("step");
  assert.equal(
    await p.locator(".histReadout b").first().innerText(),
    String(expected),
  );
}
await historyAction("undo");
assert.equal(await p.locator(".histReadout b").first().innerText(), "0");
await click("read");
await p.locator(".term-link").first().click();
assert.equal(
  await p.locator(".bilingual [lang=en]").innerText(),
  "Carry propagation",
);
await click("close");
await click("map");
await p.locator("[data-part='4']").click();
assert.match(await p.locator("#mapdetail").innerText(), /dokuzuncu/);
await click("close");
await click("history");
await p.locator("dialog [data-a=machines]").click();
await p.locator("#recordCount").press("ArrowRight");
assert.match(await p.locator("#capacity").innerText(), /1 sayı sığmadı/);
await click("close");
await click("next");
await click("read");
await p.waitForSelector('h1:text("Mekanik elde taşıma")');
await p.evaluate(() => (location.hash = "#/ders/16/02/01"));
await p.waitForSelector(".histGrid");
const hole = p.locator("[data-history=hole-0-0]");
await hole.click();
await historyAction("own");
await historyAction("example");
await historyAction("restore");
assert.equal(await hole.getAttribute("aria-pressed"), "true");
await p.evaluate(() => (location.hash = "#/ders/01/01/03"));
await p.waitForSelector(".cells");
assert.equal(await p.locator("h1").textContent(), "Turing’in kâğıt makinesi");
await click("next");
await click("read");
await p.waitForSelector('h1:text("Durum ve algoritma")');
await click("next");
await p.waitForSelector(".xp-page");
assert.match(p.url(), /ders\/20\/01\/02$/);
await click("next");
await p.waitForURL(/ders\/21\/01\/01$/);
await click("next");
await p.waitForSelector(".switches");
await click("lessons");
await click("technical");
await click("close");
assert.equal(await p.locator("[data-a=prev]").isDisabled(), true);
await p.reload();
await p.waitForSelector(".switches");
assert.equal(await p.locator("[data-a=prev]").isDisabled(), true);
await click("lessons");
await click("historical");
await click("close");
await click("flip:0");
assert.equal(await p.locator(".readout b").nth(1).innerText(), "43");
await p.reload();
if (process.env.URL) {
  await p.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await p.context().setOffline(true);
  await p.reload();
}
await p.waitForSelector(".switches");
assert.equal(await p.locator(".readout b").nth(1).innerText(), "43");
await click("next");
await click("read");
await p.waitForSelector('h1:text("Bilgisayar ne hesaplar?")');
await click("labs");
await p.locator('[href="#/laboratuvar/cpu"]').click();
await p.waitForSelector(".cm-editor");
await click("play");
await p.waitForSelector('p:text("Çıkış › 8")', { timeout: 6000 });
await click("lessons");
const links = await p
  .locator("dialog a.row")
  .evaluateAll((nodes) => nodes.map((n) => n.hash));
assert.equal(links.length, 489);
assert.equal(new Set(links).size, 489);
await click("close");
for (const hash of links) {
  await p.evaluate((h) => {
    location.hash = h;
  }, hash);
  await p.waitForFunction(
    (h) => document.querySelector("header a.brand").hash === h,
    hash,
  );
  await p.waitForSelector("#visual, #result");
  assert.equal(
    await p.getByRole("heading", { name: "Girdiyi düzenle" }).count(),
    0,
    hash,
  );
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    hash,
  );
}
console.log("İki panelde açılan ders sayısı", links.length);
await p.locator("#end").click();
assert.match(await p.locator("#result pre").innerText(), /8 Merhaba Dünya!/);
await p.setViewportSize({ width: 1280, height: 800 });
const resizer = p.locator("#resizer");
const before = Number(await resizer.getAttribute("aria-valuenow"));
await resizer.press("ArrowRight");
assert.equal(Number(await resizer.getAttribute("aria-valuenow")), before + 20);
await click("guides-final");
const finalProject = p.locator('dialog [data-project="14"]');
await finalProject.locator("[data-run]").click();
assert.equal(
  (await finalProject.locator('[data-bits="8"] pre').innerText()).trim(),
  "0",
);
assert.equal(
  (await finalProject.locator('[data-bits="32"] pre').innerText()).trim(),
  "256",
);
await finalProject.locator("[data-terminal]").click();
for (const cmd of [
  "atlasc proje15.at",
  "başlat proje15",
  "ps",
  "bellek",
  "bloklar",
  "adım",
  "sürdür",
]) {
  await p.getByRole("button", { name: cmd, exact: true }).click();
}
await p.waitForFunction(() =>
  document.querySelector(".xterm")?.textContent.includes("256"),
);
await p.evaluate((h) => (location.hash = h), links.at(-1));
await p.waitForSelector("#end");
await p.locator("#end").click();
await p.screenshot({ path: "/tmp/final.png" });
await click("search");
await p.locator("#query").fill("COBOL kayıtları");
await p.locator("#results a").first().click();
await p.waitForSelector('h1:text("COBOL kayıtları")');
await p.locator("#end").click();
assert.equal(await p.locator("#result pre").innerText(), "123,45 TL");
await click("computer");
await p.waitForSelector(".xterm");
await p.getByRole("button", { name: "atlasc merhaba.at", exact: true }).click();
await p.getByRole("button", { name: "./merhaba", exact: true }).click();
await p.waitForFunction(() =>
  document.querySelector(".xterm")?.textContent.includes("11 Merhaba Dünya!"),
);
await p.screenshot({ path: "/tmp/computer.png" });
assert.match(await p.locator(".xterm").textContent(), /11 Merhaba Dünya!/);
await p.evaluate(() => (location.hash = "#/ders/08/01/01"));
await p.locator("#source").fill("print(9 + 2)");
await p.locator("#end").click();
assert.equal((await p.locator("#result pre").innerText()).trim(), "11");
await click("notes");
await p.locator("dialog textarea").fill("Birinci not");
await click("close");
await p.reload();
await click("notes");
assert.equal(await p.locator("dialog textarea").inputValue(), "Birinci not");
await click("close");
assert.equal(await p.locator("#source").inputValue(), "print(9 + 2)");
await click("library");
await p.locator("#lookup").fill("ACK (");
assert.equal(await p.locator("#entries details").count(), 2);
await click("close");
await p.locator("#transfer").click();
await p.getByRole("button", { name: "atlasc ders89.at", exact: true }).click();
await p.getByRole("button", { name: "./ders89", exact: true }).click();
await p.waitForFunction(() =>
  document.querySelector(".xterm")?.textContent.includes("11"),
);
await p.evaluate(() => (location.hash = "#/ders/01/05/04"));
await click("op:Devre");
await click("wire:adder");
assert.equal(await p.locator(".connections").count(), 9);
await p.reload();
await click("op:Devre");
assert.equal(await p.locator(".connections").count(), 9);
await click("projects");
await p.locator("dialog [data-a=guides]").click();
assert.equal(await p.locator("dialog details").count(), 15);
await click("close");
await click("projects");
await click("versions");
await click("checkpoint");
await p.waitForSelector('dialog [data-a^="recover:"]');
await p.locator('dialog [data-a^="recover:"]').first().click();
await p.waitForSelector("dialog", { state: "hidden" });
await click("projects");
const download = p.waitForEvent("download");
await click("export");
const f = await download;
assert.equal(f.suggestedFilename(), "atlasia.json");
const imported = await f.path();
p.once("dialog", (d) => d.accept());
const chooser = p.waitForEvent("filechooser");
await click("import");
await (await chooser).setFiles(imported);
await p.waitForSelector("dialog", { state: "hidden" });
// Legacy v1 backups do not contain project drafts, historical lesson data or snapshots.
const old = await p.evaluate(async () => {
  const db = await new Promise((ok) => {
    const req = indexedDB.open("atlasia-os", 1);
    req.onsuccess = () => ok(req.result);
  });
  return await new Promise((ok) => {
    const req = db.transaction("projects").objectStore("projects").get("work");
    req.onsuccess = () => ok(req.result);
  });
});
delete old.drafts;
delete old.variants;
old.last = 88;
old.bookmarks = [0, 88];
old.notes = { 88: "Kayıt <özel> & Çığ" };
old.programs = { 88: "print(9 + 2)" };
old.disk = { "eski.at": "print(7)" };
old.values = { 0: [73] };
await click("projects");
p.once("dialog", (d) => d.accept());
const legacy = p.waitForEvent("filechooser");
await click("import");
await (
  await legacy
).setFiles({
  name: "eski.json",
  mimeType: "application/json",
  buffer: Buffer.from(JSON.stringify(old)),
});
await p.waitForSelector("dialog", { state: "hidden" });
await p.reload();
await p.waitForSelector("#source");
assert.match(p.url(), /ders\/08\/01\/01$/);
assert.equal(await p.locator("#source").inputValue(), "print(9 + 2)");
assert.equal(
  await p.locator("[data-a=mark]").getAttribute("aria-pressed"),
  "true",
);
await click("notes");
assert.equal(
  await p.locator("dialog textarea").inputValue(),
  "Kayıt <özel> & Çığ",
);
await click("close");
await p.evaluate(() => (location.hash = "#/ders/01/01/01"));
await p.waitForSelector(".switches");
assert.equal(await p.locator(".readout b").nth(1).innerText(), "73");
await click("library");
await click("study:0");
assert.equal(await p.locator("dialog .study-jump").count(), 19);
await p.locator('dialog [data-a="study:0:0"]').click();
assert.match(await p.locator(".study-page").innerText(), /stokAdedi/);
for (let i = 1; i <= 4; i++) await click("study:0:0:" + i);
assert.ok(await p.locator(".study-page a").count());
await click("close");
assert.equal(errors.length, 0);
console.log(
  "Pascaline, kart, sözlük, Atlas-8/32, terminal, eski bağlantılar ve kayıt v1 denetlendi.",
);
await browser.close();
