import React from 'react';
import {
  easeInOutCubic,
  lerp,
  PLAIN_LOGIC_THEME,
  progressInRange,
} from '@plain-logic/core';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { CalloutPin } from '../../CalloutPin';
import { CameraRig } from '../../CameraRig';
import { ParallaxStage } from '../../ParallaxStage';
import { ChapterBadge } from '../../components/ChapterBadge';
import { type SceneComponentProps } from './scenesPart1';
import {
  CloudVector,
  EnergyFlowPath,
  IsoPedestal,
  OutputMeter,
  StyleFilterDefs,
  SunDisc,
  WindRotor,
} from './sharedPrimitives';

/**
 * Scene 17 (03:36 - 04:01) · White on Navy: Deep subterranean geological cutaway + heated steam well.
 */
export const Scene17GeothermalCrust: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sunFadeOut = 1 - progressInRange(frame, Math.round(3 * fps), Math.round(2 * fps));
  const descent = easeInOutCubic(progressInRange(frame, Math.round(5 * fps), Math.round(5 * fps)));
  const steamRise = progressInRange(frame, Math.round(16 * fps), Math.round(4 * fps));
  const worldShiftY = lerp(180, -70, descent);

  return (
    <ParallaxStage
      driftPx={16}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {sunFadeOut > 0.02 && <SunDisc cx={1480} cy={170} r={46} frame={frame} opacity={sunFadeOut} />}

            <g transform={`translate(0 ${worldShiftY})`}>
              <line x1={100} y1={320} x2={1820} y2={320} stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={4} />
              <rect x={920} y={220} width={280} height={100} rx={10} fill="#1E293B" stroke="#E2E8F0" strokeWidth={3} />
              <rect x={100} y={320} width={1720} height={220} fill="#172033" />
              <rect x={100} y={540} width={1720} height={260} fill="#261B2A" />
              <rect x={100} y={800} width={1720} height={280} fill="#451A1A" />
              <ellipse cx={960} cy={830} rx={420} ry={90} fill={PLAIN_LOGIC_THEME.colors.accentCoral} fillOpacity={0.32} />
              <ellipse cx={960} cy={780} rx={300} ry={58} fill="#0284C7" fillOpacity={0.35} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={2} />
              <EnergyFlowPath d="M 760 320 L 760 760" frame={frame} speed={4} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={12} />
              <EnergyFlowPath
                d="M 1120 770 L 1120 290"
                frame={frame}
                speed={7}
                color={PLAIN_LOGIC_THEME.colors.accentAmber}
                width={14}
                opacity={0.3 + steamRise * 0.7}
              />
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(13 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentCoral} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(18 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="05" label="Geothermal Energy" accentColor={PLAIN_LOGIC_THEME.colors.accentCoral} />}
    />
  );
};

/**
 * Scene 18 (04:01 - 04:19) · Classic Clean (Pure White):
 * 24/7 baseload turbine running beneath day/night cycles + deep drill challenge.
 */
