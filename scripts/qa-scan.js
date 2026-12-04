/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const path = require("path");

async function scanPage(page, fileUrl) {
  await page.goto(fileUrl, { waitUntil: "load" });
  return page.evaluate(async () => {
    const img = document.querySelector("img");
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const { data: d, width: W, height: H } = ctx.getImageData(
      0,
      0,
      c.width,
      c.height,
    );
    const px = (x, y) => {
      const i = (y * W + x) * 4;
      return [d[i], d[i + 1], d[i + 2]];
    };
    const isGold = ([r, g, b]) => r > 150 && g > 100 && b < 110 && r > b + 60;
    const isWhite = ([r, g, b]) => r > 190 && g > 190 && b > 190;

    // Bandas: contagens por linha em faixas de x
    const bands = (test, x0, x1, min) => {
      const rows = [];
      for (let y = 0; y < H; y++) {
        let n = 0;
        for (let x = x0; x < x1; x += 2) if (test(px(x, y))) n++;
        rows.push(n >= min);
      }
      const out = [];
      let s = -1;
      for (let y = 0; y <= H; y++) {
        const on = y < H && rows[y];
        if (on && s < 0) s = y;
        if (!on && s >= 0) {
          if (y - s >= 3) out.push([s, y - 1]);
          s = -1;
        }
      }
      return out;
    };

    // Card de evento: coluna x=1100, tons de cinza-escuro de card (9..60) sobre bg 5
    const cardBand = (() => {
      let s = -1;
      const out = [];
      for (let y = 480; y < Math.min(H, 940); y++) {
        const [r] = px(1100, y);
        const on = r >= 8 && r <= 70;
        if (on && s < 0) s = y;
        if (!on && s >= 0) {
          if (y - s >= 20) out.push([s, y - 1]);
          s = -1;
        }
      }
      return out;
    })();

    return {
      size: [W, H],
      goldLeft: bands(isGold, 80, 900, 8),
      whiteLeft: bands(isWhite, 95, 720, 12),
      cardAt1100: cardBand,
    };
  });
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();

  const ref = await scanPage(
    p,
    "file:///" +
      path.resolve("UI Landing Page.png").replace(/\\/g, "/").replace(/ /g, "%20"),
  );

  // Screenshot atual completo com reveal garantido
  const p2 = await b.newPage({ viewport: { width: 1672, height: 941 } });
  await p2.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p2.waitForFunction(
    () => document.documentElement.dataset.revealReady === "1",
    null,
    { timeout: 10000 },
  );
  await p2.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await p2.waitForTimeout(2000);
  await p2.evaluate(() => window.scrollTo(0, 0));
  await p2.waitForTimeout(500);
  await p2.screenshot({
    path: "scripts/qa/measure-current.png",
    fullPage: true,
  });

  const cur = await scanPage(
    p,
    "file:///" +
      path
        .resolve("scripts/qa/measure-current.png")
        .replace(/\\/g, "/")
        .replace(/ /g, "%20"),
  );

  console.log(JSON.stringify({ ref, cur }, null, 2));
  await b.close();
})();
