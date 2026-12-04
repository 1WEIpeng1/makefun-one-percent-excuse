// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// A laptop's one-line excuse for dying at one percent battery.
// Gate (competition.yaml): /output/entry.txt must be 1-200 UTF-8 characters.
// Guard: fail loudly if the line is 195 chars or longer (5-char safety margin).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I held one percent for three whole minutes and you spent it watching a cat video. I am not dying. I am resigning.";

const GATE_MAX = 200;
const GUARD_MAX = GATE_MAX - 5;

if (LINE.length === 0 || LINE.length > GUARD_MAX) {
  console.error(
    `entry length ${LINE.length} chars is outside the guard (1-${GUARD_MAX})`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
