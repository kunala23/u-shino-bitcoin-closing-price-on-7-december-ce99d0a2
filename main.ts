// Bitcoin Closing Price on 7 December — make.fun entry program.
//
// Writes exactly one text to <MAKEFUN_OUTPUT_DIR>/entry.txt (default
// /output): one exact Bitcoin price in USD for the Binance BTC/USDT daily
// close on 7 December 2026, plus one sentence of concrete reasoning naming
// the level and flow behind that number. No network access is used: the
// sandbox has none, so the call is fixed at build time from the market
// snapshot of 7 December 2026 ~06:45 UTC and the program is deterministic.
//
// Market snapshot grounding the call (Binance BTC/USDT, 7 Dec 2026 ~06:45 UTC):
//   - Price ~$48,298, intraday high $48,350, after a +10% day.
//   - 6 Dec close $47,201.48, 6 Dec high $47,314.31.
//   - Context: the steepest weekly slide since June 2022 (-23% on the week),
//     now bouncing with dip buyers stepping in.
// The call: a close at $48,412 — just above the $48,350 intraday high —
// says the bounce holds and the reclaim of the 6 December high ($47,314)
// sticks, without assuming a run at the $50,000 psychological level.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PRICE_USD = 48412;
const INTRADAY_HIGH = 48350;
const PRIOR_DAY_HIGH = 47314;

const entry =
  `Bitcoin closes 7 December at $${PRICE_USD.toLocaleString("en-US")}. ` +
  `The bounce holds above the ${INTRADAY_HIGH.toLocaleString("en-US")} ` +
  `intraday high after the steepest weekly slide since June 2022, with ` +
  `dip buyers defending the reclaim of the ` +
  `${PRIOR_DAY_HIGH.toLocaleString("en-US")} 6 December high.`;

function main(): void {
  if (entry.length < 1 || entry.length > 240) {
    throw new Error(`entry is ${entry.length} chars, must be 1-240`);
  }
  // Exactly one "$" price (the call) and exactly two sentences:
  // the price call, then one sentence of reasoning.
  const dollarCount = (entry.match(/\$/g) ?? []).length;
  if (dollarCount !== 1) {
    throw new Error(`entry has ${dollarCount} "$" prices, must be exactly 1`);
  }
  const sentences = entry.split(/(?<=\.)\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry has ${sentences.length} sentences, must be exactly 2`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  chmodSync(outPath, 0o644);
}

main();
