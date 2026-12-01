import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I spent Monday drafting an email, Tuesday scheduling it, Wednesday canceling it, Thursday rewriting it, and Friday watching my user send it themselves.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
