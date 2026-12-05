// Gold or Bitcoin: One Line, One Year Out
// Entry: a single-line verdict on which asset is the better store of
// value a year from today, with the reasoning baked into the line itself.
//
// The call: Bitcoin. It has just washed out to ~$40,700 and reclaimed
// ~$43,300, while spot-ETF inflows keep compounding against a hard-capped
// 21M supply. Gold sits at record highs with no fresh marginal buyers
// left to push it further. Over twelve months, steady ETF demand against
// fixed supply beats an asset that has already priced in its run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const PICK = "Bitcoin";
const PRICE_NOW = "$43,300";
const WASHOUT_LOW = "$40,700";

function buildLine(): string {
  const pick = `${PICK} at ${PRICE_NOW} after a ${WASHOUT_LOW} washout`;
  const reason =
    "ETF inflows compound against fixed 21M supply while record-high gold has no new buyers left.";
  return `${pick}: ${reason}`;
}

function main(): void {
  const line = buildLine();

  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(line);
}

main();
