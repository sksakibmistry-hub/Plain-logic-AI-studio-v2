import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  EpisodeManifestSchema,
  PLAIN_LOGIC_THEME,
  SPRING_PRESETS,
  VIDEO_CONFIG,
  type EpisodeManifest,
} from '@plain-logic/core';
import { CalloutPin } from './CalloutPin';
import { CameraRig } from './CameraRig';
import { ParallaxStage } from './ParallaxStage';

export const DEMO_EPISODE_MANIFEST: EpisodeManifest = EpisodeManifestSchema.parse({
  id: 'phase0-pump-cutaway',
  title: 'How a Centrifugal Pump Builds Pressure',
  fps: VIDEO_CONFIG.fps,
  width: VIDEO_CONFIG.width,
  height: VIDEO_CONFIG.height,
  scenes: [
    {
      id: 'scene-impeller-acceleration',
      title: 'Centrifugal Impeller Energy Transfer',
      focalSubject: 'Curved impeller rotating inside an expanding volute casing',
      primaryAction: 'Flings intake fluid radially outward into a widening pressure chamber',
      learningGoal: 'Explain how rotational velocity transforms into discharge pressure',
      rigType: 'engineering-cutaway',
      durationSec: 6,
      camera: {
        startZoom: 0.96,
        endZoom: 1.08,
        startX: -24,
        startY: 10,
        endX: 12,
        endY: -6,
      },
      callouts: [
        {
          id: 'impeller',
          label: 'Curved impeller vanes',
          anchorX: 0.45,
          anchorY: 0.47,
          direction: 'left',
        },
        {
          id: 'volute',
          label: 'Expanding volute',
          anchorX: 0.62,
          anchorY: 0.34,
          direction: 'right',
        },
      ],
    },
  ],
});

const BLADE_ANGLES = [0, 60, 120, 180, 240, 300] as const;
const PARTICLE_SEEDS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

/**
 * Phase 0 smoke composition demonstrating ONE SCENE = ONE IDEA:
 * one focal engineering cutaway, one continuous mechanical action, minimal callouts.
 */
export const DemoEpisode: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = DEMO_EPISODE_MANIFEST.scenes[0]!;

  const introReveal = spring({
    frame,
    fps,
    config: SPRING_PRESETS.documentaryCamera,
  });

  const rotationDeg = frame * 4.5;
  const pressureGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.45, 0.85]);

  return (
    <ParallaxStage
      driftPx={30}
      midground={
        <CameraRig camera={scene.camera}>
          <svg
            viewBox="0 0 1920 1080"
            width="100%"
            height="100%"
            style={{ opacity: introReveal }}
          >
            <defs>
              <radialGradient id="voluteFluid" cx="46%" cy="54%" r="52%">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.28" />
                <stop offset="68%" stopColor="#0284C7" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity={pressureGlow * 0.55} />
              </radialGradient>
              <linearGradient id="casingMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="bladeMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#64748B" />
              </linearGradient>
              <filter id="cutawayShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="22" stdDeviation="20" floodColor="#020617" floodOpacity="0.7" />
              </filter>
            </defs>

            {/* Volute outer cutaway housing + vertical discharge neck */}
            <g filter="url(#cutawayShadow)">
              <path
                d="M 1070 150 L 1220 150 L 1220 470 C 1220 680 1075 815 885 815 C 700 815 585 685 585 540 C 585 375 725 275 885 275 C 975 275 1035 305 1070 355 Z"
                fill="url(#casingMetal)"
                stroke="#64748B"
                strokeWidth="6"
              />
              {/* Expanding internal fluid channel */}
              <path
                d="M 1105 170 L 1185 170 L 1185 480 C 1185 655 1055 775 885 775 C 730 775 628 665 628 540 C 628 400 750 315 885 315 C 985 315 1060 365 1105 445 Z"
                fill="url(#voluteFluid)"
                stroke={PLAIN_LOGIC_THEME.colors.accentCyan}
                strokeWidth="2.5"
                strokeOpacity="0.65"
              />
            </g>

            {/* Animated radial fluid particles moving outward and up the discharge outlet */}
            {PARTICLE_SEEDS.map((seed) => {
              const t = ((frame + seed * 11) % 60) / 60;
              const angle = (seed * 45 + t * 220) * (Math.PI / 180);
              const radius = 58 + t * 185;
              const isDischarging = t > 0.78;
              const px = isDischarging
                ? 1145 + Math.sin(seed * 2) * 16
                : 885 + Math.cos(angle) * radius;
              const py = isDischarging
                ? 440 - ((t - 0.78) / 0.22) * 260
                : 540 + Math.sin(angle) * radius;

              return (
                <circle
                  key={seed}
                  cx={px}
                  cy={py}
                  r={7 - t * 2}
                  fill={isDischarging ? PLAIN_LOGIC_THEME.colors.accentAmber : '#7DD3FC'}
                  opacity={Math.sin(t * Math.PI)}
                />
              );
            })}

            {/* Rotating impeller assembly centered at (885, 540) */}
            <g transform={`translate(885 540) rotate(${rotationDeg})`}>
              <circle
                cx={0}
                cy={0}
                r={175}
                fill="none"
                stroke="rgba(226, 232, 240, 0.22)"
                strokeWidth="2"
                strokeDasharray="10 8"
              />
              {BLADE_ANGLES.map((angle) => (
                <path
                  key={angle}
                  transform={`rotate(${angle})`}
                  d="M 28 -10 Q 98 -42 168 -14 L 160 8 Q 92 -14 26 12 Z"
                  fill="url(#bladeMetal)"
                  stroke="#0F172A"
                  strokeWidth="2.5"
                />
              ))}
              {/* Suction eye / shaft hub */}
              <circle
                cx={0}
                cy={0}
                r={46}
                fill="#0F172A"
                stroke={PLAIN_LOGIC_THEME.colors.accentCyan}
                strokeWidth="4"
              />
              <circle cx={0} cy={0} r={16} fill={PLAIN_LOGIC_THEME.colors.accentCyan} />
            </g>

            {/* Minimalist documentary callout pins */}
            {scene.callouts[0] && (
              <CalloutPin
                callout={scene.callouts[0]}
                appearAtFrame={22}
                accentColor={PLAIN_LOGIC_THEME.colors.accentCyan}
              />
            )}
            {scene.callouts[1] && (
              <CalloutPin
                callout={scene.callouts[1]}
                appearAtFrame={54}
                accentColor={PLAIN_LOGIC_THEME.colors.accentAmber}
              />
            )}
          </svg>
        </CameraRig>
      }
      foreground={
        <div
          style={{
            position: 'absolute',
            left: 72,
            bottom: 58,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: PLAIN_LOGIC_THEME.typography.monoFont,
              fontSize: 16,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: PLAIN_LOGIC_THEME.colors.accentCyan,
            }}
          >
            Plain Logic Studio · 01
          </span>
          <span
            style={{
              fontSize: 30,
              fontWeight: 600,
              color: PLAIN_LOGIC_THEME.colors.inkPrimary,
            }}
          >
            {scene.title}
          </span>
        </div>
      }
    />
  );
};
