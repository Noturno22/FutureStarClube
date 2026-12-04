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
  const dataUrl = await p.evaluate(
    async ({ refUrl, curUrl }) => {
      const load = (u) =>
        new Promise((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = () => rej(new Error("load fail"));
          i.src = u;
        });
      const [ref, cur] = await Promise.all([load(refUrl), load(curUrl)]);
      const W = Math.max(ref.width, cur.width);
      const H = Math.max(ref.height, cur.height);
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
      const grab = (img) => {
        const t = document.createElement("canvas");
        t.width = W;
        t.height = H;
        const tc = t.getContext("2d");
        tc.drawImage(img, 0, 0);
        return tc.getImageData(0, 0, W, H);
      };
      const a = grab(ref);
      const bimg = grab(cur);
      const out = ctx.createImageData(W, H);
      for (let i = 0; i < out.data.length; i += 4) {
        const la = (a.data[i] + a.data[i + 1] + a.data[i + 2]) / 3;
        const lb = (bimg.data[i] + bimg.data[i + 1] + bimg.data[i + 2]) / 3;
        out.data[i] = la;
        out.data[i + 1] = lb;
        out.data[i + 2] = 0;
        out.data[i + 3] = 255;
      }
      ctx.putImageData(out, 0, 0);
      return c.toDataURL("image/png");
    },
    { refUrl, curUrl },
  );
  fs.writeFileSync(
    "scripts/qa/overlay-ref-vs-cur.png",
    Buffer.from(dataUrl.split(",")[1], "base64"),
  );
  console.log("ok");
  await b.close();
})();
