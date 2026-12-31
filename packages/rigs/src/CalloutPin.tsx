import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  PLAIN_LOGIC_THEME,
  SPRING_PRESETS,
  VIDEO_CONFIG,
  type CalloutPinSpec,
} from '@plain-logic/core';
import { useScenePalette } from './ParallaxStage';

export interface CalloutPinProps {
  callout: CalloutPinSpec;
  appearAtFrame: number;
  accentColor?: string;
}

const DIRECTION_OFFSETS: Record<CalloutPinSpec['direction'], { dx: number; dy: number }> = {
  right: { dx: 110, dy: -46 },
  left: { dx: -110, dy: -46 },
  up: { dx: 0, dy: -110 },
  down: { dx: 0, dy: 110 },
};

/**
 * Minimalist leader-line callout anchored in 1920x1080 SVG coordinates.
 * Automatically adapts ink and anchor contrast to light or dark scene backgrounds.
 */
export const CalloutPin: React.FC<CalloutPinProps> = ({
  callout,
  appearAtFrame,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = useScenePalette();
  const resolvedAccent = accentColor ?? palette.accentPrimary;

  const progress = spring({
    frame: Math.max(0, frame - appearAtFrame),
    fps,
    config: SPRING_PRESETS.calloutReveal,
  });

  if (frame < appearAtFrame) {
    return null;
  }

  const x = callout.anchorX * VIDEO_CONFIG.width;
  const y = callout.anchorY * VIDEO_CONFIG.height;
  const offset = DIRECTION_OFFSETS[callout.direction];
  const elbowX = x + offset.dx;
  const elbowY = y + offset.dy;
  const tailX = callout.direction === 'left' ? elbowX - 36 : elbowX + 36;
  const textAnchor = callout.direction === 'left' ? 'end' : 'start';
  const labelX = callout.direction === 'left' ? tailX - 14 : tailX + 14;

  return (
    <g opacity={progress}>
      <circle cx={x} cy={y} r={14 * progress} fill={resolvedAccent} opacity={0.22} />
      <circle
        cx={x}
        cy={y}
        r={6}
        fill={resolvedAccent}
        stroke={palette.isDark ? '#0B1220' : '#FFFFFF'}
        strokeWidth={2.5}
      />
      <polyline
        points={`${x},${y} ${elbowX},${elbowY} ${tailX},${elbowY}`}
        fill="none"
        stroke={resolvedAccent}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={labelX}
        y={elbowY + 7}
        textAnchor={textAnchor}
        fill={palette.inkPrimary}
        fontSize={PLAIN_LOGIC_THEME.typography.labelSize}
        fontWeight={600}
        fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}
        letterSpacing="0.02em"
      >
        {callout.label}
      </text>
    </g>
  );
};
