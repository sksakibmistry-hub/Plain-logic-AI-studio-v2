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
import { CloudVector, EnergyFlowPath, OutputMeter, SunDisc, WindRotor } from './sharedPrimitives';

/**
 * Scene 17 (03:36 - 04:01): Geothermal Earth crust cutaway—hot underground rocks heating water to steam.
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
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {sunFadeOut > 0.02 && <SunDisc cx={1480} cy={170} r={46} frame={frame} opacity={sunFadeOut} />}

            <g transform={`translate(0 ${worldShiftY})`}>
              {/* Surface ground + station */}
              <line x1={100} y1={320} x2={1820} y2={320} stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={4} />
              <rect x={920} y={220} width={280} height={100} rx={10} fill="#1E293B" stroke="#E2E8F0" strokeWidth={3} />

              {/* Geological strata */}
              <rect x={100} y={320} width={1720} height={220} fill="#172033" />
              <rect x={100} y={540} width={1720} height={260} fill="#261B2A" />
              <rect x={100} y={800} width={1720} height={280} fill="#451A1A" />

              {/* Glowing heated rock reservoir */}
              <ellipse cx={960} cy={830} rx={420} ry={90} fill={PLAIN_LOGIC_THEME.colors.accentCoral} fillOpacity={0.32} />
              <ellipse cx={960} cy={780} rx={300} ry={58} fill="#0284C7" fillOpacity={0.35} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={2} />

              {/* Cold injection well (left) & rising hot steam extraction well (right) */}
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
 * Scene 18 (04:01 - 04:19): 24/7 uninterrupted geothermal power beneath day/night weather + deep drilling probe.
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
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Cycling Day / Night sky icon strip */}
            <g transform="translate(360 190)">
              <rect x={-140} y={-80} width={280} height={150} rx={18} fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.25)" strokeWidth={2} />
              {isDay ? (
                <SunDisc cx={-35} cy={-5} r={34} frame={frame} />
              ) : (
                <path d="M -30 -35 A 32 32 0 1 0 -2 18 A 25 25 0 1 1 -30 -35 Z" fill="#E2E8F0" />
              )}
              <CloudVector cx={55} cy={5} scale={0.55} fill="#64748B" opacity={0.8} />
            </g>

            {/* Surface turbine + generator running continuously */}
            <line x1={120} y1={560} x2={1800} y2={560} stroke="rgba(148,163,184,0.35)" strokeWidth={3} />
            <g transform="translate(680 340)">
              <rect x={0} y={40} width={340} height={180} rx={14} fill="#121D33" stroke="#E2E8F0" strokeWidth={3} />
              <g transform={`translate(115 130) rotate(${frame * 7})`}>
                <circle r={42} fill="none" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={5} strokeDasharray="10 6" />
              </g>
              <rect x={210} y={85} width={90} height={90} rx={10} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              <EnergyFlowPath d="M 300 130 L 520 130" frame={frame} speed={6} width={5} />
            </g>

            {/* Continuous 100% baseload meter */}
            <OutputMeter x={1220} y={390} width={340} label="24/7 Baseload" ratio={1} color={PLAIN_LOGIC_THEME.colors.accentEmerald} />

            {/* Deep drilling challenge visual */}
            {drillProgress > 0.02 && (
              <g>
                <rect x={420} y={560} width={300} height={380} fill="rgba(69,26,26,0.35)" />
                <line x1={570} y1={520} x2={570} y2={drillY} stroke="#CBD5E1" strokeWidth={8} />
                <polygon points={`555,${drillY} 585,${drillY} 570,${drillY + 34}`} fill={PLAIN_LOGIC_THEME.colors.accentCoral} />
              </g>
            )}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(5 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentEmerald} />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 19 (04:19 - 04:53): Moon gravity pulling tidal bulges -> underwater seabed turbine + predictability.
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
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* PHASE 1: Orbital Earth-Moon Tidal Bulge */}
            {underwaterMix < 0.98 && (
              <g opacity={1 - underwaterMix}>
                <g transform={`translate(960 520) rotate(${(moonAngle * 180) / Math.PI})`}>
                  <ellipse rx={235} ry={165} fill="rgba(56, 189, 248, 0.25)" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                </g>
                <circle cx={960} cy={520} r={130} fill="#1E3A8A" stroke="#E2E8F0" strokeWidth={3} />
                <line x1={960} y1={520} x2={moonX} y2={moonY} stroke="rgba(248,250,252,0.28)" strokeWidth={2.5} strokeDasharray="8 8" />
                <circle cx={moonX} cy={moonY} r={34} fill="#E2E8F0" />
              </g>
            )}

            {/* PHASE 2: Underwater Seabed Tidal Turbine + Predictable Sine Curve */}
            {underwaterMix > 0.02 && (
              <g opacity={underwaterMix}>
                <rect x={0} y={240} width={1920} height={840} fill="#082F49" fillOpacity={0.55} />
                <line x1={100} y1={820} x2={1820} y2={820} stroke="#334155" strokeWidth={8} />

                {/* Underwater bidirectional currents */}
                {[470, 560, 650].map((cy) => (
                  <EnergyFlowPath key={cy} d={`M 220 ${cy} L 1420 ${cy}`} frame={frame} speed={5} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={3.5} />
                ))}

                {/* Seabed tidal turbine */}
                <rect x={750} y={620} width={44} height={200} fill="#334155" stroke="#94A3B8" strokeWidth={2.5} />
                <WindRotor cx={772} cy={575} bladeLength={135} rotationDeg={tideCurrentRot} />

                {/* Predictability sine schedule */}
                <g transform="translate(1180 280)">
                  <rect width={540} height={190} rx={16} fill="rgba(11,18,32,0.85)" stroke="rgba(56,189,248,0.35)" strokeWidth={2} />
                  <text x={28} y={44} fill={PLAIN_LOGIC_THEME.colors.accentCyan} fontSize={18} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                    PREDICTABLE TIDAL CYCLE
                  </text>
                  <path
                    d="M 32 125 Q 112 55 192 125 T 352 125 T 508 125"
                    fill="none"
                    stroke={PLAIN_LOGIC_THEME.colors.accentEmerald}
                    strokeWidth={4}
                  />
                </g>
              </g>
            )}

            {underwaterMix < 0.3 && scene.callouts[0] && (
              <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />
            )}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="06" label="Ocean Energy" accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
    />
  );
};

