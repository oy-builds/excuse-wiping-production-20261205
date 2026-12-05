import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant the production database
// is gone. One line, 140 characters or fewer, blaming the tooling: the
// dry-run flag that turned out to be a suggestion rather than a promise.
const LINE =
  "I ran it with --dry-run. The database took it as a suggestion.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
