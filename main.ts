import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

const entry: string = sentence;

if (entry !== entry.trimEnd()) {
  throw new Error("sentence must not have trailing whitespace");
}
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
}

const outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry.length);
