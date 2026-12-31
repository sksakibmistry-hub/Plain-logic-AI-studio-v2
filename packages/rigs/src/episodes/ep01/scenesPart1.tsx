import React from 'react';
import {
  clamp01,
  easeInOutCubic,
  easeOutQuart,
  lerp,
  PLAIN_LOGIC_THEME,
  progressInRange,
  SPRING_PRESETS,
  type SceneSpec,
} from '@plain-logic/core';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CalloutPin } from '../../CalloutPin';
import { CameraRig } from '../../CameraRig';
import { ParallaxStage } from '../../ParallaxStage';
import { ChapterBadge } from '../../components/ChapterBadge';
import {
  CloudVector,
  EmojiSprite,
  EnergyFlowPath,
  IsoPedestal,
  MediaFrame,
  OutputMeter,
  PaperCard,
  StyleFilterDefs,
  SunDisc,
} from './sharedPrimitives';

export interface SceneComponentProps {
  scene: SceneSpec;
}

/**
 * Scene 01 (00:00 - 00:05) · Soft 3D Purple:
 * Real Soft 3D Fluent emojis (phone, plug, low-battery -> battery + lightning) charging smoothly.
 */
export const Scene01PhoneHook: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const plugSnap = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: SPRING_PRESETS.mechanicalSnap,
  });
  const cableX = lerp(-260, 0, plugSnap);
  const chargeRatio = easeInOutCubic(progressInRange(frame, 64, 72));
  const pct = Math.round(lerp(3, 100, chargeRatio));
  const isCharging = frame >= 60;
  const barColor = pct < 20 ? '#EC4899' : pct < 65 ? '#F97316' : '#10B981';
  const blink = !isCharging && Math.floor(frame / 8) % 2 === 0 ? 0.35 : 1;

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <IsoPedestal cx={1060} cy={845} rx={290} ry={82} depth={26} fillTop="#FFFFFF" fillSide="#D8D0F0" />
              <g transform={`translate(${cableX} 0)`} filter="url(#soft3dShadow)">
                <path d="M -60 540 L 820 540" stroke="#A78BFA" strokeWidth={18} strokeLinecap="round" />
                {isCharging && (
                  <EnergyFlowPath d="M 0 540 L 885 540" frame={frame} speed={10} color="#7C3AED" width={5} />
                )}
              </g>
              <g transform="translate(906 210)" filter="url(#soft3dShadow)">
                <rect x={0} y={0} width={310} height={620} rx={48} fill="#FFFFFF" stroke="#DDD6FE" strokeWidth={4} />
                <rect x={18} y={22} width={274} height={576} rx={34} fill="#F5F3FF" stroke="#E9D5FF" strokeWidth={2} />
                <g transform="translate(80 265)" opacity={blink}>
                  <rect x={0} y={0} width={150} height={70} rx={18} fill="#FFFFFF" stroke="#7C3AED" strokeWidth={4} />
                  <rect x={152} y={20} width={12} height={30} rx={6} fill="#7C3AED" />
                  <rect x={10} y={10} width={Math.max(10, 130 * (pct / 100))} height={50} rx={12} fill={barColor} />
                </g>
                <text
                  x={155}
                  y={405}
                  textAnchor="middle"
                  fill={barColor}
                  fontSize={56}
                  fontWeight={800}
                  fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
                >
                  {pct}%
                </text>
              </g>
            </svg>

            {/* Soft 3D Emojis */}
            <EmojiSprite name="electric-plug" cx={835 + cableX} cy={540} size={115} rotateDeg={-45} />
            <EmojiSprite
              name={pct < 25 ? 'low-battery' : 'battery'}
              cx={1061}
              cy={375}
              size={120}
              opacity={blink}
            />
            {isCharging && (
              <EmojiSprite
                name="high-voltage"
                cx={1265}
                cy={320}
                size={96}
                scale={0.85 + Math.sin(frame * 0.25) * 0.08}
              />
            )}
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 02 (00:05 - 00:14) · Isometric Illustration (Pure White):
 * Floating rounded pedestals + Soft 3D emojis connecting generator -> pylons -> house.
 */
