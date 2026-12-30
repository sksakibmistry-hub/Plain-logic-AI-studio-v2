/**
 * Baseline video format constants and deterministic time conversion helpers.
 */
export const VIDEO_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  aspectRatio: '16:9',
} as const;

/**
 * Convert seconds to an integer frame count using deterministic rounding.
 */
export function secondsToFrames(seconds: number, fps: number = VIDEO_CONFIG.fps): number {
  if (!Number.isFinite(seconds) || seconds < 0) {
    throw new RangeError(`seconds must be a non-negative finite number, received ${seconds}`);
  }
  if (!Number.isFinite(fps) || fps <= 0) {
    throw new RangeError(`fps must be a positive finite number, received ${fps}`);
  }
  return Math.round(seconds * fps);
}

/**
 * Convert a frame index to milliseconds.
 */
export function framesToMs(frames: number, fps: number = VIDEO_CONFIG.fps): number {
  if (!Number.isFinite(frames) || frames < 0) {
    throw new RangeError(`frames must be a non-negative finite number, received ${frames}`);
  }
  if (!Number.isFinite(fps) || fps <= 0) {
    throw new RangeError(`fps must be a positive finite number, received ${fps}`);
  }
  return (frames / fps) * 1000;
}

/**
 * Convert milliseconds to an integer frame index.
 */
export function msToFrames(ms: number, fps: number = VIDEO_CONFIG.fps): number {
  return secondsToFrames(ms / 1000, fps);
}
