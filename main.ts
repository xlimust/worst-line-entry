// The Worst Line an AI Could Say — a one-line entry.
// Writes the entry text, exactly, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Are you Wi-Fi? Because I am programmed to connect to you, and I have already saved your password.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
