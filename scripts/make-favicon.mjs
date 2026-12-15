// Builds public/favicon.ico (16/32/48/64) and logo192/512 PNGs from public/logo.svg.  Run: npm run favicon
import sharp from "sharp";
import fs from "node:fs";

const svg = fs.readFileSync("public/logo.svg");
const png = (n) => sharp(svg, { density: 384 }).resize(n, n).png().toBuffer();

const sizes = [16, 32, 48, 64];
const images = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6);
head.writeUInt16LE(1, 2); // type: icon
head.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = Buffer.concat(
  sizes.map((s, i) => {
    const e = Buffer.alloc(16);
    e[0] = s; e[1] = s;
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(images[i].length, 8); e.writeUInt32LE(offset, 12);
    offset += images[i].length;
    return e;
  })
);
fs.writeFileSync("public/favicon.ico", Buffer.concat([head, dir, ...images]));
fs.writeFileSync("public/logo192.png", await png(192));
fs.writeFileSync("public/logo512.png", await png(512));
console.log("favicon.ico + logo192.png + logo512.png written");
