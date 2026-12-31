import React from 'react';
import {
  easeInOutCubic,
  lerp,
  PLAIN_LOGIC_THEME,
  progressInRange,
} from '@plain-logic/core';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { CalloutPin } from '../../CalloutPin';
import { CameraRig } from '../../CameraRig';
import { ParallaxStage } from '../../ParallaxStage';
import { ChapterBadge } from '../../components/ChapterBadge';
import { type SceneComponentProps } from './scenesPart1';
import {
  EmojiSprite,
  EnergyFlowPath,
  MediaFrame,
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
 * Scene 18 (04:01 - 04:19) · Classic Clean (#FFFFFF) + Real Photo (`re-geothermal.jpg`):
 * Real Nesjavellir geothermal plant running steadily beneath Soft 3D sun/moon cycles + deep drill challenge.
 */
export const Scene18GeothermalPlant: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const skyAngle = (frame / (fps * 8)) * Math.PI * 2;
  const isDay = Math.sin(skyAngle) >= 0;
  const drillProgress = easeInOutCubic(progressInRange(frame, Math.round(11 * fps), Math.round(5 * fps)));
  const drillY = lerp(630, 910, drillProgress);

  return (
    <ParallaxStage
      driftPx={16}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {/* Real Geothermal Plant Photo */}
            <MediaFrame
              src="images/renewable/re-geothermal.jpg"
              x={540}
              y={165}
              width={920}
              height={500}
              borderRadius={26}
              zoom={lerp(1.0, 1.09, frame / (18 * fps))}
              borderColor="#1E293B"
              shadow="0 20px 44px rgba(15, 23, 42, 0.14)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <g transform="translate(310 265)" filter="url(#cleanShadow)">
                <rect x={-130} y={-80} width={260} height={150} rx={20} fill="#FFFFFF" stroke="#1E293B" strokeWidth={2.5} />
              </g>

              <OutputMeter x={1220} y={710} width={360} label="24/7 Baseload" ratio={1} color="#10B981" />

              {drillProgress > 0.02 && (
                <g>
                  <rect x={420} y={665} width={280} height={290} rx={14} fill="#FEE2E2" fillOpacity={0.65} stroke="#E11D48" strokeOpacity={0.4} strokeWidth={2} />
                  <line x1={560} y1={630} x2={560} y2={drillY} stroke="#1E293B" strokeWidth={8} />
                  <polygon points={`545,${drillY} 575,${drillY} 560,${drillY + 34}`} fill="#E11D48" />
                </g>
              )}

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(5 * fps)} accentColor="#10B981" />}
            </svg>

            <EmojiSprite name={isDay ? 'sun' : 'full-moon'} cx={265} cy={260} size={96} />
            <EmojiSprite name="cloud-rain" cx={355} cy={270} size={86} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 19 (04:19 - 04:53) · Soft 3D Purple + Real Photo (`re-tidal-coast.jpg`):
 * Soft 3D globe + moon pulling tidal bulges -> real tidal power station & underwater turbine + predictable wave.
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
          <AbsoluteFill>
            {/* Phase 2 Real Tidal Station Photo */}
            {underwaterMix > 0.02 && (
              <MediaFrame
                src="images/renewable/re-tidal-coast.jpg"
                x={200}
                y={195}
                width={760}
                height={420}
                borderRadius={26}
                zoom={lerp(1.0, 1.08, underwaterMix)}
                opacity={underwaterMix}
                borderColor="#C4B5FD"
                shadow="0 20px 44px rgba(91, 70, 168, 0.22)"
              />
            )}

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />

              {underwaterMix < 0.98 && (
                <g opacity={1 - underwaterMix} filter="url(#soft3dShadow)">
                  <g transform={`translate(960 520) rotate(${(moonAngle * 180) / Math.PI})`}>
                    <ellipse rx={245} ry={170} fill="rgba(14, 165, 233, 0.24)" stroke="#0EA5E9" strokeWidth={3} />
                  </g>
                  <line x1={960} y1={520} x2={moonX} y2={moonY} stroke="#7C3AED" strokeWidth={3} strokeDasharray="8 8" strokeOpacity={0.55} />
                </g>
              )}

              {underwaterMix > 0.02 && (
                <g opacity={underwaterMix}>
                  <rect x={200} y={640} width={1520} height={260} rx={28} fill="#E0F2FE" stroke="#BAE6FD" strokeWidth={3} filter="url(#soft3dShadow)" />
                  {[720, 790].map((cy) => (
                    <EnergyFlowPath key={cy} d={`M 260 ${cy} L 1460 ${cy}`} frame={frame} speed={5} color="#0284C7" width={4} />
                  ))}
                  <rect x={760} y={760} width={44} height={140} rx={12} fill="#7C3AED" />
                  <WindRotor cx={782} cy={755} bladeLength={95} rotationDeg={tideCurrentRot} bladeFill="#FFFFFF" strokeColor="#7C3AED" />

                  <g transform="translate(1060 225)" filter="url(#soft3dShadow)">
                    <rect width={620} height={240} rx={24} fill="#FFFFFF" stroke="#C4B5FD" strokeWidth={3} />
                    <text x={32} y={48} fill="#7C3AED" fontSize={20} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                      PREDICTABLE TIDAL CYCLE
                    </text>
                    <path d="M 36 145 Q 126 65 216 145 T 396 145 T 576 145" fill="none" stroke="#10B981" strokeWidth={6} strokeLinecap="round" />
                  </g>
                </g>
              )}

              {underwaterMix < 0.3 && scene.callouts[0] && (
                <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor="#7C3AED" />
              )}
            </svg>

            {underwaterMix < 0.98 && (
              <>
                <EmojiSprite name="globe" cx={960} cy={520} size={260} opacity={1 - underwaterMix} />
                <EmojiSprite name="full-moon" cx={moonX} cy={moonY} size={86} opacity={1 - underwaterMix} />
              </>
            )}
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="06" label="Ocean Energy" accentColor="#7C3AED" />}
    />
  );
};

