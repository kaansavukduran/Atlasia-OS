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
await p.waitForSelector(".switches", { timeout: 7000 });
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
assert.equal(errors.length, 0);
await browser.close();
