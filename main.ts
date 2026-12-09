import { mkdirSync, writeFileSync } from "node:fs";

// One-line commit message: the funniest line an AI agent could write
// after its "small refactor" touched 214 files.
const line =
  "refactor: moved one function; 214 files came along for the ride";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
