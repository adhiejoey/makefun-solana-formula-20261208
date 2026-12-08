// The Daily Solana Research Formula — make.fun micro entry.
// Writes the daily research formula to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22.18+ (grader: Node 22.23.4). Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "06:55 UTC daily, cron+n8n. 1) Pull: CoinGecko SOL price/vol, Helius RPC tx count+active wallets, " +
  "Birdeye DEX vol, Santiment social vol, Solana Beach validator health. 2) Score z vs 30d mean; " +
  "flag |z|>=2, vol >=3x 7d median, new wallets +15% WoW. 3) GPT-5 ranks flags, drops single-source " +
  "noise. 4) Telegram alerts, severity tiers; dedup (signal,24h) in Redis, max 3/day, quiet " +
  "22:00-06:00 UTC except |z|>=3. 5) Helius 429: backoff 60s x3, fallback QuickNode; missing feed: " +
  "carry last value, mark STALE, page on 2nd miss. Sun: digest + re-tune. Cost: cache 5m, batch " +
  "calls, $5/day cap.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate check (mirrors the sealed scorer): entry.txt must be UTF-8 text of
// 1-600 characters, not only whitespace. Fail loudly instead of shipping
// an invalid entry.
const bytes = Buffer.byteLength(FORMULA, "utf8");
if (bytes < 1 || bytes > 600 || FORMULA.trim().length === 0) {
  throw new Error(
    `entry.txt gate failed: formula is ${bytes} bytes, must be 1-600`,
  );
}
writeFileSync(outPath, FORMULA, "utf8");

console.log(`Wrote ${outPath} (${bytes} bytes)`);
