// Bounty Agent Pitch — one-line tagline for the bounty-winning agent.
// The pitch in three beats: you sleep, it ships, you wake up ranked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline = "You sleep. It ships. You wake up ranked.";

function emit(text: string): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${text}\n`, "utf8");
  process.stdout.write(`${text}\n`);
}

emit(tagline);
