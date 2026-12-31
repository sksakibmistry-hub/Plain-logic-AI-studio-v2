import React from 'react';
import { clamp01, easeInOutCubic, lerp, progressInRange } from '@plain-logic/core';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SceneEnvelopeProps {
  /** Smooth ease-in frames at scene start (default 14 frames). */
  fadeInFrames?: number;
  /** Smooth ease-out frames at scene end (default 14 frames). */
  fadeOutFrames?: number;
  /** Skip ease-in on Scene 01 so frame 0 opens cleanly. */
  isFirst?: boolean;
  /** Gentle long fade on final scene. */
  isLast?: boolean;
  children: React.ReactNode;
}

/**
 * Smooth ease-in and ease-out documentary scene wrapper combining opacity crossfade with subtle scale motion.
 */
export const SceneEnvelope: React.FC<SceneEnvelopeProps> = ({
  fadeInFrames = 14,
  fadeOutFrames = 14,
  isFirst = false,
  isLast = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterT = isFirst ? 1 : easeInOutCubic(progressInRange(frame, 0, fadeInFrames));
  const exitFrames = isLast ? 24 : fadeOutFrames;
  const exitStart = Math.max(0, durationInFrames - exitFrames);
  const exitT = 1 - easeInOutCubic(progressInRange(frame, exitStart, exitFrames));

  const opacity = clamp01(Math.min(enterT, exitT));
  const enterScale = isFirst ? 1 : lerp(0.985, 1, enterT);
  const exitScale = isLast ? 1 : lerp(1.012, 1, exitT);
  const scale = enterT < 1 ? enterScale : exitScale;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
