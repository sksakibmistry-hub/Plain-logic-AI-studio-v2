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
  IsoPedestal,
  MediaFrame,
  OutputMeter,
  PaperCard,
  StyleFilterDefs,
} from './sharedPrimitives';

/**
 * Scene 09 (01:39 - 01:47) · White on Navy: Engineering nacelle cutaway + Soft 3D gear accent.
 */
export const Scene09WindCutaway: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rotorDeg = frame * 3.2;
  const gearDeg = frame * 11;

  return (
    <ParallaxStage
      driftPx={22}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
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

              <path d="M 960 1060 L 985 455 L 1065 455 L 1095 1060 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth={3} />
              <rect x={820} y={365} width={440} height={150} rx={36} fill="#121D33" fillOpacity={0.92} stroke="#E2E8F0" strokeWidth={3.5} />

              <rect x={790} y={432} width={160} height={16} fill="#94A3B8" />
              <g transform={`translate(970 440) rotate(${gearDeg})`}>
                <circle r={34} fill="none" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={5} strokeDasharray="10 6" />
                <circle r={12} fill={PLAIN_LOGIC_THEME.colors.accentAmber} />
              </g>
              <rect x={1055} y={398} width={145} height={84} rx={12} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              <circle cx={1127} cy={440} r={24} fill="rgba(56,189,248,0.28)" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />

              <EnergyFlowPath d="M 1127 482 L 1030 560 L 1030 1040" frame={frame} speed={7} width={4.5} />

              {/* Rotor blades */}
              <g transform={`translate(795 440) rotate(${rotorDeg})`}>
                {[0, 120, 240].map((a) => (
                  <path
                    key={a}
                    transform={`rotate(${a})`}
                    d="M -7 0 C -11 -85 -6 -190 0 -245 C 7 -185 9 -75 5 0 Z"
                    fill="#E2E8F0"
                    stroke="#F8FAFC"
                    strokeWidth={2}
                  />
                ))}
                <circle r={13} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
              </g>

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={22} accentColor="#F8FAFC" />}
              {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={56} accentColor={PLAIN_LOGIC_THEME.colors.accentCyan} />}
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 10 (01:47 - 02:03) · Isometric (#FFFFFF) + Real Photos (`re-wind-onshore.jpg` & `re-wind-offshore.jpg`):
 * Real onshore & offshore wind farms on isometric pedestals with live wind variability meter.
 */
export const Scene10WindFarms: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sec = frame / fps;
  const speedFactor =
    sec < 8
      ? 1.0
      : sec < 11
        ? lerp(1.0, 1.8, (sec - 8) / 3)
        : sec < 13.5
          ? lerp(1.8, 0.45, (sec - 11) / 2.5)
          : lerp(0.45, 0.12, Math.min(1, (sec - 13.5) / 2.5));

  const speedLabel = sec < 8 ? 'Steady Wind' : sec < 11 ? 'Strong Gust' : sec < 13.5 ? 'Weak Breeze' : 'Near Calm';
  const offshoreReveal = easeInOutCubic(progressInRange(frame, Math.round(4.5 * fps), Math.round(1.5 * fps)));

  return (
    <ParallaxStage
      driftPx={24}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <IsoPedestal cx={530} cy={795} rx={360} ry={80} depth={26} fillTop="#ECFDF5" fillSide="#A7F3D0" />
              <IsoPedestal cx={1390} cy={795} rx={360} ry={80} depth={26} fillTop="#E0F2FE" fillSide="#BAE6FD" />
            </svg>

            {/* Real Onshore Wind Farm */}
            <MediaFrame
              src="images/renewable/re-wind-onshore.jpg"
              x={190}
              y={235}
              width={680}
              height={520}
              borderRadius={28}
              zoom={lerp(1.0, 1.1, sec / 16)}
              borderColor="#A7F3D0"
              shadow="0 22px 48px rgba(15, 23, 42, 0.14)"
            />

            {/* Real Offshore Wind Farm */}
            <MediaFrame
              src="images/renewable/re-wind-offshore.jpg"
              x={1050}
              y={235}
              width={680}
              height={520}
              borderRadius={28}
              zoom={lerp(1.08, 1.0, sec / 16)}
              opacity={0.35 + offshoreReveal * 0.65}
              borderColor="#BAE6FD"
              shadow="0 22px 48px rgba(15, 23, 42, 0.14)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              {[190, 880].map((wy) => (
                <EnergyFlowPath
                  key={wy}
                  d={`M 180 ${wy} Q 960 ${wy - 18} 1740 ${wy}`}
                  frame={frame}
                  speed={4 * speedFactor}
                  color="#4F46E5"
                  width={3.5}
                  opacity={Math.min(0.75, 0.2 + speedFactor * 0.35)}
                />
              ))}
              <OutputMeter
                x={1360}
                y={80}
                width={370}
                label={`Wind: ${speedLabel}`}
                ratio={Math.min(1, speedFactor / 1.6)}
                color={speedFactor < 0.35 ? '#EF4444' : '#4F46E5'}
              />
            </svg>

            <EmojiSprite name="wind-face" cx={960} cy={195} size={110} scale={0.9 + speedFactor * 0.1} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 11 (02:03 - 02:20) · Classic Clean (#FFFFFF) + Generated Illustration (`classic-water-cycle.jpg`):
 * Generated textbook water-cycle artwork layered with animated rain, evaporation wisps, and callouts.
 */
export const Scene11WaterCycle: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rainActive = progressInRange(frame, Math.round(6 * fps), Math.round(2 * fps));

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <MediaFrame
              src="images/generated/classic-water-cycle.jpg"
              x={80}
              y={50}
              width={1760}
              height={980}
              borderRadius={28}
              zoom={lerp(1.0, 1.05, frame / (17 * fps))}
              borderColor="rgba(148, 163, 184, 0.2)"
              shadow="none"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              {/* Animated evaporation wisps over right bay */}
              {[1360, 1440, 1520].map((ex) => (
                <EnergyFlowPath
                  key={ex}
                  d={`M ${ex} 620 Q ${ex - 25} 490 ${ex - 60} 370`}
                  frame={frame}
                  speed={3}
                  color="#F59E0B"
                  width={3.5}
                  opacity={0.75}
                />
              ))}

              {/* Animated downhill river highlight */}
              <EnergyFlowPath
                d="M 520 420 Q 640 540 760 660 Q 940 720 1180 710"
                frame={frame}
                speed={5}
                color="#2563EB"
                width={6}
                opacity={0.7}
              />

              {/* Animated rain drops */}
              {rainActive > 0.05 &&
                [0, 1, 2, 3, 4].map((idx) => {
                  const t = ((frame + idx * 10) % 40) / 40;
                  const rx = 620 + idx * 55;
                  const ry = 270 + t * 180;
                  return (
                    <line
                      key={idx}
                      x1={rx}
                      y1={ry}
                      x2={rx - 5}
                      y2={ry + 18}
                      stroke="#2563EB"
                      strokeWidth={3}
                      strokeLinecap="round"
                      opacity={rainActive * Math.sin(t * Math.PI)}
                    />
                  );
                })}

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={Math.round(9 * fps)} accentColor="#D97706" />}
              {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(5 * fps)} accentColor="#2563EB" />}
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="03" label="Hydroelectric Energy" accentColor="#2563EB" />}
    />
  );
};

