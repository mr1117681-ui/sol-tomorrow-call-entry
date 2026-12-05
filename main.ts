// SOL Tomorrow: The Sharpest Call Wins
// Writes a single deterministic Solana price call for tomorrow (Dec 5)
// to /output/entry.txt. No network, no wall clock at runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, drafted from the market snapshot at build time:
// SOL $66.92, +4.0% in the last 24h (CoinGecko, 18:37 WIB Dec 4).
// Variant A: SOL hits $72 tomorrow on short-covering toward $70, dead below $66.
// Variant B: SOL taps $71.50 on the $66 reclaim and momentum longs, dead below $65.50.
// Variant C: SOL closes $70-$72 riding the +4% momentum, invalidated below $65.
// Variant B is the sharpest: one exact target, one real driver
// (the volume-backed reclaim of $66 into a $70 breakout), and one
// checkable invalidation level.
const ENTRY_TEXT =
  "SOL closes tomorrow at $71.50: the +4% reclaim of $66 on strong volume " +
  "points to a $70 breakout as momentum longs pile in, and the call is " +
  "dead if SOL loses $65.50.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the sealed scorer only accepts 1 to 300 characters,
// so refuse to write anything outside that band instead of
// shipping an entry the gate would reject.
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 300) {
  throw new Error(
    `entry length ${ENTRY_TEXT.length} is outside the 1-300 character gate`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