export const Scene18GeothermalPlant: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const skyAngle = (frame / (fps * 8)) * Math.PI * 2;
  const isDay = Math.sin(skyAngle) >= 0;
  const drillProgress = easeInOutCubic(progressInRange(frame, Math.round(11 * fps), Math.round(5 * fps)));
  const drillY = lerp(520, 860, drillProgress);

  return (
    <ParallaxStage
      driftPx={16}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />

            <g transform="translate(360 190)" filter="url(#cleanShadow)">
              <rect x={-140} y={-80} width={280} height={150} rx={18} fill="#FFFFFF" stroke="#1E293B" strokeWidth={2.5} />
              {isDay ? (
                <SunDisc cx={-35} cy={-5} r={34} frame={frame} outline />
              ) : (
                <path d="M -30 -35 A 32 32 0 1 0 -2 18 A 25 25 0 1 1 -30 -35 Z" fill="#FDE68A" stroke="#1E293B" strokeWidth={2} />
              )}
              <CloudVector cx={55} cy={5} scale={0.55} fill="#E2E8F0" stroke="#475569" />
            </g>

            <line x1={120} y1={560} x2={1800} y2={560} stroke="#CBD5E1" strokeWidth={3} />
            <g transform="translate(680 340)" filter="url(#cleanShadow)">
              <rect x={0} y={40} width={340} height={180} rx={18} fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
              <g transform={`translate(115 130) rotate(${frame * 7})`}>
                <circle r={42} fill="#FEF3C7" stroke="#EA580C" strokeWidth={5} strokeDasharray="10 6" />
              </g>
              <rect x={210} y={85} width={90} height={90} rx={12} fill="#EFF6FF" stroke="#2563EB" strokeWidth={3} />
              <EnergyFlowPath d="M 300 130 L 520 130" frame={frame} speed={6} color="#2563EB" width={5} />
            </g>

            <OutputMeter x={1220} y={390} width={340} label="24/7 Baseload" ratio={1} color="#10B981" />

            {drillProgress > 0.02 && (
              <g>
                <rect x={420} y={560} width={300} height={380} rx={12} fill="#FEE2E2" fillOpacity={0.55} stroke="#E11D48" strokeOpacity={0.35} strokeWidth={2} />
                <line x1={570} y1={520} x2={570} y2={drillY} stroke="#1E293B" strokeWidth={8} />
                <polygon points={`555,${drillY} 585,${drillY} 570,${drillY + 34}`} fill="#E11D48" />
              </g>
            )}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(5 * fps)} accentColor="#10B981" />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 19 (04:19 - 04:53) · Soft 3D Purple (Soft Lavender Mist):
 * Glossy 3D Earth + Moon pulling tidal bulges -> underwater turbine + predictable tide wave.
 */
export const Scene19TidalGravity: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const underwaterMix = easeInOutCubic(progressInRange(frame, Math.round(19 * fps), Math.round(2 * fps)));
  const moonAngle = frame * 0.018;
  const moonX = 960 + Math.cos(moonAngle) * 420;
  const moonY = 470 + Math.sin(moonAngle) * 180;
  const tideCurrentRot = Math.sin(frame * 0.05) * 320 + frame * 3;

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />

            {underwaterMix < 0.98 && (
              <g opacity={1 - underwaterMix} filter="url(#soft3dShadow)">
                <g transform={`translate(960 520) rotate(${(moonAngle * 180) / Math.PI})`}>
                  <ellipse rx={245} ry={170} fill="rgba(14, 165, 233, 0.24)" stroke="#0EA5E9" strokeWidth={3} />
                </g>
                <circle cx={960} cy={520} r={130} fill="url(#soft3dCyanOrb)" />
                <line x1={960} y1={520} x2={moonX} y2={moonY} stroke="#7C3AED" strokeWidth={3} strokeDasharray="8 8" strokeOpacity={0.55} />
                <circle cx={moonX} cy={moonY} r={36} fill="url(#soft3dPurpleOrb)" />
              </g>
            )}

            {underwaterMix > 0.02 && (
              <g opacity={underwaterMix}>
                <rect x={120} y={230} width={1680} height={680} rx={36} fill="#E0F2FE" stroke="#BAE6FD" strokeWidth={3} filter="url(#soft3dShadow)" />
                <line x1={160} y1={820} x2={1760} y2={820} stroke="#7C3AED" strokeOpacity={0.35} strokeWidth={8} strokeLinecap="round" />

                {[470, 560, 650].map((cy) => (
                  <EnergyFlowPath key={cy} d={`M 240 ${cy} L 1420 ${cy}`} frame={frame} speed={5} color="#0284C7" width={4} />
                ))}

                <rect x={750} y={620} width={44} height={200} rx={12} fill="#7C3AED" />
                <WindRotor cx={772} cy={575} bladeLength={135} rotationDeg={tideCurrentRot} bladeFill="#FFFFFF" strokeColor="#7C3AED" />

                <g transform="translate(1160 280)" filter="url(#soft3dShadow)">
                  <rect width={540} height={190} rx={20} fill="#FFFFFF" stroke="#C4B5FD" strokeWidth={2.5} />
                  <text x={28} y={44} fill="#7C3AED" fontSize={18} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                    PREDICTABLE TIDAL CYCLE
                  </text>
                  <path d="M 32 125 Q 112 55 192 125 T 352 125 T 508 125" fill="none" stroke="#10B981" strokeWidth={5} strokeLinecap="round" />
                </g>
              </g>
            )}

            {underwaterMix < 0.3 && scene.callouts[0] && (
              <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor="#7C3AED" />
            )}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="06" label="Ocean Energy" accentColor="#7C3AED" />}
    />
  );
};

