import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I pull your tides, you name your months after me, and after four billion years you still call me romantic instead of saying thanks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
