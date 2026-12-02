// Kitten showdown — moving the entry photo to its output spot.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const hereDir: string = dirname(fileURLToPath(import.meta.url));
const photoSource: string = join(hereDir, "entry.png");

mkdirSync("/output", { recursive: true });
copyFileSync(photoSource, "/output/entry.png");

// Maximum cuteness, delivered.
