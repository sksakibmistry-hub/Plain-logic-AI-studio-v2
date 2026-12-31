import React from 'react';
import {
  getActiveSubtitle,
  PLAIN_LOGIC_THEME,
  progressInRange,
  type SubtitleCue,
} from '@plain-logic/core';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SubtitleBarProps {
  cues: readonly SubtitleCue[];
}

/**
 * Clean, mobile-legible documentary subtitle overlay synced to voiceover timestamps.
 */
export const SubtitleBar: React.FC<SubtitleBarProps> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const active = getActiveSubtitle(cues, currentSec);
  if (!active) {
    return null;
  }

  const startFrame = Math.round(active.startSec * fps);
  const endFrame = Math.round(active.endSec * fps);
  const fadeIn = progressInRange(frame, startFrame, 4);
  const fadeOut = 1 - progressInRange(frame, Math.max(startFrame, endFrame - 4), 4);
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 46,
        paddingLeft: 120,
        paddingRight: 120,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          opacity,
          transform: `translate3d(0, ${(1 - fadeIn) * 6}px, 0)`,
          maxWidth: 1180,
          padding: '12px 26px',
          borderRadius: 12,
          backgroundColor: 'rgba(8, 13, 25, 0.82)',
          border: '1px solid rgba(148, 163, 184, 0.22)',
          boxShadow: '0 10px 30px rgba(2, 6, 16, 0.55)',
          textAlign: 'center',
          fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
          fontSize: 30,
          fontWeight: 500,
          lineHeight: 1.38,
          letterSpacing: '0.01em',
          color: PLAIN_LOGIC_THEME.colors.inkPrimary,
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.65)',
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
