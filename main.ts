import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "Our standup ran so long we booked a second standup to discuss the first one.";

const trimmed = JOKE.trim();
if (trimmed.length < 1 || trimmed.length > 140) {
  throw new Error(`joke must be 1-140 characters, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("joke must be a single line");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), trimmed, "utf8");
console.log(`Wrote ${trimmed.length} characters to /output/entry.txt`);
