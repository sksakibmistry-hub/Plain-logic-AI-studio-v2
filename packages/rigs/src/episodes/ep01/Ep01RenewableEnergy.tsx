import React from 'react';
import { secondsToFrames, VIDEO_CONFIG, type SceneSpec } from '@plain-logic/core';
import { AbsoluteFill, Sequence } from 'remotion';
import { AudioTrackLayer } from '../../components/AudioTrackLayer';
import { SceneEnvelope } from '../../components/SceneEnvelope';
import { EP01_MANIFEST, EP01_SFX_CUES, EP01_SUBTITLES } from './ep01Data';
import {
  Scene01PhoneHook,
  Scene02PowerLine,
  Scene03FiveSources,
  Scene04SolarRoof,
  Scene05PhotovoltaicCell,
  Scene06ConcentratedSolar,
  Scene07SolarLimits,
  Scene08SolarWind,
  type SceneComponentProps,
} from './scenesPart1';
import {
  Scene09WindCutaway,
  Scene10WindFarms,
  Scene11WaterCycle,
  Scene12HydroDam,
  Scene13HydroImpact,
  Scene14BiomassPlants,
  Scene15BiomassPathways,
  Scene16BiomassLimits,
} from './scenesPart2';
import {
  Scene17GeothermalCrust,
  Scene18GeothermalPlant,
  Scene19TidalGravity,
  Scene20WaveOtec,
  Scene21HydrogenCarrier,
  Scene22GridIntegration,
  Scene23FinaleCallback,
} from './scenesPart3';

const SCENE_COMPONENTS: Record<string, React.FC<SceneComponentProps>> = {
  'ep01-s01-phone-hook': Scene01PhoneHook,
  'ep01-s02-power-line': Scene02PowerLine,
  'ep01-s03-five-sources': Scene03FiveSources,
  'ep01-s04-solar-roof': Scene04SolarRoof,
  'ep01-s05-pv-cell': Scene05PhotovoltaicCell,
  'ep01-s06-csp-mirrors': Scene06ConcentratedSolar,
  'ep01-s07-solar-limits': Scene07SolarLimits,
  'ep01-s08-solar-wind': Scene08SolarWind,
  'ep01-s09-wind-cutaway': Scene09WindCutaway,
  'ep01-s10-wind-farms': Scene10WindFarms,
  'ep01-s11-water-cycle': Scene11WaterCycle,
  'ep01-s12-hydro-dam': Scene12HydroDam,
  'ep01-s13-hydro-impact': Scene13HydroImpact,
  'ep01-s14-biomass-plants': Scene14BiomassPlants,
  'ep01-s15-biomass-pathways': Scene15BiomassPathways,
  'ep01-s16-biomass-limits': Scene16BiomassLimits,
  'ep01-s17-geothermal-crust': Scene17GeothermalCrust,
  'ep01-s18-geothermal-plant': Scene18GeothermalPlant,
  'ep01-s19-tidal-gravity': Scene19TidalGravity,
  'ep01-s20-wave-otec': Scene20WaveOtec,
  'ep01-s21-hydrogen-carrier': Scene21HydrogenCarrier,
  'ep01-s22-grid-integration': Scene22GridIntegration,
  'ep01-s23-finale-callback': Scene23FinaleCallback,
};

interface ScheduledScene {
  scene: SceneSpec;
  from: number;
  durationInFrames: number;
}

function buildSchedule(scenes: readonly SceneSpec[]): ScheduledScene[] {
  let cursor = 0;
  return scenes.map((scene) => {
    const durationInFrames = secondsToFrames(scene.durationSec, VIDEO_CONFIG.fps);
    const entry: ScheduledScene = { scene, from: cursor, durationInFrames };
    cursor += durationInFrames;
    return entry;
  });
}

const EP01_SCHEDULE = buildSchedule(EP01_MANIFEST.scenes);

/**
 * Full Plain Logic Episode 01 composition:
 * Multi-style visual storytelling (Classic Clean, Isometric, Cut Paper Collage, Soft 3D Purple,
 * Hand-Drawn Education, White on Navy) synced to narration, calm BGM, and SFX (no subtitles).
 */
export const Ep01RenewableEnergy: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF' }}>
      <AudioTrackLayer
        narrationSrc="audio/clean-energy.mp3"
        bgmSrc="audio/bgm-calm-documentary.wav"
        subtitleCues={EP01_SUBTITLES}
        sfxCues={EP01_SFX_CUES}
      />

      {EP01_SCHEDULE.map(({ scene, from, durationInFrames }, index) => {
        const Component = SCENE_COMPONENTS[scene.id];
        if (!Component) {
          throw new Error(`Missing scene component for ${scene.id}`);
        }
        return (
          <Sequence key={scene.id} from={from} durationInFrames={durationInFrames}>
            <SceneEnvelope
              transition={scene.transition}
              isFirst={index === 0}
              isLast={index === EP01_SCHEDULE.length - 1}
            >
              <Component scene={scene} />
            </SceneEnvelope>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
