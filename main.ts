// Late Excuse (120): a gust turns the umbrella into a sail.
// Writes one line to /output/entry.txt.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "A gust turned my umbrella into a sail and blew me two blocks past the office.";
const OUTPUT_FILENAME = "entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 120;
const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
writeFileSync(join(outDir, OUTPUT_FILENAME), ENTRY);
