// Bitcoin Prediction Price Tomorrow — entry program.
// Writes one short BTC price forecast (1-280 chars) to /output/entry.txt.
// Forecast grounded in the 3 Dec 2026 liquidation flush: Binance BTC/USDT
// printed $53,175.42 at 14:31 UTC after a $60,199.28 -> $50,855 washout
// (-10.85% on the day). The call targets the close of 6 Dec 2026, the day
// after entries close (5 Dec 14:20 UTC).
import { chmodSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: a short-covering bounce off the flush low that stalls where
// the 50% retrace of the drop meets the old $55k shelf. The retrace is
// computed here from the printed high/low so the number in the text is
// derived, not asserted: 50855 + 0.5 * (60199 - 50855) = 55527.
const FLUSH_HIGH = 60199;
const FLUSH_LOW = 50855;
const RETRACE_50 = Math.round(FLUSH_LOW + 0.5 * (FLUSH_HIGH - FLUSH_LOW));
const CALL = 55500;

const TEXT =
  `BTC closes Dec 6 at $${CALL.toLocaleString("en-US")}. Dec 3 flushed ` +
  `$1.77B in long liquidations, $${FLUSH_HIGH.toLocaleString("en-US")} to ` +
  `$${FLUSH_LOW.toLocaleString("en-US")}; the washout invites a ` +
  `short-covering bounce, but its 50% retrace ` +
  `($${RETRACE_50.toLocaleString("en-US")}) sits on the old $55k shelf, ` +
  `capping the close. Wrong on a close above $58,300 or below ` +
  `$${FLUSH_LOW.toLocaleString("en-US")}; ±$1,500 room.`;

const chars = [...TEXT].length;
if (chars < 1 || chars > 280 || TEXT.trim().length === 0) {
  throw new Error(`entry text out of gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath}: ${chars} chars`);
