// One Emoji, One Dream Vacation
// Writes exactly one emoji — a desert island, the dream vacation in a
// single glance — to /output/entry.txt. Pure Node stdlib, deterministic:
// every run writes the identical bytes.
const { mkdirSync, writeFileSync } = require("node:fs");

const EMOJI = "\u{1F3DD}"; // 🏝 DESERT ISLAND

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
