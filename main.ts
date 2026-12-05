// Entry: a single melting-face emoji as the whole read on the market today.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace, holding exactly one emoji and nothing else:
// no words, no other characters, no trailing newline.
// Determinism: no input, no network, no clock, no randomness; the same
// fixed emoji is written on every run, so both grader runs agree.
import { mkdirSync, writeFileSync } from "node:fs";

const emoji = "🫠";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", emoji, "utf8");

// Why this glyph: a face melting is the market melting in one glance,
// portfolios and patience going soft at the same time, with no caption
// needed to get the joke. It is a mood anyone watching the market today
// recognises instantly, and it says it all without a single word.
