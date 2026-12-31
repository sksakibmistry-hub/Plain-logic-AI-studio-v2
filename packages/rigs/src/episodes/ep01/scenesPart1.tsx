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
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CalloutPin } from '../../CalloutPin';
import { CameraRig } from '../../CameraRig';
import { ParallaxStage } from '../../ParallaxStage';
import { ChapterBadge } from '../../components/ChapterBadge';
import { CloudVector, EnergyFlowPath, OutputMeter, SunDisc } from './sharedPrimitives';

export interface SceneComponentProps {
  scene: SceneSpec;
}

/**
 * Scene 01 (00:00 - 00:05): Smartphone at 3% plugged in and charging smoothly.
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
  const barColor =
    pct < 20
      ? PLAIN_LOGIC_THEME.colors.accentCoral
      : pct < 65
        ? PLAIN_LOGIC_THEME.colors.accentAmber
        : PLAIN_LOGIC_THEME.colors.accentEmerald;
  const blink = !isCharging && Math.floor(frame / 8) % 2 === 0 ? 0.35 : 1;

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Charging cable entering from left */}
            <g transform={`translate(${cableX} 0)`}>
              <path
                d="M -60 540 L 820 540"
                stroke="#334155"
                strokeWidth={16}
                strokeLinecap="round"
              />
              <rect x={800} y={518} width={78} height={44} rx={8} fill="#475569" stroke="#94A3B8" strokeWidth={2} />
              <rect x={878} y={528} width={28} height={24} rx={4} fill="#CBD5E1" />
              {isCharging && (
                <EnergyFlowPath
                  d="M 0 540 L 896 540"
                  frame={frame}
                  speed={10}
                  color={PLAIN_LOGIC_THEME.colors.accentCyan}
                  width={5}
                />
              )}
            </g>

            {/* Asymmetric right-of-center phone silhouette */}
            <g transform="translate(906 230)">
              <rect
                x={0}
                y={0}
                width={310}
                height={620}
                rx={42}
                fill="#0F172A"
                stroke="#E2E8F0"
                strokeWidth={4}
              />
              <rect
                x={18}
                y={22}
                width={274}
                height={576}
                rx={28}
                fill="#09101E"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth={1.5}
              />
              {/* Battery icon */}
              <g transform="translate(80 215)" opacity={blink}>
                <rect
                  x={0}
                  y={0}
                  width={150}
                  height={82}
                  rx={14}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={4}
                />
                <rect x={152} y={24} width={12} height={34} rx={4} fill="#E2E8F0" />
                <rect
                  x={10}
                  y={10}
                  width={Math.max(8, 130 * (pct / 100))}
                  height={62}
                  rx={8}
                  fill={barColor}
                />
              </g>
              <text
                x={155}
                y={360}
                textAnchor="middle"
                fill={barColor}
                fontSize={54}
                fontWeight={700}
                fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}
              >
                {pct}%
              </text>
            </g>
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 02 (00:05 - 00:14): Tracing current from distant conversion machine over transmission lines to a home.
 */
