import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const ENTRY = "I missed it. The dust bunny unionized. My warranty voids on labor disputes.";

function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
}

function readAndVerifyEntry(outputDir: string): boolean {
  const outputPath = join(outputDir, "entry.txt");
  const written = readFileSync(outputPath, "utf8");
  return written === ENTRY;
}

function logEntryStats(): void {
  console.error(`Character count: ${ENTRY.length}`);
  console.error(`SHA256: ${computeSha256(ENTRY)}`);
}

function computeSha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function run(outputDir: string): void {
  writeEntry(outputDir);
  const ok = readAndVerifyEntry(outputDir);
  if (!ok) {
    throw new Error("Self-check failed: entry.txt does not match ENTRY constant");
  }
  logEntryStats();
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
run(outputDir);