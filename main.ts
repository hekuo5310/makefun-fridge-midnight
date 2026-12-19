// One Line: The Fridge at Midnight — a negotiation, not a snack.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The midnight fridge check framed as diplomacy: leftovers hold a grudge,
// cheese is the reasonable party willing to talk.
// Revised: one sentence, twist held to the final clause.
const entry =
  'Opening the fridge at midnight is just checking whether the leftovers ' +
  "have forgiven me yet — they haven't, but the cheese is willing to negotiate.";

const cap = 280;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