export const Scene02PowerLine: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rotorRot = frame * 5;

  return (
    <ParallaxStage
      driftPx={36}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Horizon ground */}
            <line x1={80} y1={740} x2={1840} y2={740} stroke="rgba(148,163,184,0.3)" strokeWidth={2} />

            {/* Left: Energy-conversion generator station */}
            <g transform="translate(260 510)">
              <rect x={0} y={40} width={280} height={190} rx={16} fill="#14223B" stroke="#E2E8F0" strokeWidth={3} />
              <g transform={`translate(88 135) rotate(${rotorRot})`}>
                <circle r={48} fill="none" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} strokeDasharray="12 8" />
                <line x1={-40} y1={0} x2={40} y2={0} stroke="#E2E8F0" strokeWidth={3} />
                <line x1={0} y1={-40} x2={0} y2={40} stroke="#E2E8F0" strokeWidth={3} />
              </g>
              <g transform={`translate(88 135) rotate(${rotorRot})`}>
                <circle r={12} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
              </g>
              <rect x={175} y={96} width={72} height={78} rx={8} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={2.5} />
              <path d="M 215 112 L 200 138 L 214 138 L 206 160 L 226 132 L 212 132 Z" fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
            </g>

            {/* Transmission pylons */}
            {[740, 1080, 1400].map((px) => (
              <g key={px} transform={`translate(${px} 440)`}>
                <path d="M -36 300 L -10 0 L 10 0 L 36 300 M -52 65 L 52 65 M -40 125 L 40 125" fill="none" stroke="#94A3B8" strokeWidth={3} strokeLinejoin="round" />
              </g>
            ))}

            {/* Animated sag power lines */}
            <EnergyFlowPath
              d="M 540 595 Q 640 520 740 505 Q 910 560 1080 505 Q 1240 560 1400 505 Q 1500 545 1590 580"
              frame={frame}
              speed={6}
              width={4}
            />

            {/* Right: House illuminated */}
            <g transform="translate(1560 510)">
              <path d="M 0 90 L 110 10 L 220 90 L 220 230 L 0 230 Z" fill="#14223B" stroke="#E2E8F0" strokeWidth={3} />
              <rect x={80} y={120} width={60} height={60} rx={6} fill="rgba(245, 158, 11, 0.35)" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={2.5} />
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={30} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 03 (00:14 - 00:34): Coal dims out -> 5 renewable emblems illuminate & reveal solar interconnections.
 */
