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
 * Scene 09 (01:39 - 01:47): Wind turbine nacelle cutaway showing rotor -> shaft -> generator.
 */
export const Scene09WindCutaway: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rotorDeg = frame * 3.2;
  const gearDeg = frame * 11;

  return (
    <ParallaxStage
      driftPx={22}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Incoming airflow streamlines */}
            {[280, 380, 480].map((wy) => (
              <EnergyFlowPath
                key={wy}
                d={`M 160 ${wy} Q 480 ${wy - 20} 720 ${wy + 10}`}
                frame={frame}
                speed={6}
                color="rgba(148,163,184,0.65)"
                width={3}
              />
            ))}

            {/* Mast */}
            <path d="M 960 1060 L 985 455 L 1065 455 L 1095 1060 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
            {/* Translucent nacelle housing */}
            <rect x={820} y={365} width={440} height={150} rx={36} fill="#121D33" fillOpacity={0.92} stroke="#E2E8F0" strokeWidth={3.5} />

            {/* Internal shaft, gearbox, and generator */}
            <rect x={790} y={432} width={160} height={16} fill="#94A3B8" />
            <g transform={`translate(970 440) rotate(${gearDeg})`}>
              <circle r={34} fill="none" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={5} strokeDasharray="10 6" />
              <circle r={12} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
            </g>
            <rect x={1055} y={398} width={145} height={84} rx={12} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
            <circle cx={1127} cy={440} r={24} fill="rgba(56,189,248,0.28)" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />

            {/* Electricity flowing down the tower */}
            <EnergyFlowPath d="M 1127 482 L 1030 560 L 1030 1040" frame={frame} speed={7} width={4.5} />

            {/* Sweeping 3-blade rotor */}
            <WindRotor cx={795} cy={440} bladeLength={245} rotationDeg={rotorDeg} />

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={22} accentColor={PLAIN_LOGIC_THEME.colors.inkPrimary} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={56} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 10 (01:47 - 02:03): Onshore & offshore wind farms + wind speed variability.
 */
export const Scene10WindFarms: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic wind speed curve: steady -> strong -> weak -> calm
  const sec = frame / fps;
  const speedFactor =
    sec < 8
      ? 1.0
      : sec < 11
        ? lerp(1.0, 1.8, (sec - 8) / 3)
        : sec < 13.5
          ? lerp(1.8, 0.45, (sec - 11) / 2.5)
          : lerp(0.45, 0.12, Math.min(1, (sec - 13.5) / 2.5));

  // Integrate rotor phase smoothly via piecewise formula (deterministic)
  const rotorAngle = frame * 3.8 * (sec < 8 ? 1 : sec < 11 ? 1.45 : sec < 13.5 ? 0.85 : 0.45);
  const speedLabel = sec < 8 ? 'Steady Wind' : sec < 11 ? 'Strong Gust' : sec < 13.5 ? 'Weak Breeze' : 'Near Calm';

  const onshoreXs = [280, 460, 650, 840];
  const offshoreXs = [1150, 1340, 1540, 1730];

  return (
    <ParallaxStage
      driftPx={36}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Land hills on left half + Open sea on right half */}
            <path d="M -80 780 Q 450 670 980 790 L 980 1100 L -80 1100 Z" fill="#132A2E" stroke="#34D399" strokeOpacity={0.35} strokeWidth={2} />
            <rect x={960} y={785} width={1040} height={315} fill="#0E2440" />
            <line x1={960} y1={785} x2={1980} y2={785} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={2.5} strokeOpacity={0.5} />

            {/* Wind ribbons */}
            {[280, 390, 500].map((wy) => (
              <EnergyFlowPath
                key={wy}
                d={`M 100 ${wy} Q 960 ${wy - 25} 1840 ${wy + 10}`}
                frame={frame}
                speed={4 * speedFactor}
                color="#94A3B8"
                width={2.5}
                opacity={Math.min(0.75, 0.2 + speedFactor * 0.4)}
              />
            ))}

            {/* Onshore turbines */}
            {onshoreXs.map((tx, idx) => {
              const baseY = 740 - (idx % 2) * 26;
              const hubY = baseY - 210;
              return (
                <g key={tx}>
                  <line x1={tx} y1={baseY} x2={tx} y2={hubY} stroke="#CBD5E1" strokeWidth={6} />
                  <WindRotor cx={tx} cy={hubY} bladeLength={88} rotationDeg={rotorAngle + idx * 35} />
                </g>
              );
            })}

            {/* Offshore turbines */}
            {offshoreXs.map((tx, idx) => {
              const baseY = 785;
              const hubY = baseY - 220;
              return (
                <g key={tx}>
                  <rect x={tx - 8} y={baseY - 14} width={16} height={24} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
                  <line x1={tx} y1={baseY - 14} x2={tx} y2={hubY} stroke="#E2E8F0" strokeWidth={6} />
                  <WindRotor cx={tx} cy={hubY} bladeLength={94} rotationDeg={rotorAngle + idx * 50} />
                </g>
              );
            })}

            <OutputMeter
              x={1360}
              y={110}
              width={360}
              label={`Wind: ${speedLabel}`}
              ratio={Math.min(1, speedFactor / 1.6)}
              color={speedFactor < 0.35 ? PLAIN_LOGIC_THEME.colors.accentCoral : PLAIN_LOGIC_THEME.colors.accentCyan}
            />
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 11 (02:03 - 02:20): Sun-powered water cycle feeding mountain river & reservoir.
 */
