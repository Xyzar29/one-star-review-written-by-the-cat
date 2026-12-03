// One-Star Review, Written by the Cat
// Writes the cat's one-star review of its owner's work-from-home setup
// to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader mounts /output there).
// The gate requires UTF-8 text of 1 to 130 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. My human bought a standing desk, then never stands. " +
  "I nap on the keyboard; he calls it 'a typo.' I call it revenge.";

// Fail loudly rather than write an entry the gate would refuse:
// the sealed scorer only accepts 1 to 130 UTF-8 characters, not whitespace.
if (review.length < 1 || review.length > 130 || review.trim().length === 0) {
  throw new Error(`review is ${review.length} characters; gate needs 1-130`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
