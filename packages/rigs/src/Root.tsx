import React from 'react';
import { Composition } from 'remotion';
import { getTotalFrames, VIDEO_CONFIG } from '@plain-logic/core';
import { DEMO_EPISODE_MANIFEST, DemoEpisode } from './DemoEpisode';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoEpisode"
      component={DemoEpisode}
      durationInFrames={getTotalFrames(DEMO_EPISODE_MANIFEST)}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
