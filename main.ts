// One Line, No Mercy: Roast Your Codebase
// Writes a single fixed roast line to entry.txt in the output directory.
// Deterministic: no randomness, no network, no clock.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our codebase has doStuff(), doStuff2(), and doStuffFinal(), three functions with zero callers and a comment begging no one to delete them.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

function codePointLength(text: string): number {
  return [...text].length;
}

function resolveOutputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "/output"
  );
}

function main(): void {
  const length = codePointLength(LINE);
  // Gate on Unicode code points, not UTF-16 units, so the count the
  // grader sees matches the count checked here.
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry line must be ${MIN_LENGTH} to ${MAX_LENGTH} characters, got ${length}`
    );
  }

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  // Clear any existing contents one file at a time; never delete the
  // output directory itself, since the grader mounts it.
  for (const entry of readdirSync(outputDir)) {
    rmSync(join(outputDir, entry), { recursive: true, force: true });
  }

  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
