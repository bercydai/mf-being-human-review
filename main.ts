import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Unit bit its own cheek, swelled into its teeth for a dinner rematch, and calls that healing; no returns, 2/5 stars.";

const words = ENTRY_LINE.trim().split(/\s+/).length;
if (ENTRY_LINE.includes("\n") || [...ENTRY_LINE].length > 180 || words > 25) {
  throw new Error("Entry violates single-line, 180-character, or 25-word limit");
}

const outDir = process.env.LOCAL_OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY_LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
