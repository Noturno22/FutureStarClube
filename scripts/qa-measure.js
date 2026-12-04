/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1672, height: 941 } });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.evaluate(async () => {
    await Promise.race([
      document.fonts.ready,
      new Promise((r) => setTimeout(r, 3000)),
    ]);
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
  await p.waitForTimeout(1800);

  const m = await p.evaluate(() => {
    const r = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return {
        top: Math.round(b.top + scrollY),
        bottom: Math.round(b.bottom + scrollY),
        h: Math.round(b.height),
      };
    };
    const qs = document.querySelectorAll("section")[1]; // Quem Somos
    return {
      scrollH: document.documentElement.scrollHeight,
      hero: r("section"),
      valuesBar: r("[data-reveal][class*='rounded-2xl']"),
      eventCard: r("article.card-dark"),
      quemLabel: r("section:nth-of-type(3) .label-gold"),
      qsSection: qs ? { top: Math.round(qs.getBoundingClientRect().top + scrollY) } : null,
      qsH2: r("section:nth-of-type(3) h2"),
      qsP: r("section:nth-of-type(3) h2 + p"),
      qsBtn: r("section:nth-of-type(3) a.btn-gold"),
      qsCards: r("section:nth-of-type(3) article:first-child"),
      footer: r("footer"),
      footerInner: r("footer [class*='bg-ink']"),
    };
  });
  console.log(JSON.stringify(m, null, 2));
  await p.screenshot({ path: "scripts/qa/measure-current.png", fullPage: true });
  await b.close();
})();
