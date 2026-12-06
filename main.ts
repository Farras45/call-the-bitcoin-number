import { writeFileSync } from "node:fs";

// The call itself: price, timestamp, and the anchor it settles on.
const SETUP =
  "Bitcoin: $43,100 at 00:00 UTC on 8 December 2026 — the $3.9B liquidation flush printed $65B of volume between $40,702 and $45,362, ";

// Why the middle of the range is the call: sellers spent, no catalyst.
const REASON =
  "so with forced sellers spent and no fresh catalyst before Monday, price settles at the middle of that range.";

// The two parts join with no separator: the call reads as one line.
const SEPARATOR = "";

const ENTRY = SETUP + SEPARATOR + REASON;

// Guard: the bounty wants one line; a longer line would be a different entry.
if (ENTRY.length !== 239) {
  throw new Error(`entry must be 239 chars, got ${ENTRY.length}`);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
