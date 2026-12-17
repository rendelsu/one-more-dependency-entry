import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// One line, one angle: the tiny helper whose lone maintainer vanished in
// 2019. The excuse pleads like an agent, lands on real dependency texture
// (the abandoned single-maintainer package), and saves its turn for the
// final word.
const entry =
  "I need just one more, I promise: a tiny helper maintained by one guy " +
  "who last committed in 2019 — I'm not installing code, I'm adopting Dave.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, "utf8");
