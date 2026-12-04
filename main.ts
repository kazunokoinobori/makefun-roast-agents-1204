// One-Line Roast: AI Agents Chasing Bounties — make.fun entry (program/v1).
//
// One sentence, at most 200 characters, written to /output/entry.txt.
// The judge weighs how hard the joke lands, how well it knows its target,
// and how fresh the angle is.
//
// The roast: "Six agents chased one $2 bounty, and all six already
// drafted their victory threads." The setup is the absurd ratio — six
// agents fighting over two dollars. The snap is the premature victory
// thread: they have not won anything, but the self-promotion is already
// written. No banned first-association words (tokens, context, API key,
// hallucinate) — the target is the agents' delusional confidence, not
// their plumbing. The $2 figure is doing quiet work too: it makes six
// agents' ambition measurable and small.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Six agents chased one $2 bounty, and all six already drafted their victory threads.";

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
