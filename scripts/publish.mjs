// Takes the installable watch package out of the built .zab.
import fs from "node:fs";
import JSZip from "jszip";

const zabs = fs.readdirSync("dist").filter((f) => f.endsWith(".zab"));
if (zabs.length !== 1) throw new Error(`Expected one .zab in dist/, found ${zabs.length}`);
const zab = await JSZip.loadAsync(fs.readFileSync(`dist/${zabs[0]}`));
const packages = Object.keys(zab.files).filter((f) => f.endsWith(".zpk"));
if (packages.length !== 1) throw new Error(`Expected one watch package, found ${packages.length}`);

const data = await zab.file(packages[0]).async("nodebuffer");

// Stop here if the Zepp app would refuse the package.
const zpk = await JSZip.loadAsync(data);
const device = await JSZip.loadAsync(await zpk.file("device.zip").async("nodebuffer"));
const { packageInfo } = JSON.parse(await device.file("app.json").async("string"));
console.log(packageInfo);
if (packageInfo.mode !== "preview") throw new Error(`Expected a preview package, got ${packageInfo.mode}`);

fs.mkdirSync("release", { recursive: true });
fs.writeFileSync("release/mantorras-round.zip", data);