export const Scene11WaterCycle: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rainActive = progressInRange(frame, Math.round(6 * fps), Math.round(2 * fps));

  return (
    <ParallaxStage
      driftPx={24}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <SunDisc cx={1540} cy={220} r={58} frame={frame} />

            {/* Mountains on left & Ocean on right */}
            <path d="M -80 860 L 240 420 L 520 680 L 760 540 L 1060 800 L 1980 800 L 1980 1100 L -80 1100 Z" fill="#162544" stroke="rgba(148,163,184,0.35)" strokeWidth={2.5} />
            <rect x={1060} y={800} width={940} height={300} fill="#0369A1" fillOpacity={0.55} />

            {/* Evaporation rising from ocean */}
            {[1260, 1420, 1580].map((ex) => (
              <EnergyFlowPath
                key={ex}
                d={`M ${ex} 790 Q ${ex - 40} 580 ${ex - 160} 340`}
                frame={frame}
                speed={3.5}
                color={PLAIN_LOGIC_THEME.colors.accentAmber}
                width={3}
                opacity={0.7}
              />
            ))}

            {/* Rain cloud over mountains */}
            <CloudVector cx={460} cy={260} scale={1.55} fill="#475569" opacity={0.92} />

            {/* Falling raindrops */}
            {rainActive > 0.05 &&
              [0, 1, 2, 3, 4, 5, 6].map((idx) => {
                const t = ((frame + idx * 9) % 42) / 42;
                const rx = 340 + idx * 42;
                const ry = 310 + t * 240;
                return (
                  <line
                    key={idx}
                    x1={rx}
                    y1={ry}
                    x2={rx - 6}
                    y2={ry + 22}
                    stroke={PLAIN_LOGIC_THEME.colors.accentCyan}
                    strokeWidth={3}
                    strokeLinecap="round"
                    opacity={rainActive * Math.sin(t * Math.PI)}
                  />
                );
              })}

            {/* Winding downhill stream & reservoir */}
            <EnergyFlowPath
              d="M 380 540 Q 520 620 660 720 Q 840 775 1060 800"
              frame={frame}
              speed={5}
              color="#38BDF8"
              width={10}
            />

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(5 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="03" label="Hydroelectric Energy" accentColor="#60A5FA" />}
    />
  );
};

/**
 * Scene 12 (02:20 - 02:44): Hydroelectric dam cutaway + run-of-river comparison.
 */
