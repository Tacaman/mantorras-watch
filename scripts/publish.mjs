// Unpacks the built app into one installable file per watch variant,
// makes an install QR code for each, and lists them in README.md.
import fs from "node:fs";
import JSZip from "jszip";
import QRCode from "qrcode";

const repo = process.env.GITHUB_REPOSITORY;
const version = process.env.GITHUB_RUN_NUMBER;
if (!repo || !version) throw new Error("GITHUB_REPOSITORY and GITHUB_RUN_NUMBER must be set");
const SQUARE = [10223873, 10223875];

const zabs = fs.readdirSync("dist").filter((f) => f.endsWith(".zab"));
if (zabs.length !== 1) throw new Error(`Expected one .zab in dist/, found ${zabs.length}`);
const zab = await JSZip.loadAsync(fs.readFileSync(`dist/${zabs[0]}`));

fs.rmSync("release", { recursive: true, force: true });
fs.rmSync("install", { recursive: true, force: true });
fs.mkdirSync("release");
fs.mkdirSync("install");

const variants = [];
for (const name of Object.keys(zab.files).filter((f) => f.endsWith(".zpk"))) {
  const data = await zab.file(name).async("nodebuffer");
  const zpk = await JSZip.loadAsync(data);
  const device = await JSZip.loadAsync(await zpk.file("device.zip").async("nodebuffer"));
  const manifest = JSON.parse(await device.file("app.json").async("string"));
  const sources = manifest.platforms.map((p) => Number(p.deviceSource));
  variants.push({ data, sources, shape: sources.some((s) => SQUARE.includes(s)) ? "square" : "round" });
}
if (!variants.length) throw new Error("The build contains no watch packages");
variants.sort((a, b) => a.shape.localeCompare(b.shape) || a.sources[0] - b.sources[0]);

let body = "";
const count = {};
for (const v of variants) {
  count[v.shape] = (count[v.shape] ?? 0) + 1;
  const total = variants.filter((o) => o.shape === v.shape).length;
  const suffix = total > 1 ? `-${"abcdef"[count[v.shape] - 1]}` : "";
  const id = `mantorras-${v.shape}${suffix}-v${version}`;
  fs.writeFileSync(`release/${id}.zip`, v.data);
  const url = `zpkd1://github.com/${repo}/releases/download/v${version}/${id}.zip`;
  await QRCode.toFile(`install/${id}.png`, url, { width: 800, margin: 4 });
  const title = v.shape === "round" ? "Round Active 2" : "Square Active 2";
  body += `### ${title}${suffix ? ` (${suffix.slice(1).toUpperCase()})` : ""}\n\n`;
  body += `<img src="install/${id}.png" width="300" alt="Install code, ${title}">\n\n`;
  body += `Device numbers: ${v.sources.join(", ")}\n\n`;
  console.log(id, v.sources.join(","), url);
}

const START = "<!-- install:start -->";
const END = "<!-- install:end -->";
const readme = fs.readFileSync("README.md", "utf8");
const [a, b] = [readme.indexOf(START), readme.indexOf(END)];
if (a < 0 || b < a) throw new Error("README.md is missing the install markers");
fs.writeFileSync(
  "README.md",
  `${readme.slice(0, a)}${START}\n\n**Version ${version}**\n\n${body}${readme.slice(b)}`,
);