/**
 * Scene 12 (02:20 - 02:44) · White on Navy + Real Photo (`re-hydro-dam.jpg`):
 * Penstock turbine cutaway transitioning cleanly to compare real Hoover Dam vs. run-of-river flow.
 */
export const Scene12HydroDam: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const riverSplit = easeInOutCubic(progressInRange(frame, Math.round(14 * fps), Math.round(2 * fps)));
  const turbineRot = frame * 6.5;

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {/* Real Hoover Dam aerial photo in crisp right/split card */}
            {riverSplit > 0.02 && (
              <MediaFrame
                src="images/renewable/re-hydro-dam.jpg"
                x={1160}
                y={190}
                width={620}
                height={380}
                borderRadius={22}
                zoom={lerp(1.02, 1.12, riverSplit)}
                opacity={riverSplit}
                borderColor="#38BDF8"
                shadow="0 20px 44px rgba(0, 0, 0, 0.55)"
              />
            )}

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <g transform={`translate(${lerp(0, -180, riverSplit)} 0)`}>
                <rect x={140} y={360} width={580} height={460} fill="#0284C7" fillOpacity={0.45} />
                <line x1={140} y1={360} x2={720} y2={360} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />
                <path d="M 700 320 L 840 320 L 1060 820 L 700 820 Z" fill="#1E293B" stroke="#E2E8F0" strokeWidth={3.5} />
                <EnergyFlowPath d="M 650 510 L 920 690 L 1220 755" frame={frame} speed={8} color="#38BDF8" width={26} />

                <g transform={`translate(930 695) rotate(${turbineRot})`}>
                  <circle r={42} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={3} />
                  {[0, 60, 120, 180, 240, 300].map((a) => (
                    <line key={a} x1={0} y1={-34} x2={0} y2={34} stroke="#E2E8F0" strokeWidth={5} transform={`rotate(${a})`} />
                  ))}
                </g>
                <rect x={885} y={470} width={90} height={88} rx={10} fill="#0F172A" stroke={PLAIN_LOGIC_THEME.colors.accentAmber} strokeWidth={3} />
                <line x1={930} y1={558} x2={930} y2={653} stroke="#CBD5E1" strokeWidth={8} />
                <EnergyFlowPath d="M 975 514 L 1240 514" frame={frame} speed={6} color={PLAIN_LOGIC_THEME.colors.accentAmber} width={4} />
                <rect x={1040} y={735} width={420} height={85} fill="#0284C7" fillOpacity={0.35} />
              </g>

              {riverSplit > 0.02 && (
                <g transform="translate(1160 605)" opacity={riverSplit}>
                  <rect x={0} y={0} width={620} height={240} rx={20} fill="rgba(15,23,42,0.9)" stroke="rgba(148,163,184,0.35)" strokeWidth={2} />
                  <text x={32} y={48} fill={PLAIN_LOGIC_THEME.colors.accentCyan} fontSize={20} fontFamily={PLAIN_LOGIC_THEME.typography.monoFont}>
                    RUN-OF-RIVER FLOW
                  </text>
                  <rect x={32} y={85} width={556} height={90} fill="#0284C7" fillOpacity={0.35} />
                  <EnergyFlowPath d="M 36 130 L 580 130" frame={frame} speed={6.5} color="#38BDF8" width={8} />
                  <g transform={`translate(310 130) rotate(${turbineRot * 0.8})`}>
                    <circle r={32} fill="#0F172A" stroke="#E2E8F0" strokeWidth={3} />
                    <line x1={-24} y1={0} x2={24} y2={0} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />
                    <line x1={0} y1={-24} x2={0} y2={24} stroke={PLAIN_LOGIC_THEME.colors.accentCyan} strokeWidth={4} />
                  </g>
                  <text x={32} y={215} fill={PLAIN_LOGIC_THEME.colors.inkMuted} fontSize={18} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                    Generates power directly from flowing river currents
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
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 13 (02:44 - 02:49) · Cut Paper Collage: Ecological & community impact of large dams.
 */
export const Scene13HydroImpact: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const rise = easeInOutCubic(progressInRange(frame, 10, 90));
  const waterY = lerp(590, 510, rise);

  return (
    <ParallaxStage
      driftPx={14}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <StyleFilterDefs />
            <PaperCard x={130} y={240} w={1660} h={640} fill="#FFFDF7" />
            <rect x={180} y={waterY} width={860} height={820 - waterY} fill="#60A5FA" fillOpacity={0.5} />
            <path d="M 180 620 L 420 550 L 540 590 L 540 820 L 180 820 Z" fill="#D9C7A3" filter="url(#paperShadow)" />
            {[290, 380].map((hx) => (
              <g key={hx} transform={`translate(${hx} 525)`} filter="url(#paperShadow)">
                <polygon points="0,35 32,8 64,35" fill="#D96B43" />
                <rect x={8} y={35} width={48} height={38} fill="#F4ECCF" stroke="#57534E" strokeWidth={2} />
              </g>
            ))}
            <rect x={1020} y={400} width={90} height={420} fill="#57534E" filter="url(#paperShadow)" />
            <rect x={1110} y={640} width={630} height={180} fill="#93C5FD" fillOpacity={0.55} />

            {[0, 1, 2].map((idx) => {
              const cycle = ((frame + idx * 18) % 90) / 90;
              const swimmingBack = cycle > 0.5;
              const fx = swimmingBack ? lerp(1165, 1480, (cycle - 0.5) * 2) : lerp(1480, 1165, cycle * 2);
              const fy = 700 + idx * 36;
              return (
                <g key={idx} transform={`translate(${fx} ${fy}) scale(${swimmingBack ? 1 : -1} 1)`}>
                  <path d="M -22 0 Q 0 -14 22 0 Q 0 14 -22 0 M -20 0 L -32 -10 L -32 10 Z" fill="#1F6E78" />
                </g>
              );
            })}
            <circle cx={1110} cy={725} r={42} fill="none" stroke="#D96B43" strokeWidth={4} strokeDasharray="8 6" />
          </svg>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 14 (02:49 - 03:08) · Cut Paper Collage + Generated Artwork (`cutpaper-biomass-ecosystem.jpg`):
 * Tactile cut-paper tree artwork + animated energy branches & Soft 3D emojis for biomass feedstocks.
 */
export const Scene14BiomassPlants: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const feedstocks = [
    { label: 'Wood', emoji: 'tree', startSec: 12.2, y: 310, color: '#D99B26' },
    { label: 'Crop leftovers', emoji: 'seedling', startSec: 13.6, y: 510, color: '#5A8F69' },
    { label: 'Food waste', emoji: 'droplet', startSec: 15.4, y: 710, color: '#1F6E78' },
  ];

  return (
    <ParallaxStage
      driftPx={20}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <MediaFrame
              src="images/generated/cutpaper-biomass-ecosystem.jpg"
              x={0}
              y={0}
              width={1920}
              height={1080}
              borderRadius={0}
              zoom={lerp(1.0, 1.05, frame / (19 * fps))}
              borderColor="transparent"
              shadow="none"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <EnergyFlowPath d="M 320 280 L 490 500" frame={frame} speed={4} color="#D99B26" width={4.5} opacity={0.65} />

              {feedstocks.map((item) => {
                const p = progressInRange(frame, Math.round(item.startSec * fps), 18);
                if (p <= 0.01) return null;
                return (
                  <g key={item.label} opacity={p}>
                    <EnergyFlowPath d={`M 680 540 Q 920 ${item.y} 1120 ${item.y}`} frame={frame} speed={4} color={item.color} width={3.5} />
                    <PaperCard x={1130} y={item.y - 52} w={430} h={104} fill="#FFFDF7" />
                    <text x={1255} y={item.y + 8} fill="#1E293B" fontSize={26} fontWeight={700} fontFamily={PLAIN_LOGIC_THEME.typography.displayFont}>
                      {item.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {feedstocks.map((item) => {
              const p = progressInRange(frame, Math.round(item.startSec * fps), 18);
              if (p <= 0.01) return null;
              return <EmojiSprite key={item.label} name={item.emoji} cx={1192} cy={item.y} size={64} scale={p} opacity={p} />;
            })}
          </AbsoluteFill>
        </CameraRig>
      }
      foreground={<ChapterBadge chapterNumber="04" label="Biomass Energy" accentColor="#5A8F69" />}
    />
  );
};

/**
 * Scene 15 (03:08 - 03:25) · Classic Clean (#FFFFFF) + Real Photo (`re-biogas-digester.jpg`):
 * Left: clean combustion boiler schematic; Right: real biogas digester photo with rising gas bubbles.
 */
export const Scene15BiomassPathways: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rightFocus = progressInRange(frame, Math.round(5 * fps), 24);

  return (
    <ParallaxStage
      driftPx={16}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            {/* Real Biogas Digester photo on right panel */}
            <MediaFrame
              src="images/renewable/re-biogas-digester.jpg"
              x={1060}
              y={290}
              width={680}
              height={480}
              borderRadius={24}
              zoom={lerp(1.0, 1.08, rightFocus)}
              opacity={0.45 + rightFocus * 0.55}
              borderColor="#10B981"
              shadow="0 18px 40px rgba(15, 23, 42, 0.14)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <line x1={960} y1={170} x2={960} y2={900} stroke="#CBD5E1" strokeWidth={2.5} strokeDasharray="8 8" />

              <g transform="translate(220 330)" filter="url(#cleanShadow)">
                <rect x={40} y={140} width={340} height={310} rx={18} fill="#FFFFFF" stroke="#1E293B" strokeWidth={3} />
                <EnergyFlowPath d="M 210 140 L 210 60 L 470 60 L 470 220" frame={frame} speed={5} color="#EA580C" width={5} />
                <circle cx={470} cy={270} r={52} fill="#EFF6FF" stroke="#1E293B" strokeWidth={3} />
                <path d="M 476 244 L 456 272 L 472 272 L 464 298 L 488 268 L 472 268 Z" fill="#2563EB" />
              </g>

              {/* Rising biogas bubble accents */}
              {[0, 1, 2, 3].map((b) => {
                const t = ((frame + b * 14) % 56) / 56;
                return <circle key={b} cx={1260 + b * 85} cy={320 - t * 90} r={10} fill="#10B981" opacity={rightFocus * Math.sin(t * Math.PI)} />;
              })}

              {scene.callouts[0] && <CalloutPin callout={scene.callouts[0]} appearAtFrame={24} accentColor="#EA580C" />}
              {scene.callouts[1] && <CalloutPin callout={scene.callouts[1]} appearAtFrame={Math.round(6 * fps)} accentColor="#10B981" />}
            </svg>

            <EmojiSprite name="fire" cx={430} cy={610} size={130} />
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};

/**
 * Scene 16 (03:25 - 03:36) · Hand-Drawn Education + Real Photo (`re-biomass-crops.jpg`):
 * Hand-sketched emissions stack paired with real fuel-crop cultivation photography.
 */
export const Scene16BiomassLimits: React.FC<SceneComponentProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cropShift = easeInOutCubic(progressInRange(frame, Math.round(4.5 * fps), Math.round(3.5 * fps)));

  return (
    <ParallaxStage
      driftPx={18}
      visualStyle={scene.visualStyle}
      midground={
        <CameraRig camera={scene.camera}>
          <AbsoluteFill>
            <MediaFrame
              src="images/renewable/re-biomass-crops.jpg"
              x={920}
              y={260}
              width={780}
              height={520}
              borderRadius={26}
              zoom={lerp(1.0, 1.09, cropShift)}
              opacity={0.3 + cropShift * 0.7}
              borderColor="#1E293B"
              shadow="0 18px 40px rgba(30, 41, 59, 0.14)"
            />

            <svg viewBox="0 0 1920 1080" width="100%" height="100%">
              <StyleFilterDefs />
              <g filter="url(#handSketch)">
                <g transform="translate(300 370)">
                  <path d="M 80 420 L 105 160 L 165 160 L 190 420 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth={4} />
                  {[0, 1, 2, 3].map((s) => {
                    const t = ((frame + s * 16) % 64) / 64;
                    return (
                      <circle
                        key={s}
                        cx={135 + t * 90}
                        cy={140 - t * 180}
                        r={22 + t * 28}
                        fill="#FCA5A5"
                        stroke="#DC2626"
                        strokeWidth={2}
                        opacity={(1 - t) * 0.65}
                      />
                    );
                  })}
                </g>
              </g>
            </svg>
          </AbsoluteFill>
        </CameraRig>
      }
    />
  );
};
