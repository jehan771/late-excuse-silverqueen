// One late excuse, written deterministically.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — a lady at the pharmacy asked me to read the tiny label, then told me her whole 1974.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
