// The Funniest One-Line Text From Your Cat at 3 A.M. — make.fun entry.
// Zero dependencies, no network. Writes one line (107 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing
// newline, so the file is exactly one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "3am bad news: i stepped on your phone and liked your ex's photo. i tried to unlike it and now i follow them";

// Gate self-check: exactly one line, 1-120 code points, not only whitespace,
// no control characters, no leading/trailing whitespace. Hardened in round 2:
// an empty candidate is rejected by name, and the Unicode line/paragraph
// separators U+2028/U+2029 count as line breaks too, so nothing that could
// render as a second line ever reaches entry.txt.
function validate(text: string): string[] {
  const problems: string[] = [];
  const count: number = [...text].length; // code points, not UTF-16 units
  if (count === 0) problems.push("empty");
  if (count < 1 || count > 120) problems.push(`length ${count} outside 1-120`);
  if (text.trim().length === 0) problems.push("only whitespace");
  if (/[\r\n\u2028\u2029]/.test(text)) problems.push("more than one line");
  if (/[\u0000-\u001F\u007F]/.test(text))
    problems.push("contains control characters");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  return problems;
}

// Optional argv[2] overrides the candidate text, for negative self-checks
// only; the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");
console.log(`wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`);
