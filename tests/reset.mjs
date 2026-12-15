import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await browser.newPage({
  viewport: { width: 1366, height: 850 },
  hasTouch: true,
});
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(8000);
const click = (action) => p.locator(`[data-a="${action}"]`).first().click();
const keep = p.locator("#keep-work");
const savedPage = () =>
  p.evaluate(() => localStorage.getItem("atlasia-page-v1:389"));
const start = "#/birlikte/388",
  second = "#/ders/18/01/02";
const selected = '.xp-choices [aria-pressed="true"]';
async function snapshot() {
  await click("projects");
  const file = p.waitForEvent("download");
  await click("export");
  await click("close");
  return JSON.parse(await readFile(await (await file).path(), "utf8"));
}
async function reset(all = false) {
  await click("settings");
  await click("reset-training");
  assert.ok(await keep.isChecked());
  if (all) await keep.uncheck();
  await click("confirm-reset");
  await p.waitForSelector("[data-a=undo-reset]");
  await p.waitForURL("**/" + start);
  assert.equal(await p.locator(selected).count(), 0);
  assert.equal(
    await p.locator("#playfield").getAttribute("data-picture"),
    "388-0",
  );
  assert.equal(await savedPage(), null);
  return p.locator("[data-a=undo-reset]").getAttribute("data-backup");
}
try {
  await p.goto(process.env.URL || "http://127.0.0.1:5173/Atlasia-OS/");
  await p.locator("[data-tiny=lab]").click({ timeout: 20000 });
  await p.waitForSelector(".xp-fig", { timeout: 20000 });
  const clean = { ...(await snapshot()), size: 19, width: 492 };
  const work = {
    bookmarks: [389],
    notes: { 389: "Önce şekil" },
    programs: { 359: "print(17)" },
    variants: { 359: "print(12)" },
    trails: { 388: { version: 1, moves: [], kept: [2] } },
    drafts: { 2: "Taş projesi" },
    disk: { ...clean.disk, "not.txt": "İz" },
  };
  const prior = {
    ...clean,
    ...work,
    last: 389,
    technical: true,
    programs: { ...work.programs, 360: "99,1" },
    values: { 0: [42] },
    trails: {
      388: { ...work.trails[388], moves: [0, 1] },
      389: { version: 1, moves: [2] },
    },
  };
  await p.waitForFunction(() => !localStorage.getItem("atlasia-os:pending:v1"));
  await p.evaluate((s) => {
    localStorage.setItem("atlasia-os:pending:v1", JSON.stringify(s));
    localStorage.setItem("atlasia-page-v1:389", "3.0");
  }, prior);
  await p.goto(new URL("./", p.url()).href);
  await p.waitForSelector(selected);
  await click("projects");
  await click("versions");
  await click("checkpoint");
  const key = await p
    .locator('[data-a^="recover:v:"]')
    .first()
    .getAttribute("data-a");
  await click("close");
  await click("settings");
  await click("reset-training");
  assert.ok(await keep.isChecked());
  await click("cancel-reset");
  await p.waitForSelector("dialog [data-a=reset-training]");
  await click("close");
  assert.deepEqual(await snapshot(), prior);
  assert.equal(await savedPage(), "3.0");

  // Simulate an abort after the backup was queued. Neither write should survive.
  await click("settings");
  await click("reset-training");
  await p.evaluate(() => {
    const add = IDBObjectStore.prototype.add;
    IDBObjectStore.prototype.add = function (...args) {
      const request = add.apply(this, args);
      request.onsuccess = () => this.transaction.abort();
      return request;
    };
  });
  await click("confirm-reset");
  await p.waitForSelector("dialog [data-a=export]");
  assert.match(await p.locator("#dialogtitle").innerText(), /sıfırlanamadı/);
  await p.reload();
  await p.waitForSelector(selected);
  assert.deepEqual(await snapshot(), prior);
  assert.equal(await savedPage(), "3.0");

  await reset();
  await click("undo-reset");
  await p.waitForURL("**/" + second);
  await p.reload();
  await p.waitForSelector(selected);
  assert.deepEqual(await snapshot(), prior);
  assert.equal(await savedPage(), "3.0");
  await reset();
  await p.reload();
  await p.locator("[data-tiny=lab]").click();
  await p.waitForSelector(".xp-fig");
  assert.deepEqual(await snapshot(), { ...clean, ...work });

  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator('[data-scene="step"]').tap();
  await p.waitForSelector(selected);
  const backup = await reset(true);
  assert.match(backup, /^reset:\d+$/);
  await p.reload();
  await p.locator("[data-tiny=lab]").click();
  await p.waitForSelector(".xp-fig");
  assert.deepEqual(await snapshot(), clean);
  await click("projects");
  await click("versions");
  await p.waitForSelector(`dialog [data-a="${key}"]`, { state: "attached" });
  await p.waitForSelector(`dialog [data-a="recover:${backup}"]`, {
    state: "attached",
  });
  await click("recover:" + backup);
  await p.waitForSelector(selected);
  await p.waitForSelector("dialog", { state: "hidden" });
  assert.deepEqual((await snapshot()).notes, work.notes);
  assert.deepEqual(errors, []);
  console.log(
    "Eğitimi başa al, iptal, geri yükleme ve mobil tam sıfırlama doğrulandı.",
  );
} finally {
  await browser.close();
}
