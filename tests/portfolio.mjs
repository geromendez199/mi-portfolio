import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [390, 320, 820, 1440]) {
    const p = await b.newPage({
      viewport: { width, height: 940 },
      permissions: ["clipboard-read", "clipboard-write"],
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(12000);
    p.on("pageerror", console.error);
    await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const cards = p.locator("button.card");
    for (const [i, n] of [8, 4, 3, 1, 1, 2, 8].entries()) {
      await p
        .locator(".filters button")
        .nth(i % 6)
        .click();
      assert.equal(await cards.count(), n);
      if (i === 1)
        assert.equal(
          await cards.filter({ hasText: "Hipermascota Rafaela" }).count(),
          1,
        );
      if (i === 3) assert.match(await cards.innerText(), /Rafaela Tech/);
      if (i === 4)
        assert.match(await cards.innerText(), /Tuki.*pádel, tenis y fútbol 5/s);
    }
    for (let j = 0; j < 8; j++) {
      await cards.nth(j).scrollIntoViewIfNeeded();
      await cards
        .nth(j)
        .locator("img")
        .evaluate((img) => img.decode());
      await cards.nth(j).click();
      await p.locator("dialog a").waitFor();
      assert.match(await p.locator("dialog a").getAttribute("href"), /^https:/);
      await p.keyboard.press("Escape");
    }
    await p.locator(".theme").click();
    await p.reload({ waitUntil: "networkidle" });
    assert(await p.locator("html.light").count());
    if (width < 800) await p.locator(".menu").click();
    await p.getByText("Contacto", { exact: true }).click();
    await p.getByLabel("Copiar email").click();
    await p.getByText("Copiado").waitFor();
    assert.equal(
      await p.evaluate(() => navigator.clipboard.readText()),
      "geromendez199@gmail.com",
    );
    const [dl] = await Promise.all([
      p.waitForEvent("download"),
      p.locator("[download]").click(),
    ]);
    assert.equal(await dl.failure(), null);
    console.log(width, "OK");
  }
} finally {
  await b.close();
}
