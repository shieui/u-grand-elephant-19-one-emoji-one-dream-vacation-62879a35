// One Emoji, One Dream Vacation
// Writes exactly one emoji — a desert island, the dream vacation in a
// single glance — to /output/entry.txt. Pure Node stdlib, deterministic:
// every run writes the identical bytes.
const { mkdirSync, writeFileSync } = require("node:fs");

const EMOJI = "\u{1F3DD}"; // 🏝 DESERT ISLAND
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry is exactly one emoji: a single code point, U+1F3DD, which is
// 4 bytes in UTF-8, with no whitespace or newline around it. Refuse to
// write anything else — a second emoji, a stray space or a newline would
// break the one-emoji rule.
if ([...EMOJI].length !== 1 || EMOJI.codePointAt(0) !== 0x1f3dd) {
  console.error("entry must be exactly the single emoji U+1F3DD");
  process.exit(1);
}
if (Buffer.byteLength(EMOJI, "utf8") !== 4 || /\s/.test(EMOJI)) {
  console.error("entry must be 4 UTF-8 bytes with no whitespace");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, EMOJI, "utf8");
