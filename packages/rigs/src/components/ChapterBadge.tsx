import React from 'react';
import { PLAIN_LOGIC_THEME, SPRING_PRESETS, progressInRange } from '@plain-logic/core';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { useScenePalette } from '../ParallaxStage';

export interface ChapterBadgeProps {
  chapterNumber: string;
  label: string;
  accentColor?: string;
}

/**
 * Restrained top-left documentary chapter marker that adapts automatically to light/dark themes.
 */
export const ChapterBadge: React.FC<ChapterBadgeProps> = ({
  chapterNumber,
  label,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = useScenePalette();
  const resolvedAccent = accentColor ?? palette.accentPrimary;

  const enter = spring({
    frame,
    fps,
    config: SPRING_PRESETS.documentaryCamera,
  });

  const settle = progressInRange(frame, Math.round(3.2 * fps), Math.round(0.8 * fps));
  const opacity = enter * (1 - settle * 0.45);

  return (
    <div
      style={{
        position: 'absolute',
        top: 44,
        left: 60,
        opacity,
        transform: `translate3d(${(1 - enter) * -18}px, 0, 0)`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 4,
          height: 28,
          borderRadius: 2,
          backgroundColor: resolvedAccent,
        }}
      />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span
          style={{
            fontFamily: PLAIN_LOGIC_THEME.typography.monoFont,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: resolvedAccent,
          }}
        >
          Plain Logic · {chapterNumber}
        </span>
        <span
          style={{
            fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
            fontSize: 22,
            fontWeight: 700,
            color: palette.inkPrimary,
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
