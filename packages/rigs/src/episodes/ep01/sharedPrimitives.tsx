import React from 'react';
import { PLAIN_LOGIC_THEME } from '@plain-logic/core';
import { Img, staticFile } from 'remotion';
import { useScenePalette } from '../../ParallaxStage';

/**
 * Shared SVG filter definitions for Soft 3D depth, Cut-Paper torn edges, and Hand-Drawn ink wobble.
 */
export const StyleFilterDefs: React.FC = () => (
  <defs>
    <filter id="soft3dShadow" x="-25%" y="-25%" width="150%" height="160%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#5B46A8" floodOpacity="0.22" />
    </filter>
    <filter id="cleanShadow" x="-20%" y="-20%" width="140%" height="150%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0F172A" floodOpacity="0.12" />
    </filter>
    <filter id="paperShadow" x="-20%" y="-20%" width="150%" height="160%">
      <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#574730" floodOpacity="0.20" />
    </filter>
    <filter id="paperDeckle" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id="handSketch" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" result="sketchNoise" />
      <feDisplacementMap in="SourceGraphic" in2="sketchNoise" scale="3" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <radialGradient id="soft3dPurpleOrb" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#C4B5FD" />
      <stop offset="55%" stopColor="#7C3AED" />
      <stop offset="100%" stopColor="#4C1D95" />
    </radialGradient>
    <radialGradient id="soft3dCyanOrb" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#BAE6FD" />
      <stop offset="55%" stopColor="#0EA5E9" />
      <stop offset="100%" stopColor="#0369A1" />
    </radialGradient>
    <radialGradient id="soft3dAmberOrb" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stopColor="#FDE68A" />
      <stop offset="55%" stopColor="#F97316" />
      <stop offset="100%" stopColor="#C2410C" />
    </radialGradient>
  </defs>
);

/**
 * Framed documentary photograph or custom PNG/JPG illustration rendered with Remotion <Img>
 * so headless Chromium always awaits asset decode, plus gentle Ken Burns motion.
 */
export const MediaFrame: React.FC<{
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius?: number;
  zoom?: number;
  panX?: number;
  panY?: number;
  opacity?: number;
  borderColor?: string;
  shadow?: string;
}> = ({
  src,
  x,
  y,
  width,
  height,
  borderRadius = 24,
  zoom = 1.04,
  panX = 0,
  panY = 0,
  opacity = 1,
  borderColor = 'rgba(148, 163, 184, 0.35)',
  shadow = '0 20px 44px rgba(15, 23, 42, 0.16)',
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width,
      height,
      borderRadius,
      overflow: 'hidden',
      opacity,
      border: `2.5px solid ${borderColor}`,
      boxShadow: shadow,
      backgroundColor: '#0F172A',
    }}
  >
    <Img
      src={staticFile(src)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transform: `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`,
        transformOrigin: '50% 50%',
      }}
    />
  </div>
);

/**
 * Soft 3D transparent Fluent Emoji sprite rendered via Remotion <Img> with optional floating motion.
 */
export const EmojiSprite: React.FC<{
  name: string;
  cx: number;
  cy: number;
  size: number;
  scale?: number;
  opacity?: number;
  rotateDeg?: number;
}> = ({ name, cx, cy, size, scale = 1, opacity = 1, rotateDeg = 0 }) => (
  <div
    style={{
      position: 'absolute',
      left: cx - size / 2,
      top: cy - size / 2,
      width: size,
      height: size,
      opacity,
      transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
      transformOrigin: '50% 50%',
      pointerEvents: 'none',
      filter: 'drop-shadow(0 12px 18px rgba(76, 29, 149, 0.18))',
    }}
  >
    <Img
      src={staticFile(`emojis/${name}.png`)}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
      }}
    />
  </div>
);

/**
 * Floating lavender-white rounded isometric tile pedestal.
 */
export const IsoPedestal: React.FC<{
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  depth?: number;
  fillTop?: string;
  fillSide?: string;
}> = ({
  cx,
  cy,
  rx = 140,
  ry = 74,
  depth = 24,
  fillTop = '#F4F2FC',
  fillSide = '#DDD7F3',
}) => (
  <g transform={`translate(${cx} ${cy})`} filter="url(#soft3dShadow)">
    <path
      d={`M ${-rx} 0 L ${-rx} ${depth} A ${rx} ${ry} 0 0 0 ${rx} ${depth} L ${rx} 0 Z`}
      fill={fillSide}
    />
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={fillTop} stroke="#E5E0F8" strokeWidth={2} />
  </g>
);

