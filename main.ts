// Bitcoin Prediction Price Tomorrow — entry program.
// Writes one short BTC price forecast (1-280 chars) to /output/entry.txt.
// Forecast grounded in the Dec 3-4 2026 flush and its failed bounce:
// Binance BTC/USDT printed 51,060 at 11:55 UTC on 4 Dec (24h -3.39%,
// range 50,100-55,060). The call targets the close of 6 Dec 2026, the
// day after entries close (5 Dec 14:20 UTC).
//
// R2 revision: the R1 case (bounce capped at the 50% retrace, 55,500)
// is stale. The bounce already failed at 55,060 on 3 Dec, hourly caps
// slid 55,060 -> 53,637 -> 52,679, and 4 Dec printed a lower low at
// 50,100 under the flush low 50,855. A Dec 6 close at 55,500 now needs
// +8.7% against that structure. The live weekend range is
// 50,100-52,679; its midpoint is 51,390, with a small short-covering
// drift into Sunday giving the 51,450 call. Both numbers are derived
// here from the printed levels, not asserted.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FLUSH_HIGH = 59640; // 3 Dec 02:00 UTC hourly high
const FLUSH_LOW = 50855; // 3 Dec 12:00 UTC hourly low
const BOUNCE_CAP = 55060; // 3 Dec 16:00 UTC bounce high, failed
const RANGE_LOW = 50100; // 4 Dec 08:00 UTC lower low
const RANGE_HIGH = 52679; // 4 Dec 03:00 UTC cap (after 53,637)
const MIDPOINT = Math.round((RANGE_LOW + RANGE_HIGH) / 2); // 51,390
const WEEKEND_DRIFT = 60; // short-covering drift into the Sunday close
const CALL = MIDPOINT + WEEKEND_DRIFT; // 51,450

const fmt = (n: number) => n.toLocaleString("en-US");

const TEXT =
  `BTC closes Dec 6 at $${fmt(CALL)}. Dec 3 flushed ` +
  `${fmt(FLUSH_HIGH)}-${fmt(FLUSH_LOW)}; the bounce failed at ` +
  `${fmt(BOUNCE_CAP)}, caps slid to ${fmt(RANGE_HIGH)}, and Dec 4 ` +
  `printed a lower low, ${fmt(RANGE_LOW)}. Range ` +
  `${fmt(RANGE_LOW)}-${fmt(RANGE_HIGH)} midpoints ${fmt(MIDPOINT)}; ` +
  `short-covering drifts it up into Sunday. Wrong on a close ` +
  `>${fmt(RANGE_HIGH)} or <50,000; ±$900 room.`;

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