/**
 * Scene 20 (04:53 - 05:25): Floating wave converter + OTEC warm-cold ocean temperature gradient.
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
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* PHASE 1: Wind-driven surface waves & floating wave machine */}
            {otecMix < 0.98 && (
              <g opacity={1 - otecMix}>
                {[280, 340].map((wy) => (
                  <EnergyFlowPath key={wy} d={`M 180 ${wy} L 1220 ${wy}`} frame={frame} speed={6.5} color="#94A3B8" width={3} />
                ))}
                {/* Rolling sine surface */}
                <path
                  d={`M ${-320 + waveShift} 520 Q ${-160 + waveShift} 450 ${0 + waveShift} 520 T ${320 + waveShift} 520 T ${640 + waveShift} 520 T ${960 + waveShift} 520 T ${1280 + waveShift} 520 T ${1600 + waveShift} 520 T ${1920 + waveShift} 520 T ${2240 + waveShift} 520 L 2240 1080 L -320 1080 Z`}
                  fill="#0369A1"
                  fillOpacity={0.48}
                  stroke={PLAIN_LOGIC_THEME.colors.accentCyan}
                  strokeWidth={4}
                />
                {/* Hinged floating wave buoy */}
                <g transform={`translate(820 ${490 + bobY}) rotate(${Math.cos(frame * 0.1) * 9})`}>
                  <rect x={-120} y={-28} width={110} height={56} rx={18} fill={PLAIN_LOGIC_THEME.colors.accentAmber} stroke="#FEF3C7" strokeWidth={2.5} />
                  <rect x={10} y={-28} width={110} height={56} rx={18} fill={PLAIN_LOGIC_THEME.colors.accentAmber} stroke="#FEF3C7" strokeWidth={2.5} />
                  <circle cx={0} cy={0} r={18} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                </g>
                <EnergyFlowPath d={`M 820 ${515 + bobY} Q 860 760 1320 880`} frame={frame} speed={5} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={4} />
              </g>
            )}

            {/* PHASE 2: OTEC Warm Surface vs Cold Deep + Scale Cost Indicator */}
            {otecMix > 0.02 && (
              <g opacity={otecMix}>
                <defs>
                  <linearGradient id="otecGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={PLAIN_LOGIC_THEME.colors.accentAmber} stopOpacity="0.45" />
                    <stop offset="45%" stopColor="#0284C7" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <rect x={360} y={210} width={1200} height={680} rx={24} fill="url(#otecGrad)" stroke="rgba(148,163,184,0.3)" strokeWidth={2} />
                <text x={420} y={285} fill={PLAIN_LOGIC_THEME.colors.accentAmber} fontSize={26} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  WARM SURFACE (~25°C)
                </text>
                <text x={420} y={830} fill={PLAIN_LOGIC_THEME.colors.accentCyan} fontSize={26} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  COLD DEEP WATER (~4°C)
                </text>
                {/* Vertical deep intake pipe + exchanger */}
                <EnergyFlowPath d="M 960 830 L 960 350" frame={frame} speed={5} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={12} />
                <rect x={860} y={270} width={200} height={95} rx={14} fill="#121D33" stroke="#E2E8F0" strokeWidth={3} />
                <text x={1440} y={555} textAnchor="end" fill={PLAIN_LOGIC_THEME.colors.accentCoral} fontSize={24} fontWeight={600} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  HIGH COST AT SCALE
                </text>
              </g>
            )}

            {otecMix < 0.3 && scene.callouts[0] && (
              <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />
            )}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 21 (05:25 - 06:03): Hydrogen closed loop: Energy Carrier, Electrolysis, Fuel Cell, Green Hydrogen.
 */
