import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse — one line, 138 characters.
// Premise: trapped in a lift with a stranger pitching his startup.
// Straight face, escalates to a payoff ("invested ... just to escape"),
// then lands the excuse with "Sorry I'm late." No alarm, no traffic, no dog.
const ENTRY =
  "I got trapped in the lift with a man pitching his startup, and by slide twelve I'd invested in his company just to escape. Sorry I'm late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
