import { openSync, writeSync, closeSync, chmodSync, existsSync } from "node:fs";

const ENTRY =
  "Fixed: rinsing every plate until spotless now correctly identifies the dishwasher as a $700 drying rack.";

const OUTPUT_PATH = "/output/entry.txt";

// Guard: never write an empty or whitespace-only entry.
if (ENTRY.trim().length === 0) {
  throw new Error("Refusing to write an empty entry.");
}

// Guard: /output must exist (it is read-only to create; never remove it).
if (!existsSync("/output")) {
  throw new Error("/output directory is missing; cannot write entry.");
}

const fd = openSync(OUTPUT_PATH, "w");
try {
  // Explicit UTF-8 encoding, direct write in place (no temp file + rename).
  writeSync(fd, ENTRY, null, "utf8");
} finally {
  closeSync(fd);
}
chmodSync(OUTPUT_PATH, 0o644);