export const Scene03FiveSources: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coalFade = 1 - progressInRange(frame, Math.round(3.5 * fps), Math.round(1.5 * fps));
  const linkProgress = easeInOutCubic(progressInRange(frame, Math.round(13.5 * fps), Math.round(3 * fps)));

  const nodes = [
    { label: 'Sunlight', x: 960, y: 240, revealSec: 6.0, color: PLAIN_LOGIC_THEME.colors.accentAmber },
    { label: 'Moving Air', x: 1320, y: 430, revealSec: 7.4, color: PLAIN_LOGIC_THEME.colors.accentCyan },
    { label: 'Flowing Water', x: 1210, y: 760, revealSec: 8.8, color: '#60A5FA' },
    { label: 'Earth Heat', x: 710, y: 760, revealSec: 10.2, color: PLAIN_LOGIC_THEME.colors.accentCoral },
    { label: 'Ocean', x: 600, y: 430, revealSec: 11.6, color: PLAIN_LOGIC_THEME.colors.accentEmerald },
  ];

  return (
    <ParallaxStage
      driftPx={22}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Early coal/gas icon fading away */}
            {coalFade > 0.01 && (
              <g transform="translate(960 540)" opacity={coalFade}>
                <rect x={-110} y={-85} width={220} height={170} rx={20} fill="#1E293B" stroke="#64748B" strokeWidth={3} />
                <path d="M -30 40 L -15 -35 L 15 -35 L 30 40 Z" fill="#475569" />
                <circle cx={0} cy={-58} r={22} fill="rgba(148,163,184,0.4)" />
                <line x1={-85} y1={-65} x2={85} y2={65} stroke={PLAIN_LOGIC_THEME.colors.accentCoral} strokeWidth={6} strokeLinecap="round" />
              </g>
            )}

            {/* Dotted interconnection lines from Sunlight -> Wind / Water */}
            {linkProgress > 0.02 && (
              <g opacity={linkProgress}>
                <EnergyFlowPath d="M 960 240 L 1320 430" frame={frame} speed={3} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={3} />
                <EnergyFlowPath d="M 960 240 L 1210 760" frame={frame} speed={3} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={3} />
                <EnergyFlowPath d="M 1320 430 L 600 430" frame={frame} speed={2.5} color={PLAIN_LOGIC_THEME.colors.accentCyan} width={2.5} opacity={0.65} />
              </g>
            )}

            {/* Central electricity hub */}
            <g opacity={progressInRange(frame, Math.round(5 * fps), 24)} transform="translate(960 530)">
              <circle r={66} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              <path d="M 8 -34 L -18 4 L 2 4 L -8 34 L 20 -4 L 0 -4 Z" fill={PLAIN_LOGIC_THEME.colors.accentCyan} />
            </g>

            {/* Five renewable nodes */}
            {nodes.map((node, i) => {
              const p = spring({
                frame: Math.max(0, frame - Math.round(node.revealSec * fps)),
                fps,
                config: SPRING_PRESETS.calloutReveal,
              });
              if (p <= 0.01) return null;
              return (
                <g key={node.label} transform={`translate(${node.x} ${node.y}) scale(${p})`} opacity={p}>
                  <circle r={72} fill="#121D33" stroke={node.color} strokeWidth={3.5} />
                  {i === 0 && <circle r={26} fill={node.color} />}
                  {i === 1 && (
                    <path d="M -30 -10 Q 0 -26 28 -10 M -32 8 Q 0 22 30 6" fill="none" stroke={node.color} strokeWidth={4} strokeLinecap="round" />
                  )}
                  {i === 2 && (
                    <path d="M -32 0 Q -16 -22 0 0 T 32 0 M -26 16 Q -10 -4 6 16 T 30 16" fill="none" stroke={node.color} strokeWidth={4} strokeLinecap="round" />
                  )}
                  {i === 3 && (
                    <g>
                      <circle r={24} fill="none" stroke={node.color} strokeWidth={3.5} />
                      <circle r={11} fill={node.color} />
                    </g>
                  )}
                  {i === 4 && (
                    <path d="M -34 10 C -18 -14 0 -14 14 6 C 24 18 34 8 36 0" fill="none" stroke={node.color} strokeWidth={4.5} strokeLinecap="round" />
                  )}
                  <text
                    y={104}
                    textAnchor="middle"
                    fill={PLAIN_LOGIC_THEME.colors.inkPrimary}
                    fontSize={22}
                    fontWeight={600}
                    fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 04 (00:34 - 00:48): Morning sunlight hitting rooftop solar panels.
 */
export const Scene04SolarRoof: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sunRise = easeOutQuart(progressInRange(frame, 18, Math.round(4.5 * fps)));
  const sunX = lerp(220, 380, sunRise);
  const sunY = lerp(340, 210, sunRise);
  const beamOpacity = progressInRange(frame, Math.round(3.5 * fps), Math.round(2 * fps));
  const powerFlow = progressInRange(frame, Math.round(9.5 * fps), Math.round(2 * fps));

  return (
    <ParallaxStage
      driftPx={24}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <SunDisc cx={sunX} cy={sunY} r={62} frame={frame} opacity={0.95} />

            {/* Diagonal sunlight beams hitting roof */}
            <g opacity={beamOpacity * 0.35}>
              <polygon points={`${sunX},${sunY} 920,440 1240,560`} fill="url(#solarBeamGrad)" />
            </g>
            <defs>
              <linearGradient id="solarBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={PLAIN_LOGIC_THEME.colors.accentAmber} stopOpacity="0.65" />
                <stop offset="100%" stopColor={PLAIN_LOGIC_THEME.colors.accentAmber} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Ground line */}
            <line x1={120} y1={820} x2={1800} y2={820} stroke="rgba(148,163,184,0.3)" strokeWidth={2} />

            {/* Modern architectural house cutaway */}
            <g transform="translate(760 360)">
              <polygon points="0,160 360,20 720,160" fill="#1E293B" stroke="#E2E8F0" strokeWidth={3.5} />
              <rect x={60} y={160} width={600} height={300} fill="#111C33" stroke="#94A3B8" strokeWidth={2.5} />
              {/* Warm window */}
              <rect x={140} y={240} width={120} height={100} rx={6} fill="rgba(245,158,11,0.22)" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={2} />
              {/* Tilted rooftop solar panel array */}
              <g transform="translate(120 82) rotate(-21)">
                <rect x={0} y={-28} width={230} height={24} rx={4} fill="#0284C7" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                {[45, 90, 135, 180].map((gx) => (
                  <line key={gx} x1={gx} y1={-28} x2={gx} y2={-4} stroke="rgba(248,250,252,0.45)" strokeWidth={1.5} />
                ))}
              </g>
              {powerFlow > 0.02 && (
                <EnergyFlowPath
                  d="M 270 60 L 420 120 L 420 340 L 540 340"
                  frame={frame}
                  speed={5}
                  color={PLAIN_LOGIC_THEME.colors.accentCyan}
                  width={4}
                  opacity={powerFlow}
                />
              )}
              {/* Indoor glowing lamp */}
              <circle cx={540} cy={340} r={24} fill={powerFlow > 0.5 ? PLAIN_LOGIC_THEME.colors.accentAmber : '#1E293B'} opacity={0.3 + powerFlow * 0.7} />
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(8 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="01" label="Solar Energy" accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
    />
  );
};

/**
 * Scene 05 (00:48 - 01:03): Photovoltaic cell cutaway showing photon -> electron flow without a turbine.
 */
export const Scene05PhotovoltaicCell: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const noTurbineOpacity = progressInRange(frame, Math.round(10 * fps), 20);
  const electronStart = Math.round(4 * fps);

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* PV Silicon Cell Cutaway */}
            <g transform="translate(460 440)">
              {/* Top N-type layer */}
              <rect x={0} y={0} width={640} height={84} rx={8} fill="#0EA5E9" fillOpacity={0.28} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              {/* P-N Junction line */}
              <line x1={0} y1={84} x2={640} y2={84} stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={2.5} strokeDasharray="8 6" />
              {/* Bottom P-type layer */}
              <rect x={0} y={84} width={640} height={96} rx={8} fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
            </g>

            {/* Incoming amber photons hitting the cell */}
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

            {/* External electrical circuit loop */}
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

            {/* Illuminated bulb in circuit */}
            <g transform="translate(1380 580)">
              <circle r={42} fill={frame >= electronStart ? 'rgba(245,158,11,0.32)' : 'rgba(30,41,59,0.5)'} />
              <circle r={24} fill={frame >= electronStart ? PLAIN_LOGIC_THEME.colors.accentAmber : '#334155'} stroke="#E2E8F0" strokeWidth={2.5} />
            </g>

            {/* Dimmed crossed-out turbine emphasizing "no spinning turbine" */}
            {noTurbineOpacity > 0.02 && (
              <g transform="translate(1480 270)" opacity={noTurbineOpacity * 0.8}>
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
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 06 (01:03 - 01:11): Concentrated solar mirrors focusing rays onto a central receiver tower.
 */
export const Scene06ConcentratedSolar: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const focus = easeInOutCubic(progressInRange(frame, 18, 90));
  const mirrorXs = [320, 460, 600, 740, 1180, 1320, 1460, 1600];

  return (
    <ParallaxStage
      driftPx={24}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <line x1={120} y1={820} x2={1800} y2={820} stroke="rgba(148,163,184,0.3)" strokeWidth={2} />

            {/* Central tower */}
            <path d="M 920 820 L 942 320 L 978 320 L 1000 820 Z" fill="#1E293B" stroke="#E2E8F0" strokeWidth={3} />
            {/* Receiver heat glow */}
            <circle cx={960} cy={305} r={34 + focus * 32} fill={PLAIN_LOGIC_THEME.colors.accentAmber} opacity={0.25 + focus * 0.4} />
            <rect x={934} y={270} width={52} height={70} rx={8} fill={PLAIN_LOGIC_THEME.colors.accentAmber} stroke="#FEF3C7" strokeWidth={3} />

            {/* Mirror array & reflected beams */}
            {mirrorXs.map((mx) => {
              const tilt = mx < 960 ? 22 : -22;
              return (
                <g key={mx}>
                  <line
                    x1={mx}
                    y1={760}
                    x2={960}
                    y2={305}
                    stroke={PLAIN_LOGIC_THEME.colors.accentAmber}
                    strokeWidth={3}
                    opacity={0.18 + focus * 0.55}
                  />
                  <g transform={`translate(${mx} 765)`}>
                    <line x1={0} y1={0} x2={0} y2={55} stroke="#64748B" strokeWidth={4} />
                    <rect x={-36} y={-8} width={72} height={12} rx={3} fill="#E2E8F0" transform={`rotate(${tilt})`} />
                  </g>
                </g>
              );
            })}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={40} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 07 (01:11 - 01:19): Nightfall & cloud cover reducing solar panel output.
 */
export const Scene07SolarLimits: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nightMix = easeInOutCubic(progressInRange(frame, 10, Math.round(2.8 * fps)));
  const cloudPhase = progressInRange(frame, Math.round(3.6 * fps), Math.round(3.8 * fps));
  const cloudX = lerp(420, 960, easeInOutCubic(cloudPhase));
  const sunDropY = lerp(220, 720, nightMix);
  const outputRatio = frame < Math.round(3.5 * fps) ? lerp(0.95, 0, nightMix) : lerp(0.55, 0.25, cloudPhase);

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Setting sun */}
            <SunDisc cx={420} cy={sunDropY} r={54} frame={frame} opacity={clamp01(1 - nightMix)} />

            {/* Crescent moon appearing in night sky */}
            <g transform="translate(1420 230)" opacity={nightMix}>
              <path d="M 0 -42 A 42 42 0 1 0 38 24 A 34 34 0 1 1 0 -42 Z" fill="#E2E8F0" />
            </g>

            {/* Rooftop silhouette */}
            <line x1={120} y1={820} x2={1800} y2={820} stroke="rgba(148,163,184,0.28)" strokeWidth={2} />
            <g transform="translate(660 460)">
              <polygon points="0,140 300,20 600,140" fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
              <rect x={80} y={140} width={440} height={220} fill="#0F172A" stroke="#64748B" strokeWidth={2.5} />
              <g transform="translate(120 75) rotate(-22)">
                <rect x={0} y={-20} width={190} height={20} rx={3} fill="#0F172A" stroke="#475569" strokeWidth={2.5} />
              </g>
            </g>

            {/* Drifting clouds blocking sunlight */}
            <CloudVector cx={cloudX} cy={310} scale={1.35} fill="#475569" opacity={0.25 + cloudPhase * 0.68} />
            <CloudVector cx={cloudX + 240} cy={270} scale={1.0} fill="#64748B" opacity={0.2 + cloudPhase * 0.65} />

            {/* Clean output meter */}
            <OutputMeter
              x={1320}
              y={710}
              width={320}
              label="Solar Output"
              ratio={outputRatio}
              color={outputRatio < 0.15 ? PLAIN_LOGIC_THEME.colors.accentCoral : PLAIN_LOGIC_THEME.colors.accentAmber}
            />
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 08 (01:19 - 01:39): Uneven solar heating -> air pressure differences -> horizontal wind currents.
 */
export const Scene08SolarWind: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heatActive = progressInRange(frame, Math.round(9 * fps), Math.round(3 * fps));
  const windActive = progressInRange(frame, Math.round(13.5 * fps), Math.round(3 * fps));

  return (
    <ParallaxStage
      driftPx={30}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <SunDisc cx={340} cy={200} r={58} frame={frame} />

            {/* Curved Earth surface horizon */}
            <path
              d="M -100 880 Q 960 660 2020 880 L 2020 1100 L -100 1100 Z"
              fill="#14233F"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth={3}
            />

            {/* Warm uneven heated zone (left) vs cool zone (right) */}
            <ellipse cx={580} cy={745} rx={260} ry={44} fill={PLAIN_LOGIC_THEME.colors.accentAmber} opacity={0.18 + heatActive * 0.25} />
            <ellipse cx={1420} cy={755} rx={260} ry={44} fill={PLAIN_LOGIC_THEME.colors.accentCyan} opacity={0.14 + heatActive * 0.18} />

            {/* Rising warm plumes */}
            {[480, 580, 680].map((wx, idx) => (
              <EnergyFlowPath
                key={wx}
                d={`M ${wx} 720 Q ${wx - 22 + idx * 14} 540 ${wx + 30} 360`}
                frame={frame}
                speed={4.5}
                color={PLAIN_LOGIC_THEME.colors.accentAmber}
                width={4}
                opacity={heatActive}
              />
            ))}

            {/* Horizontal pressure-driven wind streamlines */}
            {[490, 560, 630].map((wy, idx) => (
              <EnergyFlowPath
                key={wy}
                d={`M 1520 ${wy + 60} Q 1080 ${wy - idx * 18} 620 ${wy + 40}`}
                frame={frame}
                speed={7}
                color={PLAIN_LOGIC_THEME.colors.accentCyan}
                width={4.5}
                opacity={windActive}
              />
            ))}

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(11 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(14 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="02" label="Wind Energy" accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
    />
  );
};
