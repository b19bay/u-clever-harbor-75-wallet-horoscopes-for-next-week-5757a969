// Wallet Horoscopes for Next Week — make.fun entry
// Writes one wallet horoscope for next week to /output/entry.txt.
// Angle: a named day plus a named wallet event, then the twist —
// Tuesday the wallet swaps a coin it cannot pronounce for a fee it
// cannot explain, then calls the whole thing your idea. Painfully true
// of a real wallet's week, quotable, no stock astrology or trading slang.
// The twist is the wallet's blame-shifting: the fee was its doing, the
// story is yours.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Tuesday: your wallet swaps a coin you cannot pronounce for a fee you cannot explain, then calls it your idea.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
