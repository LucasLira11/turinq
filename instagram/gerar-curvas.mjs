// Gera as texturas de curvas de nível (SVG) das peças do Instagram, como o relevo do ato 3
// do site. A faixa panorâmica (5 × 1080 px) é o fundo contínuo do carrossel: cada slide
// mostra um pedaço, e o desenho "atravessa" de um para o outro ao arrastar.
//
// Uso: node instagram/gerar-curvas.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { contours } from "d3-contour";
import { geoIdentity, geoPath } from "d3-geo";

const OUT = new URL("./assets/svg/", import.meta.url);
mkdirSync(OUT, { recursive: true });

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ruído de valor suave (interpolação cúbica numa grade aleatória), somado em 3 oitavas.
function noiseField(w, h, seed, cell) {
  const rand = mulberry32(seed);
  const octaves = [
    [cell, 1],
    [cell / 2, 0.45],
    [cell / 4, 0.18],
  ].map(([size, amp]) => {
    const gw = Math.ceil(w / size) + 2;
    const gh = Math.ceil(h / size) + 2;
    const g = Float32Array.from({ length: gw * gh }, rand);
    return { size, amp, gw, g };
  });
  const s = (t) => t * t * (3 - 2 * t);
  const values = new Float64Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let v = 0;
      for (const o of octaves) {
        const fx = x / o.size;
        const fy = y / o.size;
        const ix = Math.floor(fx);
        const iy = Math.floor(fy);
        const tx = s(fx - ix);
        const ty = s(fy - iy);
        const at = (i, j) => o.g[j * o.gw + i];
        const top = at(ix, iy) * (1 - tx) + at(ix + 1, iy) * tx;
        const bot = at(ix, iy + 1) * (1 - tx) + at(ix + 1, iy + 1) * tx;
        v += o.amp * (top * (1 - ty) + bot * ty);
      }
      values[y * w + x] = v;
    }
  let min = Infinity;
  let max = -Infinity;
  for (const v of values) {
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
  return values.map((v) => (v - min) / (max - min));
}

function write(name, width, height, seed, cell, levels) {
  const k = 4; // o campo é calculado em 1/4 da resolução e escalado
  const w = Math.round(width / k);
  const h = Math.round(height / k);
  const field = noiseField(w, h, seed, cell / k);
  const thresholds = Array.from({ length: levels }, (_, i) => 0.04 + (0.92 * i) / (levels - 1));
  const path = geoPath(geoIdentity().scale(k));
  const rings = contours().size([w, h]).smooth(true).thresholds(thresholds)(field);
  // A cada 5 curvas, uma "mestra" mais marcada, como num mapa topográfico.
  const body = rings
    .map((c, i) => `<path d="${path(c)}" stroke-width="${i % 5 === 0 ? 2.2 : 1}" stroke-opacity="${i % 5 === 0 ? 1 : 0.7}"/>`)
    .join("\n");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" fill="none" stroke="#7FD1C7" stroke-linejoin="round">\n${body}\n</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, OUT), svg);
  console.log(name, `${(svg.length / 1024).toFixed(0)} KB`);
}

write("curvas-quadro", 1080, 1350, 7, 520, 24);
write("curvas-story", 1080, 1920, 11, 600, 28);
write("curvas-panorama", 5400, 1350, 3, 560, 24);