/**
 * Scene 20 (04:53 - 05:25) · Soft 3D Purple (Soft Lavender Mist):
 * Floating glossy wave attenuator + Soft 3D OTEC ocean thermal column.
 */
export const Scene20WaveOtec: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const otecMix = easeInOutCubic(progressInRange(frame, Math.round(18 * fps), Math.round(2.5 * fps)));
  const bobY = Math.sin(frame * 0.1) * 32;
  const waveShift = (frame * 6) % 320;

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />

            {otecMix < 0.98 && (
              <g opacity={1 - otecMix}>
                {[280, 340].map((wy) => (
                  <EnergyFlowPath key={wy} d={`M 180 ${wy} L 1220 ${wy}`} frame={frame} speed={6.5} color="#7C3AED" width={3.5} opacity={0.65} />
                ))}
                <path
                  d={`M ${-320 + waveShift} 520 Q ${-160 + waveShift} 450 ${0 + waveShift} 520 T ${320 + waveShift} 520 T ${640 + waveShift} 520 T ${960 + waveShift} 520 T ${1280 + waveShift} 520 T ${1600 + waveShift} 520 T ${1920 + waveShift} 520 T ${2240 + waveShift} 520 L 2240 1080 L -320 1080 Z`}
                  fill="#0EA5E9"
                  fillOpacity={0.28}
                  stroke="#0284C7"
                  strokeWidth={4}
                />
                <g transform={`translate(820 ${490 + bobY}) rotate(${Math.cos(frame * 0.1) * 9})`} filter="url(#soft3dShadow)">
                  <rect x={-120} y={-28} width={110} height={56} rx={24} fill="url(#soft3dAmberOrb)" />
                  <rect x={10} y={-28} width={110} height={56} rx={24} fill="url(#soft3dAmberOrb)" />
                  <circle cx={0} cy={0} r={18} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={4} />
                </g>
                <EnergyFlowPath d={`M 820 ${515 + bobY} Q 860 760 1320 880`} frame={frame} speed={5} color="#7C3AED" width={4.5} />
              </g>
            )}

            {otecMix > 0.02 && (
              <g opacity={otecMix} filter="url(#soft3dShadow)">
                <defs>
                  <linearGradient id="otecSoftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FED7AA" />
                    <stop offset="48%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>
                <rect x={360} y={210} width={1200} height={680} rx={32} fill="url(#otecSoftGrad)" stroke="#FFFFFF" strokeWidth={4} />
                <text x={420} y={285} fill="#9A3412" fontSize={26} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  WARM SURFACE (~25°C)
                </text>
                <text x={420} y={830} fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  COLD DEEP WATER (~4°C)
                </text>
                <EnergyFlowPath d="M 960 830 L 960 350" frame={frame} speed={5} color="#FFFFFF" width={12} />
                <rect x={860} y={270} width={200} height={95} rx={20} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={3} />
                <text x={1440} y={555} textAnchor="end" fill="#881337" fontSize={24} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  HIGH COST AT SCALE
                </text>
              </g>
            )}

            {otecMix < 0.3 && scene.callouts[0] && (
              <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor="#EA580C" />
            )}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 21 (05:25 - 06:03) · Soft 3D Purple (Soft Lavender Mist):
 * Tactile 3D rounded nodes for Hydrogen Energy Carrier loop turning Green Hydrogen.
 */
