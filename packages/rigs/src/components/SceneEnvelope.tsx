import React from 'react';
import {
  clamp01,
  easeInOutCubic,
  lerp,
  progressInRange,
  type TransitionType,
} from '@plain-logic/core';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SceneEnvelopeProps {
  /** Smooth ease-in frames at scene start (default 15 frames = 0.5s). */
  fadeInFrames?: number;
  /** Smooth ease-out frames at scene end (default 15 frames = 0.5s). */
  fadeOutFrames?: number;
  /** Transition style into this scene. */
  transition?: TransitionType;
  /** Skip ease-in on Scene 01 so frame 0 opens cleanly. */
  isFirst?: boolean;
  /** Gentle long fade on final scene. */
  isLast?: boolean;
  children: React.ReactNode;
}

/**
 * Smooth ease-in and ease-out documentary scene transition wrapper
 * supporting crossfade, slide-left, slide-up, zoom-through, and wipe-right.
 */
export const SceneEnvelope: React.FC<SceneEnvelopeProps> = ({
  fadeInFrames = 15,
  fadeOutFrames = 15,
  transition = 'crossfade',
  isFirst = false,
  isLast = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const enterT = isFirst ? 1 : easeInOutCubic(progressInRange(frame, 0, fadeInFrames));
  const exitFrames = isLast ? 26 : fadeOutFrames;
  const exitStart = Math.max(0, durationInFrames - exitFrames);
  const exitT = 1 - easeInOutCubic(progressInRange(frame, exitStart, exitFrames));

  const opacity = clamp01(Math.min(enterT, exitT));

  let translateX = 0;
  let translateY = 0;
  let scale = 1;
  let clipPath: string | undefined;

  if (!isFirst && enterT < 1) {
    switch (transition) {
      case 'slide-left':
        translateX = lerp(90, 0, enterT);
        break;
      case 'slide-up':
        translateY = lerp(75, 0, enterT);
        break;
      case 'zoom-through':
        scale = lerp(0.92, 1, enterT);
        break;
      case 'wipe-right':
        clipPath = `inset(0 ${(1 - enterT) * 100}% 0 0)`;
        break;
      case 'crossfade':
      default:
        scale = lerp(0.985, 1, enterT);
        break;
    }
  } else if (!isLast && exitT < 1) {
    scale = lerp(1.012, 1, exitT);
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        transformOrigin: '50% 50%',
        ...(clipPath ? { clipPath } : {}),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