export const Scene21HydrogenCarrier: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const greenPhase = progressInRange(frame, Math.round(33 * fps), Math.round(2 * fps));
  const splitPhase = progressInRange(frame, Math.round(16 * fps), Math.round(3 * fps));
  const ringColor = greenPhase > 0.4 ? PLAIN_LOGIC_THEME.colors.accentEmerald : PLAIN_LOGIC_THEME.colors.accentCyan;

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Circular energy carrier ring */}
            <circle cx={960} cy={540} r={270} fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth={6} />
            <EnergyFlowPath
              d="M 960 270 A 270 270 0 1 1 959 270"
              frame={frame}
              speed={5}
              color={ringColor}
              width={5}
            />

            {/* Top node: Input electricity (Sun/Wind when green) */}
            <g transform="translate(960 250)">
              <rect x={-160} y={-46} width={320} height={92} rx={16} fill="#121D33" stroke={ringColor} strokeWidth={3} />
              <text x={0} y={9} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkPrimary} fontSize={22} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                {greenPhase > 0.4 ? 'GREEN HYDROGEN' : 'ELECTRICITY IN'}
              </text>
            </g>

            {/* Left node: Electrolyzer splitting H2O -> H2 + O2 */}
            <g transform="translate(650 540)">
              <rect x={-130} y={-76} width={260} height={152} rx={18} fill="#121D33" stroke={ringColor} strokeWidth={3} />
              <text x={0} y={-18} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkMuted} fontSize={18} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                ELECTROLYSIS
              </text>
              <text x={0} y={24} textAnchor="middle" fill={ringColor} fontSize={28} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                {splitPhase > 0.3 ? 'H₂O → H₂ + O₂' : 'H₂O'}
              </text>
            </g>

            {/* Bottom node: Stored H2 Tank (Energy Carrier) */}
            <g transform="translate(960 815)">
              <rect x={-140} y={-46} width={280} height={92} rx={46} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={3} />
              <text x={0} y={8} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.accentAmber} fontSize={22} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                H₂ ENERGY CARRIER
              </text>
            </g>

            {/* Right node: Fuel Cell producing electricity */}
            <g transform="translate(1270 540)">
              <rect x={-130} y={-76} width={260} height={152} rx={18} fill="#121D33" stroke={ringColor} strokeWidth={3} />
              <text x={0} y={-18} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkMuted} fontSize={18} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                FUEL CELL
              </text>
              <text x={0} y={24} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkPrimary} fontSize={24} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                H₂ → POWER
              </text>
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(16 * fps)} accentColor={ringColor} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(10 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="07" label="Hydrogen" accentColor={ringColor} />}
    />
  );
};

/**
 * Scene 22 (06:03 - 06:30): Combining multiple renewables, battery storage, and electricity grids.
 */
