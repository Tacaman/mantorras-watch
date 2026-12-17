// Turns the photos in photo/ into the images the round Active 2 needs.
// Photos are shown in name order; tapping the watch moves to the next one.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SCREENS = { round: [466, 466] };
const PLACEHOLDER = "placeholder.png";

// The watch has limited room for apps, so keep the number of photos sensible.
const MAX_PHOTOS = 20;

const found = fs
  .readdirSync("photo")
  .filter((f) => /\.(jpe?g|png|webp|avif|gif|tiff?)$/i.test(f) && f !== PLACEHOLDER)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (found.length > MAX_PHOTOS) {
  throw new Error(`Keep at most ${MAX_PHOTOS} photos in photo/ (found ${found.length})`);
}
const sources = (found.length ? found : [PLACEHOLDER]).map((f) => path.join("photo", f));
console.log(`Using ${sources.join(", ")}`);

const fit = (source, w, h) =>
  sharp(source).rotate().resize(w, h, { fit: "cover", position: "attention" }).flatten({ background: "#000" });

for (const [target, [w, h]] of Object.entries(SCREENS)) {
  const dir = `assets/${target}`;
  fs.mkdirSync(dir, { recursive: true });
  for (const [i, source] of sources.entries()) {
    await fit(source, w, h).png().toFile(`${dir}/picture${i}.png`);
  }

  const size = 248;
  const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="124" cy="124" r="124"/></svg>`);
  const square = await fit(sources[0], size, size).png().toBuffer();
  await sharp(square).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toFile(`${dir}/icon.png`);
}

fs.writeFileSync("page/photos.js", `export const PHOTO_COUNT = ${sources.length};\n`);

// Each build gets a higher version, so the watch accepts it as an update.
const build = Number(process.env.GITHUB_RUN_NUMBER ?? 1);
const app = JSON.parse(fs.readFileSync("app.json", "utf8"));
app.app.version = { code: build, name: `1.0.${build}` };
fs.writeFileSync("app.json", JSON.stringify(app, null, 2) + "\n");
