// Gera os PNGs do Instagram a partir de instagram/pecas.html (e da prévia do perfil em
// instagram/grade.html, que usa os PNGs gerados). Cada <article class="peca" data-nome="x">
// vira instagram/exportar/x.png no tamanho exato da peça.
//
// Uso: npm run instagram            (todas)
//      npm run instagram -- post-01 (só as que contêm "post-01" no nome)

import { createReadStream, existsSync, mkdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = fileURLToPath(new URL("./exportar/", import.meta.url));
const filtro = process.argv[2] ?? "";
const TYPES = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };

// Servidor local: as máscaras CSS do logo não carregam de file://.
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  const file = join(ROOT, path);
  if (!file.startsWith(ROOT) || !existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, ok));
const base = `http://localhost:${server.address().port}`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 2000 } });

async function render(file) {
  await page.goto(`${base}/instagram/${file}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const pecas = await page.locator("article.peca").all();
  for (const peca of pecas) {
    const nome = await peca.getAttribute("data-nome");
    if (filtro && !nome.includes(filtro)) continue;
    await peca.screenshot({ path: join(OUT, `${nome}.png`) });
    console.log("✓", nome);
  }
}

await render("pecas.html");
if (existsSync(join(ROOT, "instagram/grade.html"))) await render("grade.html");
await browser.close();
server.close();
