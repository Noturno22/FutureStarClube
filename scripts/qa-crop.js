/* eslint-disable @typescript-eslint/no-require-imports */
const { chromium } = require("playwright");
const fs = require("fs");

const toDataUrl = (p) =>
  "data:image/png;base64," + fs.readFileSync(p).toString("base64");

(async () => {
  const refUrl = toDataUrl("UI Landing Page.png");
  const curUrl = toDataUrl("scripts/qa/measure-current.png");
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto("about:blank");
  const out = await p.evaluate(
    async ({ refUrl, curUrl }) => {
      const load = (u) =>
        new Promise((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = () => rej(new Error("fail"));
          i.src = u;
        });
      const [ref, cur] = await Promise.all([load(refUrl), load(curUrl)]);
      const zones = [
        { name: "bar-card", x: 70, y: 470, w: 1560, h: 240 },
        { name: "quem", x: 70, y: 640, w: 1560, h: 300 },
      ];
      const results = {};
      for (const z of zones) {
        const c = document.createElement("canvas");
        c.width = z.w;
        c.height = z.h * 2 + 8;
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(ref, z.x, z.y, z.w, z.h, 0, 0, z.w, z.h);
        ctx.drawImage(cur, z.x, z.y, z.w, z.h, 0, z.h + 8, z.w, z.h);
        results[z.name] = c.toDataURL("image/png");
      }
      return results;
    },
    { refUrl, curUrl },
  );
  for (const [k, v] of Object.entries(out)) {
    fs.writeFileSync(
      `scripts/qa/cmp-${k}.png`,
      Buffer.from(v.split(",")[1], "base64"),
    );
  }
  console.log("ok");
  await b.close();
})();
