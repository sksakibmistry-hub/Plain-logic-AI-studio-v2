/**
 * Pure deterministic easing curves and motion math.
 * Every function maps normalized time t in [0, 1] cleanly without wall-clock state.
 */
export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp01(t);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutQuart(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 4);
}

export function easeInOutQuint(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
}

/**
 * Normalized [0, 1] progress inside a frame window [startFrame, startFrame + durationFrames].
 */
export function progressInRange(
  frame: number,
  startFrame: number,
  durationFrames: number,
): number {
  if (durationFrames <= 0) {
    return frame >= startFrame ? 1 : 0;
  }
  return clamp01((frame - startFrame) / durationFrames);
}

/**
 * Named Remotion spring configs tuned for documentary motion rather than bouncy UI widgets.
 */
export const SPRING_PRESETS = {
  documentaryCamera: { damping: 26, stiffness: 90, mass: 1.2 },
  mechanicalSnap: { damping: 18, stiffness: 180, mass: 0.9 },
  calloutReveal: { damping: 22, stiffness: 140, mass: 0.8 },
  gentleFloat: { damping: 32, stiffness: 60, mass: 1.4 },
} as const;
