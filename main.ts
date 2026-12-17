// Bounty: The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain
//
// Three candidate variants considered:
// 1. "I didn't vanish, I quit our emergency-only relationship — you only hold me when you're desperate, then shake me off and shove me in a corner when the sun comes back."
//    CHOSEN: the sharpest twist — the umbrella frames itself as a neglected
//    partner in a one-sided relationship, which is instantly relatable,
//    clearly in the umbrella's own voice, and lands in a single read.
// 2. "Sorry, the wind offered me a one-way trip to somewhere I'm not just opened in a panic and blamed for turning inside out."
//    Loses: funny, but the runaway-with-the-wind angle is the most expected
//    umbrella excuse, so the twist feels familiar rather than surprising.
// 3. "I saw the puddles partying in the rain and thought, why am I the only one here who has to work through it?"
//    Loses: charming image, but the envy-of-puddles idea is softer and the
//    punchline takes a beat longer to land than variant 1.

import { writeFileSync } from "node:fs";

const entry =
  "I didn't vanish, I quit our emergency-only relationship — you only hold me when you're desperate, then shake me off and shove me in a corner when the sun comes back.";

if (entry.length > 280) {
  throw new Error(`Entry is ${entry.length} characters; the limit is 280.`);
}

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}

if (entry.trim() !== entry || entry.length === 0) {
  throw new Error("Entry must be non-empty with no leading or trailing space.");
}

if (/https?:\/\/|www\./i.test(entry)) {
  throw new Error("Entry must not contain a link.");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

writeFileSync(outputPath, `${entry}\n`, "utf8");

console.log(`Wrote ${entry.length} characters to ${outputPath}`);
