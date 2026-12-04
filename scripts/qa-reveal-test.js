/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const errs = [];
  p.on("console", (m) => {
    if (m.type() === "error") errs.push(m.text());
  });
  p.on("pageerror", (e) => errs.push(String(e)));

  await p.goto("http://localhost:3000/eventos", { waitUntil: "networkidle" });
  await p.waitForTimeout(2200);
  const before = await p.evaluate(() => {
    const d = document.querySelector("[data-cascade]");
    return {
      hasReveal: document.documentElement.classList.contains("has-reveal"),
      ready: document.documentElement.dataset.revealReady,
      opacity: getComputedStyle(d).opacity,
      visible: d.classList.contains("is-visible"),
    };
  });

  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(2200);
  const after = await p.evaluate(() => {
    const d = document.querySelector("[data-cascade]");
    return {
      opacity: getComputedStyle(d).opacity,
      visible: d.classList.contains("is-visible"),
      childOpacity: getComputedStyle(d.children[0]).opacity,
    };
  });
  await p.screenshot({ path: "scripts/qa/reveal-eventos-bottom.png" });

  await p.click('a[href="/sobre"]');
  await p.waitForTimeout(600);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(2200);
  const spa = await p.evaluate(() => {
    const els = [...document.querySelectorAll("[data-reveal]")];
    return {
      count: els.length,
      allVisible: els.every((e) => e.classList.contains("is-visible")),
      url: location.pathname,
    };
  });
  await p.screenshot({ path: "scripts/qa/reveal-sobre.png" });

  console.log(JSON.stringify({ before, after, spa, errs }, null, 2));
  await b.close();
})();
