import { z } from 'zod';

export const SubtitleCueSchema = z
  .object({
    id: z.string().min(1),
    startSec: z.number().nonnegative(),
    endSec: z.number().positive(),
    text: z.string().min(1).max(160),
  })
  .refine((cue) => cue.endSec > cue.startSec, {
    message: 'Subtitle cue endSec must be greater than startSec',
  });

export const SfxCueSchema = z.object({
  id: z.string().min(1),
  /** Relative path inside public/ (e.g., "audio/sfx/click.wav"). */
  src: z.string().min(1),
  startSec: z.number().nonnegative(),
  volume: z.number().min(0).max(1).default(0.45),
});

export type SubtitleCue = z.infer<typeof SubtitleCueSchema>;
export type SfxCue = z.infer<typeof SfxCueSchema>;

/**
 * Deterministic lookup of the active subtitle cue at a given playback timestamp in seconds.
 */
export function getActiveSubtitle(
  cues: readonly SubtitleCue[],
  currentSec: number,
): SubtitleCue | undefined {
  let lo = 0;
  let hi = cues.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const cue = cues[mid]!;
    if (currentSec < cue.startSec) {
      hi = mid - 1;
    } else if (currentSec >= cue.endSec) {
      lo = mid + 1;
    } else {
      return cue;
    }
  }
  return undefined;
}
