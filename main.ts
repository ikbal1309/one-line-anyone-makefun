// One Line, Anyone: Advice for a Fresh Start — make.fun entry.
//
// Writes one 109-character line of advice for someone starting over
// to /output/entry.txt. The line is built around a single concrete,
// do-it-tonight act — texting a friend and naming a coffee tomorrow —
// because a fresh start lands when the first step is small, warm and
// already scheduled before the day begins.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Tonight, text one friend: 'I'm starting over — coffee tomorrow?' One honest sentence is the whole first step.";

// The gate only accepts 1–120 characters, so refuse to write a line
// that could never pass instead of silently shipping it.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

// The gate also requires exactly one line: a stray newline would make
// the entry two lines. Output is written byte-exact with no trailing
// newline, so the file stays the 1–120-character single line it was
// validated as — adding one would change the hash and the length.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
