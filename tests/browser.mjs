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
await p.waitForSelector(".cells", { timeout: 7000 });
assert.equal(await p.locator("h1").textContent(), "Turing’in kâğıt makinesi");
assert.equal(await p.locator("[data-a=prev]").isDisabled(), true);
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
await click("next");
await p.waitForSelector('h1:text("Durum ve algoritma")');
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
assert.equal(links.length, 360);
assert.equal(new Set(links).size, 360);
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
await p.locator("#end").click();
assert.match(await p.locator("#result pre").innerText(), /8 Merhaba Dünya!/);
await p.setViewportSize({ width: 1280, height: 800 });
await p.screenshot({ path: "/tmp/final.png" });
await click("search");
await p.locator("#query").fill("COBOL");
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
assert.equal(errors.length, 0);
await browser.close();
