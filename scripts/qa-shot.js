/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const path = require("path");

async function ready(page) {
  // Espera o Reveal montar (data-reveal-ready) antes de scrollar — evita
  // corrida com a hidratação (footer sem revelar no screenshot).
  await page
    .waitForFunction(
      () => document.documentElement.dataset.revealReady === "1",
      null,
      { timeout: 6000 },
    )
    .catch(() => {});
  await page.evaluate(async () => {
    const withTimeout = (p, ms) =>
      Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
    await withTimeout(document.fonts.ready, 3000);
    // scroll-behavior: smooth faz o scroll programático nunca alcançar as
    // secções baixas — desliga durante a passagem e espera os reveals.
    const root = document.documentElement;
    const prevBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    for (let y = 0; y < root.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, root.scrollHeight);
    await withTimeout(
      (async () => {
        while (
          [...document.querySelectorAll("[data-reveal]")].some(
            (el) => !el.classList.contains("is-visible"),
          )
        ) {
          await new Promise((r) => setTimeout(r, 100));
        }
      })(),
      5000,
    );
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prevBehavior;
    await withTimeout(
      Promise.all([...document.images].map((i) => i.decode().catch(() => {}))),
      5000
    );
  });
  await page.waitForTimeout(1700);
}

(async () => {
  const out = path.join(__dirname, "qa");
  require("fs").mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();

  // Erros de consola (antes da navegação)
  const errors = [];
  const listen = (pg) =>
    pg.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

  // Desktop 1672x941 vs referência
  const desk = await browser.newPage({ viewport: { width: 1672, height: 941 } });
  listen(desk);
  await desk.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await ready(desk);
  await desk.screenshot({ path: path.join(out, "home-desktop.png") });
  await desk.screenshot({ path: path.join(out, "home-desktop-full.png"), fullPage: true });

  // Mobile 390x844
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
  listen(mob);
  await mob.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await ready(mob);
  await mob.screenshot({ path: path.join(out, "home-mobile.png") });
  await mob.screenshot({ path: path.join(out, "home-mobile-full.png"), fullPage: true });

  // Scroll horizontal check
  const overflow = await desk.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  const overflowM = await mob.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);

  // Páginas
  for (const p of ["/sobre", "/academia", "/eventos", "/galeria", "/donativos", "/contato", "/inscricao"]) {
    const pg = await browser.newPage({ viewport: { width: 1672, height: 941 } });
    listen(pg);
    await pg.goto(`http://localhost:3000${p}`, { waitUntil: "networkidle" });
    await ready(pg);
    await pg.screenshot({ path: path.join(out, `page${p.replace(/\//g, "-")}.png`) });
    await pg.close();
  }

  // Donativos mobile
  {
    const pg = await browser.newPage({ viewport: { width: 390, height: 844 } });
    listen(pg);
    await pg.goto("http://localhost:3000/donativos", { waitUntil: "networkidle" });
    await ready(pg);
    await pg.screenshot({ path: path.join(out, "page-donativos-mobile.png"), fullPage: true });
    const ov = await pg.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    await pg.close();
    if (ov) errors.push("overflow donativos mobile");
  }

  // Teste API
  const api = await desk.evaluate(async () => {
    const res = await fetch("/api/inscricoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nomeAtleta: "Teste QA",
        dataNascimento: "2015-05-10",
        sexo: "M",
        nomeEncarregado: "Encarregado Teste",
        telefone: "923123456",
        email: "",
        experiencia: "iniciante",
        posicao: "médio",
        observacoes: "teste",
      }),
    });
    return { status: res.status, body: await res.json() };
  });

  console.log(JSON.stringify({ overflowDesktop: overflow, overflowMobile: overflowM, api, errors }, null, 2));
  await browser.close();
})();
