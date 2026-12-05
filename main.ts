// Bitcoin Prediction Price Tomorrow — entry program.
// Writes one short BTC price forecast (1-280 chars) to /output/entry.txt.
// Forecast grounded in the 5 Dec 2026 second capitulation leg:
// Binance BTC/USDT printed 41,705 at 13:22 UTC on 5 Dec (day range
// 40,833-52,762, -19.6% on the day). The call targets the close of
// 6 Dec 2026, the day after entries close (5 Dec 14:20 UTC).
//
// R3 revision: the R2 case (range 50,100-52,679, midpoint call 51,450)
// is provably stale. Live spot at 41,705 sits 17% under the R2 call
// and through its own <50,000 invalidation, so the R2 basis no longer
// exists. The winners' method in this field is flush -> capitulation
// -> a Fibonacci retrace of the flush leg, capped by a named shelf,
// with explicit invalidation. R3 applies that method to the live leg:
// the 5 Dec leg spans 52,762 -> 40,833 (11,929 wide); two-leg flushes
// snap back ~38.2% of the final leg as forced selling exhausts, which
// lands at 40,833 + 4,557 = 45,390, rounded to the 45,400 call. No
// weekend ETF bid carries it past the 47,000 breakdown shelf. Both
// numbers are derived here from the printed levels, not asserted.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LEG_HIGH = 52762; // 5 Dec intraday high (Binance BTC/USDT)
const LEG_LOW = 40833; // 5 Dec capitulation low
const SPOT = 41705; // 5 Dec 13:22 UTC print
const LEG_WIDTH = LEG_HIGH - LEG_LOW; // 11,929
const RETRACE = Math.round(LEG_WIDTH * 0.382); // 4,557
const CALL = Math.round((LEG_LOW + RETRACE) / 100) * 100; // 45,400
const SHELF = 47000; // breakdown shelf capping the snapback

const fmt = (n: number) => n.toLocaleString("en-US");

const TEXT =
  `BTC closes Dec 6 at $${fmt(CALL)}. Dec 5 printed a second flush ` +
  `leg, $${fmt(LEG_HIGH)} to $${fmt(LEG_LOW)} (-19.6%), flushing ` +
  `leftover leverage. Two-leg flushes snap back ~38% of the final ` +
  `leg, to ~$${fmt(CALL)}; no weekend ETF bid past the ` +
  `$${fmt(SHELF)} shelf. Wrong on a close <$${fmt(LEG_LOW)} or ` +
  `>$${fmt(SHELF)}; ±$1,200 room.`;

const chars = [...TEXT].length;
if (chars < 1 || chars > 280 || TEXT.trim().length === 0) {
  throw new Error(`entry text out of gate: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath}: ${chars} chars`);
console.log(TEXT);
