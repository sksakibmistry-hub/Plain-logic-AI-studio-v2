import React from 'react';
import { clamp01, progressInRange } from '@plain-logic/core';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SceneEnvelopeProps {
  /** Fade-in frames at scene start (default 10 frames = 0.33s). */
  fadeInFrames?: number;
  /** Fade-out frames at scene end (default 10 frames = 0.33s). */
  fadeOutFrames?: number;
  /** Skip fade-in on Scene 01 so frame 0 opens cleanly. */
  isFirst?: boolean;
  /** Skip fade-out on final scene if handled internally. */
  isLast?: boolean;
  children: React.ReactNode;
}

/**
 * Smooth documentary scene cross-dissolve wrapper so scenes transition seamlessly without hard jumps.
 */
export const SceneEnvelope: React.FC<SceneEnvelopeProps> = ({
  fadeInFrames = 10,
  fadeOutFrames = 10,
  isFirst = false,
  isLast = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterOpacity = isFirst ? 1 : progressInRange(frame, 0, fadeInFrames);
  const exitStart = Math.max(0, durationInFrames - fadeOutFrames);
  const exitOpacity = isLast
    ? 1 - progressInRange(frame, Math.max(0, durationInFrames - 20), 20)
    : 1 - progressInRange(frame, exitStart, fadeOutFrames);

  const opacity = clamp01(Math.min(enterOpacity, exitOpacity));

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
