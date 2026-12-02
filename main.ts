// Cutest Kitten Picture Showdown — copies entry.png to the output dir
import { copyFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync("./entry.png", `${outDir}/entry.png`);