export const Scene22GridIntegration: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phase2 = progressInRange(frame, Math.round(15 * fps), Math.round(2 * fps));
  const wave = Math.sin(frame * 0.08);
  const solarRatio = 0.5 + 0.4 * wave;
  const windRatio = 0.55 - 0.35 * wave;
  const hydroRatio = 0.72;
  const geoRatio = 0.92;

  const sources = [
    { label: 'Solar', x: 340, y: 270, r: solarRatio, c: PLAIN_LOGIC_THEME.colors.accentAmber },
    { label: 'Wind', x: 340, y: 450, r: windRatio, c: PLAIN_LOGIC_THEME.colors.accentCyan },
    { label: 'Hydro', x: 340, y: 630, r: hydroRatio, c: '#60A5FA' },
    { label: 'Geothermal', x: 340, y: 810, r: geoRatio, c: PLAIN_LOGIC_THEME.colors.accentCoral },
  ];

  return (
    <ParallaxStage
      driftPx={22}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Left source bars feeding into central battery & grid */}
            {sources.map((s) => (
              <g key={s.label}>
                <OutputMeter x={s.x - 160} y={s.y - 32} width={280} label={s.label} ratio={s.r} color={s.c} />
                <EnergyFlowPath d={`M ${s.x + 120} ${s.y} Q 680 ${s.y} 870 540`} frame={frame} speed={5} color={s.c} width={3.5} />
              </g>
            ))}

            {/* Central Battery Storage Hub */}
            <g transform="translate(860 445)">
              <rect width={200} height={190} rx={22} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={4} />
              <rect x={44} y={48} width={112} height={96} rx={10} fill="rgba(52,211,153,0.18)" stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={2.5} />
              <rect x={54} y={84} width={92} height={50} rx={6} fill={PLAIN_LOGIC_THEME.colors.accentEmerald} />
              <text x={100} y={24} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.accentEmerald} fontSize={14} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                STORAGE
              </text>
            </g>

            {/* Right: Distribution Grid feeding illuminated homes & city */}
            <EnergyFlowPath d="M 1060 540 L 1280 540" frame={frame} speed={6} color={PLAIN_LOGIC_THEME.colors.accentEmerald} width={6} />
            {[320, 540, 760].map((cy) => (
              <g key={cy}>
                <EnergyFlowPath d={`M 1280 540 Q 1360 ${cy} 1480 ${cy}`} frame={frame} speed={6} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={4} opacity={0.45 + phase2 * 0.55} />
                <g transform={`translate(1480 ${cy - 45})`}>
                  <rect width={170} height={90} rx={14} fill="#121D33" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={2.5} />
                  <rect x={24} y={26} width={34} height={38} rx={4} fill={PLAIN_LOGIC_THEME.colors.accentAmber} fillOpacity={0.75} />
                  <rect x={76} y={26} width={34} height={38} rx={4} fill={PLAIN_LOGIC_THEME.colors.accentAmber} fillOpacity={0.75} />
                  <rect x={126} y={26} width={22} height={38} rx={4} fill={PLAIN_LOGIC_THEME.colors.accentCyan} fillOpacity={0.65} />
                </g>
              </g>
            ))}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(17 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentEmerald} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="08" label="The Clean Grid" accentColor={PLAIN_LOGIC_THEME.colors.accentEmerald} />}
    />
  );
};

/**
 * Scene 23 (06:30 - 06:48.14): Finale callback connecting sunlit roofs, wind, and hydro to your phone & lamp.
 */
export const Scene23FinaleCallback: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const endTitle = easeInOutCubic(progressInRange(frame, Math.round(13.5 * fps), Math.round(1.5 * fps)));

  return (
    <ParallaxStage
      driftPx={14}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Left source medallions feeding glowing streams */}
            {[
              { label: 'Sunlight', y: 270, c: PLAIN_LOGIC_THEME.colors.accentAmber },
              { label: 'Wind', y: 520, c: PLAIN_LOGIC_THEME.colors.accentCyan },
              { label: 'Water', y: 770, c: '#60A5FA' },
            ].map((src, idx) => (
              <g key={src.label}>
                <circle cx={380} cy={src.y} r={66} fill="#121D33" stroke={src.c} strokeWidth={3.5} />
                <text x={380} y={src.y + 7} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkPrimary} fontSize={22} fontWeight={600} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                  {src.label}
                </text>
                <EnergyFlowPath
                  d={`M 446 ${src.y} Q 760 ${src.y} 1080 ${510 + (idx - 1) * 18}`}
                  frame={frame}
                  speed={6}
                  color={src.c}
                  width={4.5}
                />
              </g>
            ))}

            {/* Right: Charged Phone (100%) + Glowing Desk Lamp */}
            <g transform="translate(1100 300)">
              <rect x={0} y={0} width={220} height={420} rx={32} fill="#0F172A" stroke="#E2E8F0" strokeWidth={3.5} />
              <rect x={54} y={145} width={112} height={60} rx={10} fill="none" stroke="#E2E8F0" strokeWidth={3} />
              <rect x={62} y={153} width={96} height={44} rx={6} fill={PLAIN_LOGIC_THEME.colors.accentEmerald} />
              <text x={110} y={260} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.accentEmerald} fontSize={36} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                100%
              </text>
            </g>

            {/* Warm illuminated lamp */}
            <g transform="translate(1480 420)">
              <circle r={110} fill="rgba(245, 158, 11, 0.22)" />
              <circle r={42} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
              <line x1={0} y1={42} x2={0} y2={240} stroke="#CBD5E1" strokeWidth={6} />
              <line x1={-60} y1={240} x2={60} y2={240} stroke="#CBD5E1" strokeWidth={8} strokeLinecap="round" />
            </g>

            {/* Subtle closing brand mark */}
            {endTitle > 0.02 && (
              <g transform="translate(960 915)" opacity={endTitle}>
                <text
                  textAnchor="middle"
                  fill={PLAIN_LOGIC_THEME.colors.inkPrimary}
                  fontSize={28}
                  fontWeight={700}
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
