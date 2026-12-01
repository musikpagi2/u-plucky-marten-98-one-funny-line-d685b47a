// One Funny Line — entry for the make.fun contest "One Funny Line".
//
// The program writes a single funny line to /output/entry.txt.
// The line is built from named parts so the joke's setup and payoff
// stay visible in the code instead of hiding in one string dump.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Setup: an ordinary smart appliance doing something very human.
function setup(): string {
  return "My smart fridge just emailed me a breakup letter:";
}

// Payoff: the fridge's complaint flips the usual roles —
// it is the one feeling used, not the owner.
function punchline(): string {
  return "it says I only open it when I'm lonely, never when I'm hungry.";
}

function buildLine(): string {
  return `${setup()} ${punchline()}`;
}

function main(): void {
  const line = buildLine();
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