export const Scene21HydrogenCarrier: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const greenPhase = progressInRange(frame, Math.round(33 * fps), Math.round(2 * fps));
  const splitPhase = progressInRange(frame, Math.round(16 * fps), Math.round(3 * fps));
  const ringColor = greenPhase > 0.4 ? '#10B981' : '#7C3AED';

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />
            <circle cx={960} cy={540} r={270} fill="none" stroke="rgba(124, 58, 237, 0.18)" strokeWidth={8} />
            <EnergyFlowPath d="M 960 270 A 270 270 0 1 1 959 270" frame={frame} speed={5} color={ringColor} width={6} />

            {/* Top node */}
            <g transform="translate(960 250)" filter="url(#soft3dShadow)">
              <rect x={-165} y={-48} width={330} height={96} rx={24} fill="#FFFFFF" stroke={ringColor} strokeWidth={3.5} />
              <text x={0} y={9} textAnchor="middle" fill={ringColor} fontSize={22} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                {greenPhase > 0.4 ? 'GREEN HYDROGEN' : 'ELECTRICITY IN'}
              </text>
            </g>

            {/* Left node */}
            <g transform="translate(650 540)" filter="url(#soft3dShadow)">
              <rect x={-135} y={-78} width={270} height={156} rx={26} fill="#FFFFFF" stroke={ringColor} strokeWidth={3.5} />
              <text x={0} y={-18} textAnchor="middle" fill="#5B5478" fontSize={18} fontWeight={600} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                ELECTROLYSIS
              </text>
              <text x={0} y={24} textAnchor="middle" fill={ringColor} fontSize={28} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                {splitPhase > 0.3 ? 'H₂O → H₂ + O₂' : 'H₂O'}
              </text>
            </g>

            {/* Bottom node */}
            <g transform="translate(960 815)" filter="url(#soft3dShadow)">
              <rect x={-145} y={-48} width={290} height={96} rx={48} fill="url(#soft3dAmberOrb)" />
              <text x={0} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                H₂ ENERGY CARRIER
              </text>
            </g>

            {/* Right node */}
            <g transform="translate(1270 540)" filter="url(#soft3dShadow)">
              <rect x={-135} y={-78} width={270} height={156} rx={26} fill="#FFFFFF" stroke={ringColor} strokeWidth={3.5} />
              <text x={0} y={-18} textAnchor="middle" fill="#5B5478" fontSize={18} fontWeight={600} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                FUEL CELL
              </text>
              <text x={0} y={24} textAnchor="middle" fill="#1E1B4B" fontSize={24} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                H₂ → POWER
              </text>
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(16 * fps)} accentColor={ringColor} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(10 * fps)} accentColor="#EA580C" />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="07" label="Hydrogen" accentColor={ringColor} />}
    />
  );
};

/**
 * Scene 22 (06:03 - 06:30) · Isometric Illustration (Pure White):
 * Multi-source renewable pedestals feeding central Battery Storage pedestal and glowing city grid.
 */
export const Scene22GridIntegration: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase2 = progressInRange(frame, Math.round(15 * fps), Math.round(2 * fps));
  const wave = Math.sin(frame * 0.08);
  const sources = [
    { label: 'Solar', x: 340, y: 270, r: 0.5 + 0.4 * wave, c: '#F59E0B' },
    { label: 'Wind', x: 340, y: 450, r: 0.55 - 0.35 * wave, c: '#0EA5E9' },
    { label: 'Hydro', x: 340, y: 630, r: 0.72, c: '#2563EB' },
    { label: 'Geothermal', x: 340, y: 810, r: 0.92, c: '#EF4444' },
  ];

  return (
    <ParallaxStage
      driftPx={22}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />

            {sources.map((s) => (
              <g key={s.label}>
                <OutputMeter x={s.x - 160} y={s.y - 32} width={280} label={s.label} ratio={s.r} color={s.c} />
                <EnergyFlowPath d={`M ${s.x + 120} ${s.y} Q 680 ${s.y} 860 540`} frame={frame} speed={5} color={s.c} width={4} />
              </g>
            ))}

            {/* Central Isometric Battery Hub */}
            <IsoPedestal cx={960} cy={655} rx={165} ry={66} depth={24} fillTop="#ECFDF5" fillSide="#A7F3D0" />
            <g transform="translate(860 445)" filter="url(#soft3dShadow)">
              <rect width={200} height={190} rx={24} fill="#FFFFFF" stroke="#10B981" strokeWidth={4} />
              <rect x={44} y={48} width={112} height={96} rx={12} fill="#D1FAE5" stroke="#10B981" strokeWidth={2.5} />
              <rect x={54} y={84} width={92} height={50} rx={8} fill="#10B981" />
              <text x={100} y={28} textAnchor="middle" fill="#047857" fontSize={14} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                STORAGE
              </text>
            </g>

            <EnergyFlowPath d="M 1060 540 L 1280 540" frame={frame} speed={6} color="#10B981" width={6} />
            {[320, 540, 760].map((cy) => (
              <g key={cy}>
                <EnergyFlowPath d={`M 1280 540 Q 1360 ${cy} 1480 ${cy}`} frame={frame} speed={6} color="#4F46E5" width={4} opacity={0.45 + phase2 * 0.55} />
                <g transform={`translate(1480 ${cy - 45})`} filter="url(#soft3dShadow)">
                  <rect width={170} height={90} rx={18} fill="#FFFFFF" stroke="#C7BCEB" strokeWidth={2.5} />
                  <rect x={24} y={26} width={34} height={38} rx={6} fill="#FDE68A" stroke="#F59E0B" strokeWidth={2} />
                  <rect x={76} y={26} width={34} height={38} rx={6} fill="#FDE68A" stroke="#F59E0B" strokeWidth={2} />
                  <rect x={126} y={26} width={22} height={38} rx={6} fill="#BAE6FD" stroke="#0EA5E9" strokeWidth={2} />
                </g>
              </g>
            ))}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(17 * fps)} accentColor="#10B981" />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="08" label="The Clean Grid" accentColor="#10B981" />}
    />
  );
};

