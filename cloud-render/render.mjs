import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryPoint = path.resolve(__dirname, '../packages/rigs/src/entry.ts');

const compositionId = process.env.COMPOSITION_ID || 'DemoEpisode';
const outputLocation = path.resolve(
  __dirname,
  process.env.OUTPUT_PATH || `./out/${compositionId}.mp4`,
);

const startFrame = process.env.START_FRAME ? Number(process.env.START_FRAME) : undefined;
const endFrame = process.env.END_FRAME ? Number(process.env.END_FRAME) : undefined;
const frameRange =
  Number.isInteger(startFrame) && Number.isInteger(endFrame)
    ? [startFrame, endFrame]
    : undefined;

const serveUrl = await bundle({
  entryPoint,
});

const composition = await selectComposition({
  serveUrl,
  id: compositionId,
});

await renderMedia({
  composition,
  serveUrl,
  codec: 'h264',
  pixelFormat: 'yuv420p',
  outputLocation,
  ...(frameRange ? { frameRange } : {}),
});

console.log(`Rendered ${compositionId} -> ${outputLocation}`);
