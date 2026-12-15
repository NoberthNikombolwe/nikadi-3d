// Compresses wedding invitation images.
//   Put full-size originals (png/jpg/webp) in  originals/wedding/  named 01-name.png, 02-name.png ...
//   Run:  npm run images
// Output (used by the site):  src/assets/ecards/wedding/<name>.webp  and .../thumbs/ + .../hero/
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "originals/wedding";
const OUT = "src/assets/ecards/wedding";
const THUMBS = path.join(OUT, "thumbs");
const HERO = path.join(OUT, "hero"); // medium size, used by the hero cards
await mkdir(THUMBS, { recursive: true });
await mkdir(HERO, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
let before = 0, after = 0;
for (const f of files) {
  const name = path.parse(f).name;
  const input = path.join(SRC, f);
  const big = path.join(OUT, `${name}.webp`);
  await sharp(input).resize({ width: 900, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(big);
  await sharp(input).resize({ width: 440 }).webp({ quality: 76 }).toFile(path.join(HERO, `${name}.webp`));
  await sharp(input).resize({ width: 96 }).webp({ quality: 70 }).toFile(path.join(THUMBS, `${name}.webp`));
  const [a, b] = [(await stat(input)).size, (await stat(big)).size];
  before += a; after += b;
  console.log(`${f.padEnd(28)} ${(a / 1024).toFixed(0).padStart(6)} kB -> ${(b / 1024).toFixed(0).padStart(5)} kB`);
}
console.log(`total ${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB`);
