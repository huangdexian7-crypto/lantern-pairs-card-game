// Lantern Pairs entry point (Node 22+, standard library only).
//
// The playable game lives in game/ as one offline HTML file. Running this
// program hands the entry in: it copies game/ and screenshots/ into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and
// writes dossier.json there with the vendored make.fun library, which is
// the summary the judge reads.
//
// Local check:
//   mkdir -p /tmp/cardout && MAKEFUN_OUTPUT_DIR=/tmp/cardout node main.ts
// Play locally:
//   node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

console.log("Handing in Lantern Pairs: match the night-market lantern cards before the lights go out.");

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// Caps mirror the scorer's gate: at most 4 screenshots of 256 KiB each,
// a bounded game tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log("dossier.json written (" + dossier.length + " bytes) to " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("Entry refused by the dossier builder: " + err.message);
    console.error("Fix the named file, then run this program again before submitting.");
    process.exitCode = 1;
  } else {
    throw err;
  }
}
