// TagDrop hand-in program (Node 22, standard library only).
//
// The site itself is the static files in app/ beside this file: plain HTML,
// CSS and ES modules with no build step, its deals held in app/deals.js and
// nothing loaded over the network. This program hands the entry in: it
// copies app/ and screenshots/ to the output directory and writes
// dossier.json there with the vendored make.fun frontend library, byte for
// byte the way the scorer rebuilds it. vendor/makefun-frontend.ts is the
// kit's copy and must stay unchanged.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The gate's own caps, passed to the dossier builder so an entry the scorer
// would refuse (too many screenshots, an oversized app/) fails here first
// instead of at grading. Only text_max_bytes shapes the bytes written.
function dossierCaps() {
  return {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  };
}

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });
if (existsSync(join(repoDir, 'screenshots'))) {
  cpSync(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, dossierCaps()));