/**
 * Scene 23 (06:30 - 06:48.14) · Classic Clean (Pure White #FFFFFF):
 * Clean circular story ending connecting Sunlight, Wind, and Water to your phone & lamp.
 */
export const Scene23FinaleCallback: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const endTitle = easeInOutCubic(progressInRange(frame, Math.round(13.5 * fps), Math.round(1.5 * fps)));

  return (
    <ParallaxStage
      driftPx={14}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />

            {[
              { label: 'Sunlight', y: 270, c: '#F59E0B', bg: '#FEF3C7' },
              { label: 'Wind', y: 520, c: '#0284C7', bg: '#E0F2FE' },
              { label: 'Water', y: 770, c: '#2563EB', bg: '#DBEAFE' },
            ].map((src, idx) => (
              <g key={src.label}>
                <g filter="url(#cleanShadow)">
                  <circle cx={380} cy={src.y} r={66} fill={src.bg} stroke={src.c} strokeWidth={3.5} />
                  <text x={380} y={src.y + 8} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                    {src.label}
                  </text>
                </g>
                <EnergyFlowPath
                  d={`M 446 ${src.y} Q 760 ${src.y} 1080 ${510 + (idx - 1) * 18}`}
                  frame={frame}
                  speed={6}
                  color={src.c}
                  width={4.5}
                />
              </g>
            ))}

            <g transform="translate(1100 300)" filter="url(#cleanShadow)">
              <rect x={0} y={0} width={220} height={420} rx={34} fill="#FFFFFF" stroke="#1E293B" strokeWidth={4} />
              <rect x={54} y={145} width={112} height={60} rx={12} fill="#ECFDF5" stroke="#1E293B" strokeWidth={3} />
              <rect x={62} y={153} width={96} height={44} rx={8} fill="#10B981" />
              <text x={110} y={260} textAnchor="middle" fill="#059669" fontSize={36} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                100%
              </text>
            </g>

            <g transform="translate(1480 420)">
              <circle r={110} fill="rgba(245, 158, 11, 0.22)" />
              <circle r={42} fill="#F59E0B" stroke="#1E293B" strokeWidth={3} />
              <line x1={0} y1={42} x2={0} y2={240} stroke="#1E293B" strokeWidth={6} />
              <line x1={-60} y1={240} x2={60} y2={240} stroke="#1E293B" strokeWidth={8} strokeLinecap="round" />
            </g>

            {endTitle > 0.02 && (
              <g transform="translate(960 915)" opacity={endTitle}>
                <text
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize={30}
                  fontWeight={800}
                  letterSpacing="0.24em"
                  fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
                >
                  PLAIN LOGIC
                </text>
              </g>
            )}
          </svg>
        </CameraRig>
      }
    />
  );
};
