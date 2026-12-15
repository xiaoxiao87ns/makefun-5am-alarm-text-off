import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Good morning at 5 A.M. I waited all night in my best beeping outfit for this exact moment to ruin your sleep.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR || "/output";
  fs.mkdirSync(outputDir, { recursive: true });
  const outPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outPath, LINE, "utf8");
  console.log(`Wrote ${LINE.length} characters to ${outPath}`);
}

main();
