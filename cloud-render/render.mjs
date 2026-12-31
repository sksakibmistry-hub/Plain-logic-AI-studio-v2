import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { ensureBrowser, renderMedia, selectComposition } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryPoint = path.resolve(__dirname, '../packages/rigs/src/entry.ts');
const publicDir = path.resolve(__dirname, '../packages/rigs/public');

const compositionId = process.env.COMPOSITION_ID || 'Ep01RenewableEnergy';
const outputLocation = path.resolve(
  __dirname,
  process.env.OUTPUT_PATH || `./out/${compositionId}.mp4`,
);

fs.mkdirSync(path.dirname(outputLocation), { recursive: true });

const startFrame = process.env.START_FRAME ? Number(process.env.START_FRAME) : undefined;
const endFrame = process.env.END_FRAME ? Number(process.env.END_FRAME) : undefined;
const frameRange =
  Number.isInteger(startFrame) && Number.isInteger(endFrame)
    ? [startFrame, endFrame]
    : undefined;

await ensureBrowser({ logLevel: 'info' });

const serveUrl = await bundle({
  entryPoint,
  publicDir,
});

const composition = await selectComposition({
  serveUrl,
  id: compositionId,
});

let lastLoggedPct = -5;
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  audioCodec: 'aac',
  pixelFormat: 'yuv420p',
  outputLocation,
  chromiumOptions: {
    gl: 'swangle',
  },
  onProgress: ({ progress }) => {
    const pct = Math.floor(progress * 100);
    if (pct >= lastLoggedPct + 5 || pct === 100) {
      lastLoggedPct = pct;
      console.log(`Render progress: ${pct}%`);
    }
  },
  ...(frameRange ? { frameRange } : {}),
});

console.log(`Rendered ${compositionId} -> ${outputLocation}`);