export const Scene02PowerLine: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();

  return (
    <ParallaxStage
      driftPx={32}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <IsoPedestal cx={420} cy={675} rx={210} ry={92} depth={26} />
              <IsoPedestal cx={960} cy={675} rx={170} ry={78} depth={22} />
              {[895, 1025].map((px) => (
                <g key={px} transform={`translate(${px} 445)`}>
                  <path
                    d="M -28 215 L -8 0 L 8 0 L 28 215 M -42 52 L 42 52 M -32 102 L 32 102"
                    fill="none"
                    stroke="#475569"
                    strokeWidth={3.5}
                    strokeLinejoin="round"
                  />
                </g>
              ))}
              <IsoPedestal cx={1520} cy={675} rx={210} ry={92} depth={26} />
              <g transform="translate(1415 440)" filter="url(#soft3dShadow)">
                <path d="M 0 84 L 105 8 L 210 84 L 210 212 L 0 212 Z" fill="#FFFFFF" stroke="#C7BCEB" strokeWidth={3} />
                <path d="M -14 88 L 105 2 L 224 88" fill="none" stroke="#4F46E5" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                <rect x={76} y={118} width={58} height={58} rx={10} fill="#FDE68A" stroke="#F59E0B" strokeWidth={3} />
              </g>
              <EnergyFlowPath
                d="M 540 545 Q 720 465 895 495 Q 960 520 1025 495 Q 1230 465 1415 545"
                frame={frame}
                speed={6}
                color="#0EA5E9"
                width={5}
              />
              {scene.callouts[0] && (
                <CalloutPin callout={scene.callouts[0]} appearAtFrame={30} accentColor="#4F46E5" />
              )}
            </svg>

            <EmojiSprite name="factory" cx={420} cy={565} size={175} />
            <EmojiSprite name="high-voltage" cx={960} cy={385} size={96} />
            <EmojiSprite name="light-bulb" cx={1520} cy={375} size={92} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 03 (00:14 - 00:34) · Cut Paper Collage (Warm Cream Paper):
 * Coal/Factory recedes as 5 Soft 3D renewable emojis pop onto cut-paper medallions.
 */
export const Scene03FiveSources: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coalFade = 1 - progressInRange(frame, Math.round(3.5 * fps), Math.round(1.5 * fps));
  const linkProgress = easeInOutCubic(progressInRange(frame, Math.round(13.5 * fps), Math.round(3 * fps)));
  const hubP = progressInRange(frame, Math.round(5 * fps), 24);

  const nodes = [
    { label: 'Sunlight', emoji: 'sun', x: 960, y: 245, revealSec: 6.0, color: '#D99B26' },
    { label: 'Moving Air', emoji: 'wind-face', x: 1320, y: 430, revealSec: 7.4, color: '#1F6E78' },
    { label: 'Flowing Water', emoji: 'droplet', x: 1210, y: 760, revealSec: 8.8, color: '#3B82F6' },
    { label: 'Earth Heat', emoji: 'fire', x: 710, y: 760, revealSec: 10.2, color: '#D96B43' },
    { label: 'Ocean', emoji: 'water-wave', x: 600, y: 430, revealSec: 11.6, color: '#5A8F69' },
  ];

  return (
    <ParallaxStage
      driftPx={22}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              {coalFade > 0.01 && (
                <g opacity={coalFade}>
                  <PaperCard x={770} y={390} w={380} h={280} fill="#FFFDF7" />
                  <line x1={845} y1={445} x2={1075} y2={615} stroke="#D96B43" strokeWidth={8} strokeLinecap="round" />
                </g>
              )}

              {linkProgress > 0.02 && (
                <g opacity={linkProgress}>
                  <EnergyFlowPath d="M 960 245 L 1320 430" frame={frame} speed={3} color="#D99B26" width={4} />
                  <EnergyFlowPath d="M 960 245 L 1210 760" frame={frame} speed={3} color="#D99B26" width={4} />
                  <EnergyFlowPath d="M 1320 430 L 600 430" frame={frame} speed={2.5} color="#1F6E78" width={3} opacity={0.75} />
                </g>
              )}

              <g opacity={hubP} transform="translate(960 530)" filter="url(#paperShadow)">
                <circle r={72} fill="#1F6E78" />
              </g>

              {nodes.map((node) => {
                const p = spring({
                  frame: Math.max(0, frame - Math.round(node.revealSec * fps)),
                  fps,
                  config: SPRING_PRESETS.calloutReveal,
                });
                if (p <= 0.01) return null;
                return (
                  <g key={node.label} transform={`translate(${node.x} ${node.y}) scale(${p})`} opacity={p} filter="url(#paperShadow)">
                    <circle r={74} fill="#FFFDF7" stroke={node.color} strokeWidth={5} />
                    <rect x={-94} y={84} width={188} height={38} rx={8} fill="#F4ECCF" />
                    <text
                      y={110}
                      textAnchor="middle"
                      fill="#1E293B"
                      fontSize={21}
                      fontWeight={700}
                      fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {coalFade > 0.02 && <EmojiSprite name="factory" cx={960} cy={520} size={150} opacity={coalFade} />}
            <EmojiSprite name="high-voltage" cx={960} cy={530} size={84} opacity={hubP} />
            {nodes.map((node) => {
              const p = spring({
                frame: Math.max(0, frame - Math.round(node.revealSec * fps)),
                fps,
                config: SPRING_PRESETS.calloutReveal,
              });
              if (p <= 0.01) return null;
              return <EmojiSprite key={node.label} name={node.emoji} cx={node.x} cy={node.y} size={88} scale={p} opacity={p} />;
            })}
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 04 (00:34 - 00:48) · Classic Clean (#FFFFFF) + Real Photo (`re-solar-roof.jpg`):
 * Real rooftop solar panels paired with animated Soft 3D sunbeams and circuit output.
 */
export const Scene04SolarRoof: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sunRise = easeOutQuart(progressInRange(frame, 18, Math.round(4.5 * fps)));
  const sunX = lerp(210, 330, sunRise);
  const sunY = lerp(350, 220, sunRise);
  const beamOpacity = progressInRange(frame, Math.round(3.5 * fps), Math.round(2 * fps));
  const powerFlow = progressInRange(frame, Math.round(9.5 * fps), Math.round(2 * fps));
  const photoZoom = lerp(1.0, 1.12, easeInOutCubic(frame / Math.round(14 * fps)));

  return (
    <ParallaxStage
      driftPx={24}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {/* Real Wikimedia rooftop solar photo in Classic Clean frame */}
            <MediaFrame
              src="images/renewable/re-solar-roof.jpg"
              x={560}
              y={220}
              width={1060}
              height={620}
              borderRadius={28}
              zoom={photoZoom}
              borderColor="#1E293B"
              shadow="0 22px 48px rgba(15, 23, 42, 0.14)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <defs>
                <linearGradient id="classicSolarBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <g opacity={beamOpacity}>
                <polygon points={`${sunX},${sunY} 720,340 1040,560`} fill="url(#classicSolarBeam)" />
              </g>

              {powerFlow > 0.02 && (
                <EnergyFlowPath
                  d="M 1620 530 L 1740 530 L 1740 680"
                  frame={frame}
                  speed={6}
                  color="#2563EB"
                  width={6}
                  opacity={powerFlow}
                />
              )}

              {scene.callouts[0] && (
                <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(8 * fps)} accentColor="#2563EB" />
              )}
            </svg>

            <EmojiSprite name="sun" cx={sunX} cy={sunY} size={150} rotateDeg={frame * 0.4} />
            <EmojiSprite name="light-bulb" cx={1740} cy={735} size={105} opacity={0.25 + powerFlow * 0.75} />
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="01" label="Solar Energy" accentColor="#D97706" />}
    />
  );
};

/**
 * Scene 05 (00:48 - 01:03) · White on Navy: Engineering cutaway inside a photovoltaic cell.
 */
export const Scene05PhotovoltaicCell: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const noTurbineOpacity = progressInRange(frame, Math.round(10 * fps), 20);
  const electronStart = Math.round(4 * fps);

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <g transform="translate(460 440)">
                <rect x={0} y={0} width={640} height={84} rx={8} fill="#0EA5E9" fillOpacity={0.28} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                <line x1={0} y1={84} x2={640} y2={84} stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={2.5} strokeDasharray="8 6" />
                <rect x={0} y={84} width={640} height={96} rx={8} fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
              </g>

              {[0, 1, 2, 3].map((idx) => {
                const t = ((frame + idx * 14) % 56) / 56;
                const px = 560 + idx * 130 + t * 40;
                const py = 180 + t * 270;
                return (
                  <g key={idx} opacity={Math.sin(t * Math.PI)}>
                    <line x1={px - 28} y1={py - 60} x2={px} y2={py} stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={4} strokeLinecap="round" />
                    <circle cx={px} cy={py} r={8} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
                  </g>
                );
              })}

              <path
                d="M 1100 482 L 1380 482 L 1380 680 L 780 680 L 780 620"
                fill="none"
                stroke="rgba(148,163,184,0.45)"
                strokeWidth={4}
                strokeLinejoin="round"
              />
              {frame >= electronStart && (
                <EnergyFlowPath
                  d="M 1100 482 L 1380 482 L 1380 680 L 780 680 L 780 620"
                  frame={frame}
                  speed={7}
                  color={PLAIN_LOGIC_THEME.colors.accentCyan}
                  width={5}
                />
              )}

              <g transform="translate(1380 580)">
                <circle r={42} fill={frame >= electronStart ? 'rgba(245,158,11,0.32)' : 'rgba(30,41,59,0.5)'} />
                <circle r={24} fill={frame >= electronStart ? PLAIN_LOGIC_THEME.colors.accentAmber : '#334155'} stroke="#E2E8F0" strokeWidth={2.5} />
              </g>

              {noTurbineOpacity > 0.02 && (
                <g transform="translate(1480 270)" opacity={noTurbineOpacity * 0.85}>
                  <circle r={58} fill="none" stroke="rgba(148,163,184,0.3)" strokeWidth={2.5} />
                  <path d="M 0 -42 L 8 0 L -8 0 Z M 36 24 L -4 8 L 4 -6 Z M -36 24 L -4 -6 L 4 8 Z" fill="rgba(148,163,184,0.45)" />
                  <line x1={-46} y1={-46} x2={46} y2={46} stroke={PLAIN_LOGIC_THEME.colors.accentCoral} strokeWidth={4} strokeLinecap="round" />
                  <text y={84} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkMuted} fontSize={18} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                    NO TURBINE NEEDED
                  </text>
                </g>
              )}

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={30} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
              {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={electronStart + 18} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 06 (01:03 - 01:11) · Isometric (#FFFFFF) + Real Photo (`re-solar-csp.jpg`):
 * Real concentrated solar mirror station with animated converging rays.
 */
export const Scene06ConcentratedSolar: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const focus = easeInOutCubic(progressInRange(frame, 18, 90));
  const photoZoom = lerp(1.0, 1.14, focus);

  return (
    <ParallaxStage
      driftPx={24}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <IsoPedestal cx={960} cy={835} rx={680} ry={88} depth={26} />
            </svg>

            <MediaFrame
              src="images/renewable/re-solar-csp.jpg"
              x={340}
              y={165}
              width={1240}
              height={660}
              borderRadius={30}
              zoom={photoZoom}
              borderColor="#C7BCEB"
              shadow="0 24px 52px rgba(91, 70, 168, 0.20)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <circle cx={960} cy={320} r={42 + focus * 32} fill="#F59E0B" opacity={0.18 + focus * 0.25} />
              {[460, 620, 1280, 1440].map((mx) => (
                <EnergyFlowPath
                  key={mx}
                  d={`M ${mx} 740 L 960 320`}
                  frame={frame}
                  speed={6}
                  color="#FDE047"
                  width={3.5}
                  opacity={0.3 + focus * 0.55}
                />
              ))}
              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={40} accentColor="#EA580C" />}
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 07 (01:11 - 01:19) · Classic Clean (#FFFFFF):
 * Soft 3D Sun setting, Moon & Rain Clouds rolling over solar output meter.
 */
export const Scene07SolarLimits: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nightMix = easeInOutCubic(progressInRange(frame, 10, Math.round(2.8 * fps)));
  const cloudPhase = progressInRange(frame, Math.round(3.6 * fps), Math.round(3.8 * fps));
  const cloudX = lerp(420, 920, easeInOutCubic(cloudPhase));
  const sunDropY = lerp(220, 720, nightMix);
  const outputRatio = frame < Math.round(3.5 * fps) ? lerp(0.95, 0, nightMix) : lerp(0.55, 0.25, cloudPhase);

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <line x1={120} y1={820} x2={1800} y2={820} stroke="#CBD5E1" strokeWidth={3} />
              <g transform="translate(660 460)" filter="url(#cleanShadow)">
                <polygon points="0,140 300,20 600,140" fill="#E2E8F0" stroke="#1E293B" strokeWidth={3} />
                <rect x={80} y={140} width={440} height={220} fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
                <g transform="translate(120 75) rotate(-22)">
                  <rect x={0} y={-20} width={190} height={20} rx={4} fill="#334155" stroke="#1E293B" strokeWidth={2.5} />
                </g>
              </g>

              <OutputMeter
                x={1320}
                y={710}
                width={320}
                label="Solar Output"
                ratio={outputRatio}
                color={outputRatio < 0.15 ? '#E11D48' : '#F59E0B'}
              />
            </svg>

            <EmojiSprite name="sun" cx={420} cy={sunDropY} size={135} opacity={clamp01(1 - nightMix)} />
            <EmojiSprite name="full-moon" cx={1420} cy={230} size={120} opacity={nightMix} />
            <EmojiSprite name="cloud-rain" cx={cloudX} cy={305} size={190} opacity={0.35 + cloudPhase * 0.65} />
            <EmojiSprite name="cloud-rain" cx={cloudX + 260} cy={265} size={145} opacity={0.3 + cloudPhase * 0.65} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 08 (01:19 - 01:39) · Hand-Drawn Education (Warm Sketchpad):
 * Hand-sketched atmospheric pressure zones + Soft 3D sun & wind face emojis.
 */
export const Scene08SolarWind: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heatActive = progressInRange(frame, Math.round(9 * fps), Math.round(3 * fps));
  const windActive = progressInRange(frame, Math.round(13.5 * fps), Math.round(3 * fps));

  return (
    <ParallaxStage
      driftPx={30}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <g filter="url(#handSketch)">
                <SunDisc cx={340} cy={200} r={58} frame={frame} outline />
                <path
                  d="M -100 880 Q 960 660 2020 880 L 2020 1100 L -100 1100 Z"
                  fill="#F1F5F9"
                  stroke="#1E293B"
                  strokeWidth={4}
                />
                <ellipse cx={580} cy={745} rx={260} ry={44} fill="#FDBA74" opacity={0.28 + heatActive * 0.35} />
                <ellipse cx={1420} cy={755} rx={260} ry={44} fill="#93C5FD" opacity={0.24 + heatActive * 0.32} />

                {[480, 580, 680].map((wx, idx) => (
                  <EnergyFlowPath
                    key={wx}
                    d={`M ${wx} 720 Q ${wx - 22 + idx * 14} 540 ${wx + 30} 360`}
                    frame={frame}
                    speed={4.5}
                    color="#EA580C"
                    width={4.5}
                    opacity={heatActive}
                  />
                ))}

                {[490, 560, 630].map((wy, idx) => (
                  <EnergyFlowPath
                    key={wy}
                    d={`M 1520 ${wy + 60} Q 1080 ${wy - idx * 18} 620 ${wy + 40}`}
                    frame={frame}
                    speed={7}
                    color="#0284C7"
                    width={5}
                    opacity={windActive}
                  />
                ))}
              </g>

              {scene.callouts[0] && (
                <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(11 * fps)} accentColor="#EA580C" />
              )}
              {scene.callouts[1] && (
                <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(14 * fps)} accentColor="#0284C7" />
              )}
            </svg>

            <EmojiSprite name="wind-face" cx={1555} cy={520} size={135} opacity={windActive} />
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="02" label="Wind Energy" accentColor="#0284C7" />}
    />
  );
};