export const Scene12HydroDam: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const riverSplit = easeInOutCubic(progressInRange(frame, Math.round(14 * fps), Math.round(2 * fps)));
  const turbineRot = frame * 6.5;

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Main Dam Cutaway */}
            <g transform={`translate(${lerp(0, -240, riverSplit)} 0)`}>
              {/* Upper reservoir */}
              <rect x={140} y={360} width={580} height={460} fill="#0284C7" fillOpacity={0.45} />
              <line x1={140} y1={360} x2={720} y2={360} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />

              {/* Concrete dam wall with angled penstock channel */}
              <path
                d="M 700 320 L 840 320 L 1060 820 L 700 820 Z"
                fill="#1E293B"
                stroke="#E2E8F0"
                strokeWidth={3.5}
              />
              {/* Penstock water chute */}
              <EnergyFlowPath
                d="M 650 510 L 920 690 L 1220 755"
                frame={frame}
                speed={8}
                color="#38BDF8"
                width={26}
              />

              {/* Submerged Turbine + Generator Hall */}
              <g transform={`translate(930 695) rotate(${turbineRot})`}>
                <circle r={42} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <line key={a} x1={0} y1={-34} x2={0} y2={34} stroke="#E2E8F0" strokeWidth={5} transform={`rotate(${a})`} />
                ))}
              </g>
              {/* Generator unit above */}
              <rect x={885} y={470} width={90} height={88} rx={10} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={3} />
              <line x1={930} y1={558} x2={930} y2={653} stroke="#CBD5E1" strokeWidth={8} />
              <EnergyFlowPath d="M 975 514 L 1240 514" frame={frame} speed={6} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={4} />

              {/* Tailrace water */}
              <rect x={1040} y={735} width={420} height={85} fill="#0284C7" fillOpacity={0.35} />
            </g>

            {/* Secondary Run-of-River Comparison Card on Right */}
            {riverSplit > 0.02 && (
              <g transform="translate(1240 310)" opacity={riverSplit}>
                <rect x={0} y={0} width={540} height={460} rx={20} fill="rgba(15,23,42,0.88)" stroke="rgba(148,163,184,0.35)" strokeWidth={2} />
                <text x={36} y={54} fill={PLAIN_LOGIC_THEME.colors.accentCyan} fontSize={20} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                  RUN-OF-RIVER FLOW
                </text>
                <rect x={36} y={200} width={468} height={110} fill="#0284C7" fillOpacity={0.35} />
                <EnergyFlowPath d="M 40 255 L 500 255" frame={frame} speed={6.5} color="#38BDF8" width={8} />
                <g transform={`translate(270 255) rotate(${turbineRot * 0.8})`}>
                  <circle r={36} fill="#0F172A" stroke="#E2E8F0" strokeWidth={3} />
                  <line x1={-28} y1={0} x2={28} y2={0} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />
                  <line x1={0} y1={-28} x2={0} y2={28} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />
                </g>
                <text x={36} y={395} fill={PLAIN_LOGIC_THEME.colors.inkMuted} fontSize={20} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                  No massive dam wall needed
                </text>
              </g>
            )}

            {riverSplit < 0.3 && scene.callouts[0] && (
              <CalloutPin callout={scene.callouts[0]} appearAtFrame={36} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />
            )}
            {riverSplit < 0.3 && scene.callouts[1] && (
              <CalloutPin callout={scene.callouts[1]} appearAtFrame={84} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />
            )}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 13 (02:44 - 02:49): Ecological & community impact of large dams.
 */
export const Scene13HydroImpact: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rise = easeInOutCubic(progressInRange(frame, 10, 90));
  const waterY = lerp(590, 510, rise);

  return (
    <ParallaxStage
      driftPx={14}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Upstream flooded shoreline + houses */}
            <rect x={180} y={waterY} width={860} height={820 - waterY} fill="#0284C7" fillOpacity={0.45} />
            <path d="M 180 620 L 420 550 L 540 590 L 540 820 L 180 820 Z" fill="#1E293B" />
            {[290, 380].map((hx) => (
              <g key={hx} transform={`translate(${hx} 525)`}>
                <polygon points="0,35 32,8 64,35" fill="#475569" stroke={PLAIN_LOGIC_THEME.colors.accentCoral} strokeWidth={2} />
                <rect x={8} y={35} width={48} height={38} fill="#334155" />
              </g>
            ))}

            {/* Dam barrier */}
            <rect x={1020} y={400} width={90} height={420} fill="#334155" stroke={PLAIN_LOGIC_THEME.colors.accentCoral} strokeWidth={3.5} />

            {/* Downstream river & blocked fish turning back */}
            <rect x={1110} y={640} width={630} height={180} fill="#0284C7" fillOpacity={0.32} />
            {[0, 1, 2].map((idx) => {
              const cycle = ((frame + idx * 18) % 90) / 90;
              const swimmingBack = cycle > 0.5;
              const fx = swimmingBack
                ? lerp(1165, 1480, (cycle - 0.5) * 2)
                : lerp(1480, 1165, cycle * 2);
              const fy = 700 + idx * 36;
              return (
                <g key={idx} transform={`translate(${fx} ${fy}) scale(${swimmingBack ? 1 : -1} 1)`}>
                  <path d="M -22 0 Q 0 -14 22 0 Q 0 14 -22 0 M -20 0 L -32 -10 L -32 10 Z" fill="#94A3B8" />
                </g>
              );
            })}
            <circle cx={1110} cy={725} r={42} fill="none" stroke={PLAIN_LOGIC_THEME.colors.accentCoral} strokeWidth={3} strokeDasharray="8 6" />
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 14 (02:49 - 03:08): Plants absorbing sunlight -> wood, crop leftovers, food wastes.
 */
