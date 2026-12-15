// Bitcoin Next Friday entry: one exact USD call plus the flows reason.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call =
  "$45,640 Friday, Dec 18: Fidelity's $606M beat the $571M net ETF inflow, flipped out Thu-Fri, and BTC fell Monday; ECB+BoJ hikes leave Dec 11 low undefended.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetFile = join(destination, "entry.txt");
mkdirSync(destination, { recursive: true });
writeFileSync(targetFile, call + "\n", "utf8");
process.stdout.write(call + "\n");
