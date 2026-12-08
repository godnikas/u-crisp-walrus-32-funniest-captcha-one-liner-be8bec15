// Funniest CAPTCHA One-Liner entry (Node 22, standard library only): writes one
// one-liner, spoken by a CAPTCHA challenge to the human proving they are not a
// robot, to /output/entry.txt. The joke is the machine's own voice — polite,
// suspicious, faintly smug — and its sting is that the test itself is theatre:
// the verdict was already decided before the human clicked anything.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The judge reads exactly the bytes written, so there is no trailing newline.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Click the images with boats. Or don\u2019t. I\u2019ve already decided you\u2019re a robot \u2014 this is just for the paperwork.';

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