export const Scene14BiomassPlants: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const grow = easeInOutCubic(progressInRange(frame, Math.round(5 * fps), Math.round(4 * fps)));
  const stemHeight = lerp(40, 290, grow);

  const feedstocks = [
    { label: 'Wood', startSec: 12.2, y: 310, color: PLAIN_LOGIC_THEME.colors.accentAmber },
    { label: 'Crop leftovers', startSec: 13.6, y: 510, color: PLAIN_LOGIC_THEME.colors.accentEmerald },
    { label: 'Food waste', startSec: 15.4, y: 710, color: PLAIN_LOGIC_THEME.colors.accentCyan },
  ];

  return (
    <ParallaxStage
      driftPx={20}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <SunDisc cx={340} cy={220} r={54} frame={frame} />

            {/* Sunlight rays feeding plant */}
            <EnergyFlowPath d="M 390 260 L 630 500" frame={frame} speed={4} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={4} opacity={0.65} />

            {/* Ground & growing glowing plant */}
            <line x1={260} y1={820} x2={980} y2={820} stroke="rgba(148,163,184,0.35)" strokeWidth={3} />
            <line x1={620} y1={820} x2={620} y2={820 - stemHeight} stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={10} strokeLinecap="round" />
            {grow > 0.35 && (
              <g transform={`translate(620 ${820 - stemHeight * 0.72}) scale(${grow})`}>
                <path d="M 0 0 C -90 -30 -110 -110 -10 -110 C 20 -70 20 -30 0 0 Z" fill={PLAIN_LOGIC_THEME.colors.accentEmerald} fillOpacity={0.82} />
                <path d="M 0 -40 C 90 -70 110 -150 10 -150 C -20 -110 -20 -70 0 -40 Z" fill="#10B981" fillOpacity={0.88} />
              </g>
            )}

            {/* Branching organic feedstock cards */}
            {feedstocks.map((item) => {
              const p = progressInRange(frame, Math.round(item.startSec * fps), 18);
              if (p <= 0.01) return null;
              return (
                <g key={item.label} opacity={p}>
                  <EnergyFlowPath d={`M 680 540 Q 920 ${item.y} 1120 ${item.y}`} frame={frame} speed={4} color={item.color} width={3} />
                  <g transform={`translate(1130 ${item.y - 52})`}>
                    <rect width={420} height={104} rx={16} fill="#121D33" stroke={item.color} strokeWidth={2.5} />
                    <circle cx={58} cy={52} r={24} fill={item.color} fillOpacity={0.22} stroke={item.color} strokeWidth={2} />
                    <text x={106} y={60} fill={PLAIN_LOGIC_THEME.colors.inkPrimary} fontSize={26} fontWeight={600} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                      {item.label}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="04" label="Biomass Energy" accentColor={PLAIN_LOGIC_THEME.colors.accentEmerald} />}
    />
  );
};

/**
 * Scene 15 (03:08 - 03:25): Split view: Biomass combustion heat vs. Microbial biogas digestion.
 */
export const Scene15BiomassPathways: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rightFocus = progressInRange(frame, Math.round(5 * fps), 24);

  return (
    <ParallaxStage
      driftPx={16}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <line x1={960} y1={170} x2={960} y2={900} stroke="rgba(148,163,184,0.2)" strokeWidth={2} strokeDasharray="8 8" />

            {/* LEFT: Combustion Boiler -> Heat -> Electricity */}
            <g transform="translate(220 330)">
              <rect x={40} y={140} width={340} height={310} rx={18} fill="#121D33" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={3} />
              {/* Flame inside chamber */}
              <path
                d={`M 160 410 C 160 330 210 ${280 - Math.sin(frame * 0.25) * 14} 210 270 C 240 320 270 350 260 410 Z`}
                fill={PLAIN_LOGIC_THEME.colors.accentAmber}
              />
              {/* Steam coil leading to mini turbine */}
              <EnergyFlowPath d="M 210 140 L 210 60 L 470 60 L 470 220" frame={frame} speed={5} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={5} />
              <circle cx={470} cy={270} r={52} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              <path d="M 476 244 L 456 272 L 472 272 L 464 298 L 488 268 L 472 268 Z" fill={PLAIN_LOGIC_THEME.colors.accentCyan} />
            </g>

            {/* RIGHT: Anaerobic Biogas Digester Dome + Microbes */}
            <g transform="translate(1100 320)" opacity={0.45 + rightFocus * 0.55}>
              <path
                d="M 80 460 L 80 280 C 80 120 440 120 440 280 L 440 460 Z"
                fill="#121D33"
                stroke={PLAIN_LOGIC_THEME.colors.accentEmerald}
                strokeWidth={3.5}
              />
              {/* Organic sludge + microbes */}
              <rect x={84} y={320} width={352} height={136} fill="#064E3B" fillOpacity={0.65} />
              {[0, 1, 2, 3, 4, 5].map((m) => {
                const bx = 135 + m * 50 + Math.sin(frame * 0.1 + m) * 10;
                const by = 385 + Math.cos(frame * 0.12 + m * 2) * 18;
                return <circle key={m} cx={bx} cy={by} r={10} fill={PLAIN_LOGIC_THEME.colors.accentEmerald} />;
              })}
              {/* Rising biogas bubbles piped out */}
              {[0, 1, 2, 3].map((b) => {
                const t = ((frame + b * 14) % 56) / 56;
                return (
                  <circle
                    key={b}
                    cx={160 + b * 55}
                    cy={315 - t * 140}
                    r={8}
                    fill={PLAIN_LOGIC_THEME.colors.accentCyan}
                    opacity={Math.sin(t * Math.PI)}
                  />
                );
              })}
              <EnergyFlowPath d="M 260 158 L 260 60 L 530 60 L 530 240" frame={frame} speed={5} color={PLAIN_LOGIC_THEME.colors.accentEmerald} width={5} />
              <rect x={485} y={240} width={90} height={135} rx={18} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentEmerald} strokeWidth={3} />
              <text x={530} y={316} textAnchor="middle" fill={PLAIN_LOGIC_THEME.colors.inkPrimary} fontSize={20} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                GAS
              </text>
            </g>

            {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={24} accentColor={PLAIN_LOGIC_THEME.colors.accentAmber} />}
            {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(6 * fps)} accentColor={PLAIN_LOGIC_THEME.colors.accentEmerald} />}
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 16 (03:25 - 03:36): Biomass emissions & monocrop land-use trade-offs.
 */
export const Scene16BiomassLimits: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cropShift = easeInOutCubic(progressInRange(frame, Math.round(4.5 * fps), Math.round(3.5 * fps)));

  return (
    <ParallaxStage
      driftPx={18}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            {/* Left: Smokestack emissions */}
            <g transform="translate(360 390)">
              <path d="M 80 420 L 105 160 L 165 160 L 190 420 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
              {[0, 1, 2, 3].map((s) => {
                const t = ((frame + s * 16) % 64) / 64;
                return (
                  <circle
                    key={s}
                    cx={135 + t * 90}
                    cy={140 - t * 180}
                    r={22 + t * 28}
                    fill={PLAIN_LOGIC_THEME.colors.accentCoral}
                    opacity={(1 - t) * 0.45}
                  />
                );
              })}
            </g>

            {/* Right: Mixed forest shifting to monocrop fuel rows */}
            <g transform="translate(960 330)">
              <rect x={0} y={420} width={660} height={60} rx={8} fill="#14233F" />
              {[0, 1, 2, 3, 4].map((idx) => {
                const tx = 80 + idx * 125;
                const treeOpacity = 1 - cropShift;
                return (
                  <g key={idx}>
                    <g opacity={treeOpacity} transform={`translate(${tx} 420)`}>
                      <line x1={0} y1={0} x2={0} y2={-90} stroke="#64748B" strokeWidth={8} />
                      <circle cx={0} cy={-120} r={48 - (idx % 2) * 12} fill={PLAIN_LOGIC_THEME.colors.accentEmerald} fillOpacity={0.65} />
                    </g>
                    <g opacity={cropShift} transform={`translate(${tx} 420)`}>
                      <line x1={-20} y1={0} x2={-20} y2={-85} stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={5} />
                      <line x1={20} y1={0} x2={20} y2={-85} stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={5} />
                    </g>
                  </g>
                );
              })}
            </g>
          </svg>
        </CameraRig>
      }
    />
  );
};
