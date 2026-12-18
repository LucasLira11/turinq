// Exporta o monograma e o "turinq" do site (components/brand) como SVG para as peças.
// Uso: node --experimental-strip-types instagram/gerar-logos.mjs
import { writeFileSync } from "node:fs";
import { MONOGRAM } from "../components/brand/monogram-data.ts";
import { WORDMARK } from "../components/brand/wordmark-data.ts";

const out = (name, svg) => writeFileSync(new URL(`./assets/svg/${name}.svg`, import.meta.url), svg);
const head = (w, h) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">`;

out("monograma", `${head(MONOGRAM.width, MONOGRAM.height)}<path d="${MONOGRAM.d}" fill-rule="${MONOGRAM.fillRule}" fill="#000"/></svg>\n`);

const last = WORDMARK.letters[WORDMARK.letters.length - 1];
const width = last.x + last.width;
const letters = WORDMARK.letters
  .map((l) => `<path transform="translate(${l.x} 0)" d="${l.d}" fill-rule="${WORDMARK.fillRule}"/>`)
  .join("");
out("wordmark", `${head(width, WORDMARK.height)}<g fill="#000">${letters}</g></svg>\n`);
console.log("ok", width, WORDMARK.height);
