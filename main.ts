import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for arriving late, written to /output/entry.txt.
const LINE =
  "I was here at 8:55 — at the old office, where the security guard and I now have a standing coffee date.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// /output is mounted by the grader; make sure it exists first.
try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // The directory already exists or the sandbox owns it.
  // The write below will fail loudly if that is a problem.
}

// The gate accepts exactly 1-140 characters of UTF-8 text.
// Guard the write so a line outside that window never ships.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

writeFileSync(OUT_FILE, LINE, "utf8");
