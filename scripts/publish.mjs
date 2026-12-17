// Takes the installable watch package out of the built .zab.
import fs from "node:fs";
import JSZip from "jszip";

const zabs = fs.readdirSync("dist").filter((f) => f.endsWith(".zab"));
if (zabs.length !== 1) throw new Error(`Expected one .zab in dist/, found ${zabs.length}`);
const zab = await JSZip.loadAsync(fs.readFileSync(`dist/${zabs[0]}`));
const packages = Object.keys(zab.files).filter((f) => f.endsWith(".zpk"));
if (packages.length !== 1) throw new Error(`Expected one watch package, found ${packages.length}`);

fs.mkdirSync("release", { recursive: true });
fs.writeFileSync("release/mantorras-round.zip", await zab.file(packages[0]).async("nodebuffer"));
