import React, { createContext, useContext } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  easeInOutCubic,
  lerp,
  PLAIN_LOGIC_THEME,
  STYLE_PALETTES,
  type StylePalette,
  type VisualStyle,
} from '@plain-logic/core';

const SceneStyleContext = createContext<StylePalette>(STYLE_PALETTES['white-on-navy']);

export function useScenePalette(): StylePalette {
  return useContext(SceneStyleContext);
}

export interface ParallaxStageProps {
  /** Subtle horizontal drift across the scene in pixels for depth separation. */
  driftPx?: number;
  visualStyle?: VisualStyle;
  background?: React.ReactNode;
  midground: React.ReactNode;
  foreground?: React.ReactNode;
}

/**
 * Three-plane documentary stage supporting multiple visual art directions
 * (White on Navy, Classic Clean, Isometric, Cut Paper Collage, Soft 3D Purple, Hand-Drawn).
 */
export const ParallaxStage: React.FC<ParallaxStageProps> = ({
  driftPx = 28,
  visualStyle = 'white-on-navy',
  background,
  midground,
  foreground,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const palette = STYLE_PALETTES[visualStyle];

  const progress = easeInOutCubic(durationInFrames > 1 ? frame / (durationInFrames - 1) : 1);
  const bgShift = lerp(driftPx * 0.35, -driftPx * 0.35, progress);
  const mgShift = lerp(driftPx * 0.1, -driftPx * 0.1, progress);
  const fgShift = lerp(-driftPx * 0.45, driftPx * 0.45, progress);
  const patternId = `pl-grid-${visualStyle}`;

  return (
    <SceneStyleContext.Provider value={palette}>
      <AbsoluteFill
        style={{
          background: palette.backgroundCss,
          fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
          color: palette.inkPrimary,
        }}
      >
        {/* Background depth plane */}
        <AbsoluteFill style={{ transform: `translate3d(${bgShift}px, 0, 0)` }}>
          {visualStyle !== 'classic-clean' && visualStyle !== 'isometric' && (
            <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ opacity: palette.isDark ? 0.28 : 0.45 }}>
              <defs>
                <pattern id={patternId} width="80" height="80" patternUnits="userSpaceOnUse">
                  <path
                    d="M 80 0 L 0 0 0 80"
                    fill="none"
                    stroke={palette.gridStroke}
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="1920" height="1080" fill={`url(#${patternId})`} />
            </svg>
          )}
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
              background: palette.vignetteCss,
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneStyleContext.Provider>
  );
};
