// Entry program for the make.fun bounty "One Line, No Mercy: Roast Your Wi-Fi".
//
// Writes the chosen one-line roast of your own Wi-Fi to /output/entry.txt.
// Pure Node standard library, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My Wi-Fi flaunts five full bars, loads nothing, and saves its one true dropout for my job interview — a confidence trick with an antenna.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 180;

function selfCheck(text: string): void {
  // Gate self-check: UTF-8 encodable, 1-180 characters, not whitespace-only.
  new TextEncoder().encode(text);
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `gate failed: ${text.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
}

function main(): void {
  selfCheck(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("gate failed: written file does not match the line");
  }
  console.log(`Wrote ${OUTPUT_PATH}: ${LINE.length} characters (gate passed)`);
}

main();
