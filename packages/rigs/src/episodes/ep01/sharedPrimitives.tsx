import React from 'react';
import { PLAIN_LOGIC_THEME } from '@plain-logic/core';

/**
 * Reusable vector Sun with subtle breathing corona rays.
 */
export const SunDisc: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  frame: number;
  opacity?: number;
}> = ({ cx, cy, r = 56, frame, opacity = 1 }) => {
  const pulse = 1 + Math.sin(frame * 0.06) * 0.05;
  const rayRot = frame * 0.25;
  const rayAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <g opacity={opacity} transform={`translate(${cx} ${cy})`}>
      <circle r={r * 1.9 * pulse} fill="rgba(245, 158, 11, 0.14)" />
      <circle r={r * 1.35 * pulse} fill="rgba(245, 158, 11, 0.24)" />
      <g transform={`rotate(${rayRot})`}>
        {rayAngles.map((a) => (
          <line
            key={a}
            x1={0}
            y1={-r * 1.25}
            x2={0}
            y2={-r * 1.65}
            stroke={PLAIN_LOGIC_THEME.colors.accentAmber}
            strokeWidth={3.5}
            strokeLinecap="round"
            transform={`rotate(${a})`}
            opacity={0.75}
          />
        ))}
      </g>
      <circle r={r} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
    </g>
  );
};

/**
 * Reusable clean 3-blade rotor assembly rotating smoothly around (cx, cy).
 */
export const WindRotor: React.FC<{
  cx: number;
  cy: number;
  bladeLength: number;
  rotationDeg: number;
  strokeColor?: string;
}> = ({ cx, cy, bladeLength, rotationDeg, strokeColor = PLAIN_LOGIC_THEME.colors.inkPrimary }) => {
  const angles = [0, 120, 240];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotationDeg})`}>
      {angles.map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M -6 0 C -9 ${-bladeLength * 0.35} -5 ${-bladeLength * 0.78} 0 ${-bladeLength} C 6 ${-bladeLength * 0.75} 8 ${-bladeLength * 0.3} 4 0 Z`}
          fill="#E2E8F0"
          stroke={strokeColor}
          strokeWidth={2}
        />
      ))}
      <circle r={11} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
    </g>
  );
};

/**
 * Animated electricity packets flowing along a quadratic or polyline path via SVG strokeDashoffset.
 */
export const EnergyFlowPath: React.FC<{
  d: string;
  frame: number;
  speed?: number;
  color?: string;
  width?: number;
  opacity?: number;
}> = ({
  d,
  frame,
  speed = 4,
  color = PLAIN_LOGIC_THEME.colors.accentCyan,
  width = 4,
  opacity = 1,
}) => {
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeOpacity={0.22} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeDasharray="16 28"
        strokeDashoffset={-frame * speed}
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Soft vector cloud shape positioned at (cx, cy).
 */
export const CloudVector: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  fill?: string;
  opacity?: number;
}> = ({ cx, cy, scale = 1, fill = '#94A3B8', opacity = 0.85 }) => (
  <g transform={`translate(${cx} ${cy}) scale(${scale})`} opacity={opacity}>
    <path
      d="M -90 25 C -115 25 -132 5 -125 -18 C -118 -40 -95 -48 -76 -40 C -64 -70 -26 -82 6 -66 C 24 -76 58 -68 68 -42 C 94 -46 118 -26 116 0 C 114 18 98 25 80 25 Z"
      fill={fill}
    />
  </g>
);

/**
 * Minimalist horizontal output bar used in intermittency & grid balance scenes.
 */
export const OutputMeter: React.FC<{
  x: number;
  y: number;
  width?: number;
  label: string;
  ratio: number;
  color?: string;
}> = ({
  x,
  y,
  width = 260,
  label,
  ratio,
  color = PLAIN_LOGIC_THEME.colors.accentCyan,
}) => {
  const clamped = Math.max(0, Math.min(1, ratio));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={64}
        rx={12}
        fill="rgba(15, 23, 42, 0.82)"
        stroke="rgba(148, 163, 184, 0.25)"
        strokeWidth={1.5}
      />
      <text
        x={16}
        y={25}
        fill={PLAIN_LOGIC_THEME.colors.inkMuted}
        fontSize={14}
        fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
        letterSpacing="0.08em"
      >
        {label.toUpperCase()}
      </text>
      <text
        x={width - 16}
        y={25}
        textAnchor="end"
        fill={color}
        fontSize={15}
        fontWeight={700}
        fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
      >
        {Math.round(clamped * 100)}%
      </text>
      <rect x={16} y={38} width={width - 32} height={10} rx={5} fill="rgba(148, 163, 184, 0.18)" />
      <rect x={16} y={38} width={(width - 32) * clamped} height={10} rx={5} fill={color} />
    </g>
  );
};
