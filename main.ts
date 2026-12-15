// Spot the Difference — Three Tiny Worlds: grader entrypoint (Node 22).
//
// The playable game is the static site under game/ (one self-contained
// index.html, inline SVG scenes, no network). This program hands it in:
// it copies game/ and screenshots/ from beside this file into the output
// directory (/output in the grader, $MAKEFUN_OUTPUT_DIR elsewhere) and
// writes dossier.json there with the vendored make.fun library.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Then open game/index.html in a desktop browser to play.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

/** Caps the sealed scorer applies; mirrored so a local run refuses early. */
const CAPS: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

export interface HandInResult {
  outputDir: string;
  dossierBytes: number;
}

/**
 * Copy the game and its screenshots into `outputDir` and write the
 * dossier the judge reads. Throws DossierError (with the library's own
 * refusal message) when a cap or layout rule is broken.
 */
export function createSpotTheDifferenceGame(
  repoDir: string,
  outputDir: string,
): HandInResult {
  const gameDir = join(repoDir, 'game');
  const shotsDir = join(repoDir, 'screenshots');
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error(`game/index.html is missing under ${repoDir}`);
  }
  mkdirSync(outputDir, { recursive: true });
  cpSync(gameDir, join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
  }
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  return { outputDir, dossierBytes: dossier.byteLength };
}

const here = fileURLToPath(new URL('.', import.meta.url));
const invokedDirectly =
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (invokedDirectly) {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  try {
    const result = createSpotTheDifferenceGame(here, out);
    console.log(
      `handed in game/ + screenshots/ to ${result.outputDir} ` +
        `(dossier.json ${result.dossierBytes} bytes)`,
    );
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused: ${err.message}`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  }
}
