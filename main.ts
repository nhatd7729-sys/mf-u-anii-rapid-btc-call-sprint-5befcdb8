import { mkdirSync, writeFileSync } from "node:fs";

// Rapid BTC Call Sprint (u-anii-rapid-btc-call-sprint-5befcdb8)
// One committed sentence: direction, level/timeframe, and the read behind it.
// The grader sandbox provides /output; this writes a single plain-text line.

const ENTRY =
  "Below $46K, the flush runs to $43,800 by Dec 20 — and that sweep is exactly why BTC reclaims $52,000 before Q1 closes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");