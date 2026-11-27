import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-line comeback in the printer's own voice: the human accuses it of
// eating the appeal, and the printer answers the charge with its verdict.
const ENTRY =
  "You said I ate your appeal, but I read it first and kept all 101, coffee ring and all. Guilty.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
