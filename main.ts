// make.fun entry — "Bitcoin Closing Price on 7 December"
// A falsifiable call with a mechanism, sized as a grind-back rather than a reversal.
// The forecast anchors on the December 5 flush to $40,843 (24h low on Binance US,
// -10.6% day, high $48,968): a flush of that shape marks forced selling, and the
// tape since shows dip buyers defending $43,000. Into a thin weekend, the call
// targets a partial grind back toward the $45,000 shelf — not a reclaim of it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Bitcoin closes December 7 at $44,250: the flush to $40,843 marks the capitulation low, dip buyers defend $43,000 into the weekend, and thin weekend flows grind price back toward the $45,000 shelf without reclaiming it.";

if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`entry must be 1..240 characters, got ${TEXT.length}`);
}
if (TEXT.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${TEXT.length} characters)`);
