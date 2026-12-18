// Grava os quadros do Reels de bastidores a partir da home rodando em localhost:3100 (npx next start -p 3100).
// Uso: node instagram/gerar-reels.mjs 810 <pasta-dos-quadros>; depois o ffmpeg do README monta o MP4.
import { chromium } from "playwright";
const N = Number(process.argv[2] ?? 30), OUT = process.argv[3];
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
await p.goto("http://localhost:3100/", { waitUntil: "networkidle" });
await p.waitForTimeout(4000);
const max = 5880;
const hold0 = 30, hold1 = 30, move = N - hold0 - hold1;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const t = Math.min(1, Math.max(0, (i - hold0) / move));
  const y = Math.round(ease(t) * max);
  await p.evaluate((y) => new Promise((r) => { window.scrollTo(0, y); requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))); }), y);
  await p.screenshot({ path: `${OUT}/f${String(i).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92 });
}
console.log("max", max, "ms/frame", (Date.now() - t0) / N);
await b.close();
