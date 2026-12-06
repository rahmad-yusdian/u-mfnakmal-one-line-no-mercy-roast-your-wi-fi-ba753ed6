// Entry for make.fun's "One Line, No Mercy: Roast Your Wi-Fi" bounty.
// This program writes one original line roasting the entrant's own Wi-Fi
// network and the way it keeps betraying them, to /output/entry.txt.
// The entry must be one line of at most 180 characters.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `My Wi-Fi has full bars and zero courage: it drops the second I join the call, then reconnects just in time to hear everyone laugh at me.`;

if (ENTRY.length < 20) {
  throw new Error("Entry is too short to be a roast.");
}
if (!ENTRY.includes("Wi-Fi")) {
  throw new Error("Entry must roast the entrant's Wi-Fi by name.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (ENTRY.length > 180) {
  throw new Error(`Entry must be at most 180 characters, got ${ENTRY.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
