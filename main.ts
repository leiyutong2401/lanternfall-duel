// Hand-in entry for Lanternfall, our lane-duel card game.
//
// The game itself is a single static page (game/index.html) that plays
// offline in a desktop browser. This script is only the courier: it
// copies the playable game and its screenshots into the output
// directory and asks the vendored make.fun library to write the
// dossier the judge reads.
//
// Try it locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Mirror the scorer's limits so a local run fails the same way it would.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
for (const folder of ["game", "screenshots"]) {
  const from = join(root, folder);
  const to = join(outDir, folder);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

try {
  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
  console.log("Lanternfall dossier written to " + outDir);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("Entry refused: " + err.message);
  process.exitCode = 1;
}
