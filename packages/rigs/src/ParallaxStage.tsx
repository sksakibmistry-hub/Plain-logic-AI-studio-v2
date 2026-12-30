import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { easeInOutCubic, lerp, PLAIN_LOGIC_THEME } from '@plain-logic/core';

export interface ParallaxStageProps {
  /** Subtle horizontal drift across the scene in pixels for depth separation. */
  driftPx?: number;
  background?: React.ReactNode;
  midground: React.ReactNode;
  foreground?: React.ReactNode;
}

/**
 * Three-plane documentary stage separating atmospheric backdrop, focal mechanics, and foreground vignette.
 */
export const ParallaxStage: React.FC<ParallaxStageProps> = ({
  driftPx = 28,
  background,
  midground,
  foreground,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = easeInOutCubic(durationInFrames > 1 ? frame / (durationInFrames - 1) : 1);
  const bgShift = lerp(driftPx * 0.35, -driftPx * 0.35, progress);
  const mgShift = lerp(driftPx * 0.1, -driftPx * 0.1, progress);
  const fgShift = lerp(-driftPx * 0.45, driftPx * 0.45, progress);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 42%, ${PLAIN_LOGIC_THEME.colors.canvasElevated} 0%, ${PLAIN_LOGIC_THEME.colors.canvasMid} 48%, ${PLAIN_LOGIC_THEME.colors.canvasDeep} 100%)`,
        fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
        color: PLAIN_LOGIC_THEME.colors.inkPrimary,
      }}
    >
      {/* Background depth plane */}
      <AbsoluteFill style={{ transform: `translate3d(${bgShift}px, 0, 0)` }}>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ opacity: 0.28 }}>
          <defs>
            <pattern id="pl-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke={PLAIN_LOGIC_THEME.colors.strokeSubtle}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#pl-grid)" />
        </svg>
        {background}
      </AbsoluteFill>

      {/* Midground focal plane */}
      <AbsoluteFill style={{ transform: `translate3d(${mgShift}px, 0, 0)` }}>
        {midground}
      </AbsoluteFill>

      {/* Foreground atmospheric depth & vignette */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${fgShift}px, 0, 0)`,
          pointerEvents: 'none',
        }}
      >
        {foreground}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, transparent 58%, rgba(4, 9, 20, 0.55) 100%)',
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
