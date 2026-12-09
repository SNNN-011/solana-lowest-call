// Solana lowest-price call for the next 24 hours.
// Writes one line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "$55.83 — SOL fails $61 again and sweeps the Dec 6 $56.54 low; the slide is not finished.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL + "\n");