/**
 * Scene 20 (04:53 - 05:25) · Soft 3D Purple + Real Photo (`re-ocean-waves.jpg`):
 * Real ocean waves + floating Soft 3D wave converter + OTEC thermal gradient column.
 */
export const Scene20WaveOtec: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const otecMix = easeInOutCubic(progressInRange(frame, Math.round(18 * fps), Math.round(2.5 * fps)));
  const bobY = Math.sin(frame * 0.1) * 28;
  const waveShift = (frame * 6) % 320;

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {otecMix < 0.98 && (
              <MediaFrame
                src="images/renewable/re-ocean-waves.jpg"
                x={220}
                y={170}
                width={820}
                height={430}
                borderRadius={26}
                zoom={lerp(1.0, 1.1, frame / (18 * fps))}
                opacity={1 - otecMix}
                borderColor="#C4B5FD"
                shadow="0 20px 44px rgba(91, 70, 168, 0.20)"
              />
            )}

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />

              {otecMix < 0.98 && (
                <g opacity={1 - otecMix}>
                  <path
                    d={`M ${-320 + waveShift} 640 Q ${-160 + waveShift} 580 ${0 + waveShift} 640 T ${320 + waveShift} 640 T ${640 + waveShift} 640 T ${960 + waveShift} 640 T ${1280 + waveShift} 640 T ${1600 + waveShift} 640 T ${1920 + waveShift} 640 T ${2240 + waveShift} 640 L 2240 1080 L -320 1080 Z`}
                    fill="#0EA5E9"
                    fillOpacity={0.28}
                    stroke="#0284C7"
                    strokeWidth={4}
                  />
                  <g transform={`translate(1320 ${610 + bobY}) rotate(${Math.cos(frame * 0.1) * 9})`} filter="url(#soft3dShadow)">
                    <rect x={-120} y={-28} width={110} height={56} rx={24} fill="url(#soft3dAmberOrb)" />
                    <rect x={10} y={-28} width={110} height={56} rx={24} fill="url(#soft3dAmberOrb)" />
                    <circle cx={0} cy={0} r={18} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={4} />
                  </g>
                  <EnergyFlowPath d={`M 1320 ${635 + bobY} Q 1340 810 1560 910`} frame={frame} speed={5} color="#7C3AED" width={4.5} />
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

            {otecMix < 0.98 && <EmojiSprite name="water-wave" cx={1320} cy={365} size={135} opacity={1 - otecMix} />}
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 21 (05:25 - 06:03) · Soft 3D Purple + Generated Artwork (`soft3d-hydrogen-loop.jpg`):
 * Generated Soft 3D electrolyzer, hydrogen tank, and fuel cell overlaid with animated carrier flow & green H2 shift.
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
          <AbsoluteFill>
            <MediaFrame
              src="images/generated/soft3d-hydrogen-loop.jpg"
              x={0}
              y={0}
              width={1920}
              height={1080}
              borderRadius={0}
              zoom={lerp(1.0, 1.06, frame / (38 * fps))}
              borderColor="transparent"
              shadow="none"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <EnergyFlowPath d="M 520 520 L 820 520" frame={frame} speed={5} color={ringColor} width={6} />
              <EnergyFlowPath d="M 1100 520 L 1380 520" frame={frame} speed={5} color={ringColor} width={6} />

              {/* Clean bottom badge */}
              <g transform="translate(960 855)" filter="url(#soft3dShadow)">
                <rect x={-230} y={-44} width={460} height={88} rx={44} fill="#FFFFFF" stroke={ringColor} strokeWidth={3.5} />
                <text x={0} y={10} textAnchor="middle" fill={ringColor} fontSize={24} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  {greenPhase > 0.4 ? 'GREEN HYDROGEN CARRIER' : splitPhase > 0.3 ? 'H₂O → H₂ + O₂ CARRIER' : 'HYDROGEN ENERGY CARRIER'}
                </text>
              </g>

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(16 * fps)} accentColor={ringColor} />}
              {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(10 * fps)} accentColor="#10B981" />}
            </svg>

            {greenPhase > 0.35 && <EmojiSprite name="sun" cx={960} cy={175} size={110} opacity={greenPhase} />}
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="07" label="Hydrogen" accentColor={ringColor} />}
    />
  );
};

