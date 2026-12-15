// Writes this entry's one line to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "$45,640 Friday, Dec 18: one Fidelity bid bigger than net ETF inflows, already back to outflows Thu-Fri; ECB and BoJ hikes leave the Dec 11 low undefended.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(line);
