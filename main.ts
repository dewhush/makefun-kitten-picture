// Kitten picture entry: copies the kitten image beside this file to the judge output.
import { copyFileSync as copyFile, mkdirSync as ensureDir } from "node:fs";
import { join as joinPath } from "node:path";

const sourceImage = new URL("./entry.png", import.meta.url);
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

ensureDir(targetDir, { recursive: true });
copyFile(sourceImage, joinPath(targetDir, "entry.png"));
console.log("kitten picture copied to", joinPath(targetDir, "entry.png"));
