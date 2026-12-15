import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));
page.setDefaultTimeout(6000);
const url = process.env.URL || "http://127.0.0.1:5173/Atlasia-OS/";
const fit = async (locator) =>
  assert.equal(
    await locator.evaluate(
      (el) => el.clientHeight > 0 && el.scrollWidth <= el.clientWidth + 1,
    ),
    true,
  );
const layout = () =>
  page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
      ),
  );
try {
  await page.goto(url + "#/laboratuvar/cpu");
  const cm = page.locator("#editor .cm-content");
  const tools = page.locator(".code-nav select");
  const range = page.locator("#editor [data-range]");
  const code = Array.from({ length: 500 }, (_, i) =>
    [333, 355].includes(i)
      ? "HATA R4"
      : i === 441
        ? "son: HALT"
        : "NOP ; örnek " + (i + 1),
  ).join("\n");
  const replace = async (text) => {
    await page.keyboard.press("Control+a");
    await page.keyboard.insertText(text);
    await layout();
  };
  const goto = async (value) => {
    await range.click();
    const goto = page.locator(".code-find input");
    await goto.fill(value);
    await goto.press("Enter");
    await layout();
  };
  await cm.click();
  const initial = await cm.innerText();
  await replace(code);
  await tools.selectOption("error");
  await layout();
  assert.match(await range.innerText(), /^334/);
  await page.keyboard.press("F8");
  await layout();
  assert.match(await range.innerText(), /^356/);
  await goto("son");
  assert.match(await range.innerText(), /^442/);
  await page.locator("#editor [data-last]").click();
  await layout();
  assert.doesNotMatch(await range.innerText(), /^442/);
  await page.locator("#editor [data-first]").click();
  await layout();
  assert.match(await range.innerText(), /^442/);
  await tools.selectOption("undo");
  await layout();
  assert.equal(await cm.innerText(), initial);
  await tools.selectOption("redo");
  await goto("27");
  assert.match(await range.innerText(), /^27/);
  await replace("JMP son\n" + "NOP\n".repeat(120) + "son: HALT");
  await goto("1");
  await page.locator('[data-a="step"]').first().click();
  await layout();
  assert.match(await range.innerText(), /122 \/ 122/);
  await goto("1");
  const ime = await page.context().newCDPSession(page);
  await replace("NOP ; ");
  await ime.send("Input.imeSetComposition", {
    text: "Şğü",
    selectionStart: 3,
    selectionEnd: 3,
  });
  await ime.send("Input.insertText", { text: "Şğüİ" });
  await layout();
  assert.match(await cm.innerText(), /Şğüİ/);
  await replace("NOP ; " + "ĞüişÇÖ ".repeat(850) + "\nHALT");
  await page.setViewportSize({ width: 320, height: 640 });
  await layout();
  await fit(page.locator(".cm-scroller"));
  await goto("1");
  await page.locator("#editor [data-last]").click();
  await layout();
  assert.ok(
    await page.locator(".cm-scroller").evaluate((el) => el.scrollTop > 0),
  );

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(url + "#/bilgisayarim");
  const input = page.locator("#atlas-command"),
    output = page.locator("#terminal-stage .xterm");
  const run = async (cmd) => {
    await input.fill(cmd);
    await input.press("Enter");
  };
  await input.waitFor();
  await page.evaluate(() => document.fonts.ready);
  await layout();
  for (const cmd of ["atlasc merhaba.at", "./merhaba"])
    await page.getByRole("button", { name: cmd, exact: true }).click();
  assert.match(await output.innerText(), /11 Merhaba Dünya!/);
  const items = Array.from(
    { length: 500 },
    (_, i) => "Ş" + String(i + 1).padStart(3, "0"),
  );
  await run("yaz uzun.at " + items.join(";"));
  await run("cat uzun.at");
  const read = async () => (await output.textContent()).match(/Ş\d{3}/g) ?? [];
  const got = await read();
  const next = page.locator(".term-pages [data-next]");
  while ((await next.isEnabled()) && got.length <= 500) {
    await next.click();
    got.push(...(await read()));
  }
  assert.deepEqual(got, items);
  await input.fill("Türkçe Ğış");
  await input.press("ArrowUp");
  assert.equal(await input.inputValue(), "cat uzun.at");
  await input.press("ArrowDown");
  assert.equal(await input.inputValue(), "Türkçe Ğış");
  await input.press("PageUp");
  const seen = await output.innerText(),
    anchor = (await read())[0];
  await page.getByRole("button", { name: "help", exact: true }).click();
  assert.equal(await output.innerText(), seen);
  await page.evaluate(() =>
    document.documentElement.style.setProperty("--size", "32px"),
  );
  for (const [width, height] of [
    [320, 560],
    [640, 320],
    [1280, 800],
  ]) {
    await page.setViewportSize({ width, height });
    await layout();
    await fit(output);
    assert.ok(
      await output.evaluate(
        (node) => node.scrollHeight <= node.clientHeight + 1,
      ),
    );
    assert.ok((await read()).includes(anchor));
    assert.equal(await input.inputValue(), "Türkçe Ğış");
  }
  await page.locator(".term-pages [data-tail]").click();
  assert.match(await output.innerText(), /\$ help/);
  await run("clear");
  assert.match(await output.innerText(), /Ekran temizlendi/);
  assert.equal(
    await page.locator(".term-pages [data-prev]").isDisabled(),
    true,
  );
  assert.deepEqual(errors, []);
  console.log(
    "500 kod satırı ve çıktı kaydı, hata, etiket, yürütme, geri alma, arşiv ve taslak doğrulandı.",
  );
} finally {
  await browser.close();
}
