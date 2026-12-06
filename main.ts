// One line, no mercy: roast your Wi-Fi.
//
// Entry for the make.fun bounty "One Line, No Mercy: Roast Your Wi-Fi".
// The roast aims at the most recognisable betrayal a home network
// pulls: it works everywhere except the one spot you actually sit,
// then acts like the house is the problem, not the router.
//
// Contract: `node main.ts` on Node 22+ writes /output/entry.txt
// holding one line of 1 to 180 characters, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 180;
// A roast that fits one breath lands harder: cap the line well
// under thirty words so it can be said aloud in a single go.
const MAX_WORDS_ONE_BREATH = 30;

function roast(): string {
  // Two speeds, both useless — and the second one blames the victim.
  return (
    "My Wi-Fi has two speeds: buffering, and blaming me for " +
    "standing in the wrong corner of my own house."
  );
}

function countWords(line: string): number {
  return line.split(/\s+/).filter(Boolean).length;
}

// The sting has to name the network's betrayal, not something else,
// so refuse to ship a line that never mentions the Wi-Fi at all.
function namesTheWifi(line: string): boolean {
  return /wi-?fi/i.test(line);
}

const entry = roast();

if (!namesTheWifi(entry)) {
  throw new Error("entry does not roast the Wi-Fi");
}

// Gate one: the sealed scorer only judges 1 to 180 characters.
const length = [...entry].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry is ${length} characters, outside the 1-${MAX_CHARS} gate`);
}

// Gate two: the line must fit one breath when read aloud.
const words = countWords(entry);
if (words > MAX_WORDS_ONE_BREATH) {
  throw new Error(`entry is ${words} words, over the one-breath cap of ${MAX_WORDS_ONE_BREATH}`);
}

// Gate three: a roast is one line — no line breaks smuggled in.
if (/[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the file holds exactly the roast line.
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${length} characters (${words} words) to ${outPath}`);
console.log(entry);
