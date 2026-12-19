// Cheese Will Negotiate — entry for u-gemsen-one-line-the-fridge-at-midnight-e79e7f03
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Opening the fridge at midnight is just checking whether the leftovers have forgiven me yet — they haven't, but the cheese is willing to negotiate.";
const cap = 280;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