/**
 * Layered cut-paper card with torn/deckle edge aesthetic and soft craft shadow.
 */
export const PaperCard: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill?: string;
}> = ({ x, y, w, h, fill = '#FFFDF7' }) => (
  <g filter="url(#paperShadow)">
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={18}
      fill={fill}
      stroke="#E6DEC8"
      strokeWidth={2}
      filter="url(#paperDeckle)"
    />
  </g>
);

/**
 * Reusable vector Sun with subtle breathing corona rays.
 */
export const SunDisc: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  frame: number;
  opacity?: number;
  outline?: boolean;
}> = ({ cx, cy, r = 56, frame, opacity = 1, outline = false }) => {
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
            opacity={0.85}
          />
        ))}
      </g>
      <circle
        r={r}
        fill={PLAIN_LOGIC_THEME.colors.accentAmber}
        stroke={outline ? '#1E293B' : 'none'}
        strokeWidth={outline ? 3 : 0}
      />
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
  bladeFill?: string;
  strokeColor?: string;
}> = ({
  cx,
  cy,
  bladeLength,
  rotationDeg,
  bladeFill = '#F8FAFC',
  strokeColor = '#1E293B',
}) => {
  const angles = [0, 120, 240];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotationDeg})`}>
      {angles.map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M -6 0 C -9 ${-bladeLength * 0.35} -5 ${-bladeLength * 0.78} 0 ${-bladeLength} C 6 ${-bladeLength * 0.75} 8 ${-bladeLength * 0.3} 4 0 Z`}
          fill={bladeFill}
          stroke={strokeColor}
          strokeWidth={2}
        />
      ))}
      <circle r={11} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
    </g>
  );
};

/**
 * Animated electricity/flow packets moving along an SVG path.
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
}) => (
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

/**
 * Soft vector cloud shape positioned at (cx, cy).
 */
export const CloudVector: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  fill?: string;
  stroke?: string;
  opacity?: number;
}> = ({ cx, cy, scale = 1, fill = '#94A3B8', stroke = 'none', opacity = 0.88 }) => (
  <g transform={`translate(${cx} ${cy}) scale(${scale})`} opacity={opacity}>
    <path
      d="M -90 25 C -115 25 -132 5 -125 -18 C -118 -40 -95 -48 -76 -40 C -64 -70 -26 -82 6 -66 C 24 -76 58 -68 68 -42 C 94 -46 118 -26 116 0 C 114 18 98 25 80 25 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke === 'none' ? 0 : 2.5}
    />
  </g>
);

/**
 * Theme-aware horizontal output gauge for intermittency & grid balance scenes.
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
  color,
}) => {
  const palette = useScenePalette();
  const resolvedColor = color ?? palette.accentPrimary;
  const clamped = Math.max(0, Math.min(1, ratio));

  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={64}
        rx={12}
        fill={palette.isDark ? 'rgba(15, 23, 42, 0.84)' : '#FFFFFF'}
        stroke={palette.isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.16)'}
        strokeWidth={1.8}
        filter={palette.isDark ? undefined : 'url(#cleanShadow)'}
      />
      <text
        x={16}
        y={25}
        fill={palette.inkMuted}
        fontSize={14}
        fontWeight={600}
        fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
        letterSpacing="0.08em"
      >
        {label.toUpperCase()}
      </text>
      <text
        x={width - 16}
        y={25}
        textAnchor="end"
        fill={resolvedColor}
        fontSize={15}
        fontWeight={700}
        fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
      >
        {Math.round(clamped * 100)}%
      </text>
      <rect
        x={16}
        y={38}
        width={width - 32}
        height={10}
        rx={5}
        fill={palette.isDark ? 'rgba(148, 163, 184, 0.18)' : '#E2E8F0'}
      />
      <rect x={16} y={38} width={(width - 32) * clamped} height={10} rx={5} fill={resolvedColor} />
    </g>
  );
};