/**
 * Scene 22 (06:03 - 06:30) · Isometric (#FFFFFF) + Generated Isometric Grid (`isometric-power-network.jpg`) + Real Battery Photo (`re-grid-battery.jpg`):
 * Seamless transition from isometric power network to real Desert Sunlight battery storage + live source meters.
 */
export const Scene22GridIntegration: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const batteryPhotoMix = easeInOutCubic(progressInRange(frame, Math.round(14 * fps), Math.round(2 * fps)));
  const wave = Math.sin(frame * 0.08);
  const sources = [
    { label: 'Solar', x: 250, y: 270, r: 0.5 + 0.4 * wave, c: '#F59E0B' },
    { label: 'Wind', x: 250, y: 450, r: 0.55 - 0.35 * wave, c: '#0EA5E9' },
    { label: 'Hydro', x: 250, y: 630, r: 0.72, c: '#2563EB' },
    { label: 'Geothermal', x: 250, y: 810, r: 0.92, c: '#EF4444' },
  ];

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {/* Generated Isometric Power Network */}
            {batteryPhotoMix < 0.98 && (
              <MediaFrame
                src="images/generated/isometric-power-network.jpg"
                x={460}
                y={140}
                width={1360}
                height={765}
                borderRadius={26}
                zoom={lerp(1.0, 1.05, frame / (15 * fps))}
                opacity={1 - batteryPhotoMix}
                borderColor="rgba(199, 188, 235, 0.4)"
                shadow="none"
              />
            )}

            {/* Real Grid Battery Storage Facility */}
            {batteryPhotoMix > 0.02 && (
              <MediaFrame
                src="images/renewable/re-grid-battery.jpg"
                x={540}
                y={180}
                width={1180}
                height={680}
                borderRadius={28}
                zoom={lerp(1.02, 1.1, batteryPhotoMix)}
                opacity={batteryPhotoMix}
                borderColor="#10B981"
                shadow="0 22px 48px rgba(15, 23, 42, 0.16)"
              />
            )}

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              {sources.map((s) => (
                <g key={s.label}>
                  <OutputMeter x={s.x - 160} y={s.y - 32} width={280} label={s.label} ratio={s.r} color={s.c} />
                  <EnergyFlowPath d={`M ${s.x + 120} ${s.y} Q 460 ${s.y} 560 540`} frame={frame} speed={5} color={s.c} width={3.5} />
                </g>
              ))}
              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(16 * fps)} accentColor="#10B981" />}
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="08" label="The Clean Grid" accentColor="#10B981" />}
    />
  );
};

/**
 * Scene 23 (06:30 - 06:48.14) · Classic Clean (#FFFFFF):
 * Soft 3D emojis for Sunlight, Wind, and Water streaming energy into Phone (100%) and glowing Lamp.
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
          <AbsoluteFill>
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
                <text x={110} y={290} textAnchor="middle" fill="#059669" fontSize={36} fontWeight={800} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  100%
                </text>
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

            <EmojiSprite name="sun" cx={380} cy={270} size={86} />
            <EmojiSprite name="wind-face" cx={380} cy={520} size={86} />
            <EmojiSprite name="water-wave" cx={380} cy={770} size={86} />
            <EmojiSprite name="battery" cx={1210} cy={445} size={110} />
            <EmojiSprite name="light-bulb" cx={1500} cy={510} size={155} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};
