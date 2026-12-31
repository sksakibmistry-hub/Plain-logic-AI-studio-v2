import React from 'react';
import { Composition } from 'remotion';
import { getTotalFrames, VIDEO_CONFIG } from '@plain-logic/core';
import { DEMO_EPISODE_MANIFEST, DemoEpisode } from './DemoEpisode';
import { EP01_MANIFEST } from './episodes/ep01/ep01Data';
import { Ep01RenewableEnergy } from './episodes/ep01/Ep01RenewableEnergy';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ep01RenewableEnergy"
        component={Ep01RenewableEnergy}
        durationInFrames={getTotalFrames(EP01_MANIFEST)}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="DemoEpisode"
        component={DemoEpisode}
        durationInFrames={getTotalFrames(DEMO_EPISODE_MANIFEST)}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
