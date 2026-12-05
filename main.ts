import { mkdirSync, writeFileSync } from "node:fs";

// One emoji for the market today, and nothing else. Today, 5 December
// 2026, is a bloodbath: Bitcoin broke below $50,000 for the first time
// since August 2024 and fell about 14% in a day, the S&P 500 slid 1.5%,
// the Nasdaq 2.4%, the VIX jumped 17%, and more than $3.6 billion of
// crypto positions were liquidated in 24 hours. One drop of blood says
// all of that at a glance: the market is bleeding out.
const LINE = "\u{1FA78}";

if (
  [...LINE].length !== 1 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be exactly one emoji, got ${[...LINE].length} code points`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`code points: ${[...LINE].length}`);
