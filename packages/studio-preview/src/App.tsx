import React from 'react';
import { Player } from '@remotion/player';
import { getTotalFrames, PLAIN_LOGIC_THEME, VIDEO_CONFIG } from '@plain-logic/core';
import { DEMO_EPISODE_MANIFEST, DemoEpisode } from '@plain-logic/rigs';

export const App: React.FC = () => {
  const durationInFrames = getTotalFrames(DEMO_EPISODE_MANIFEST);
  const scene = DEMO_EPISODE_MANIFEST.scenes[0]!;

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '20px 16px 36px',
        boxSizing: 'border-box',
        maxWidth: 1040,
        margin: '0 auto',
        fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
      }}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: 8,
          marginBottom: 14,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
          Plain Logic Studio V2 · Preview
        </h1>
        <span
          style={{
            fontFamily: PLAIN_LOGIC_THEME.typography.monoFont,
            fontSize: 13,
            color: PLAIN_LOGIC_THEME.colors.accentCyan,
          }}
        >
          {VIDEO_CONFIG.width}×{VIDEO_CONFIG.height} · {VIDEO_CONFIG.fps} FPS · {durationInFrames}f
        </span>
      </header>

      <div
        style={{
          borderRadius: 12,
          overflow: 'hidden',
          border: `1px solid ${PLAIN_LOGIC_THEME.colors.strokeSubtle}`,
          boxShadow: PLAIN_LOGIC_THEME.lighting.keyShadow,
        }}
      >
        <Player
          component={DemoEpisode}
          durationInFrames={durationInFrames}
          compositionWidth={VIDEO_CONFIG.width}
          compositionHeight={VIDEO_CONFIG.height}
          fps={VIDEO_CONFIG.fps}
          controls
          loop
          style={{ width: '100%', aspectRatio: '16 / 9' }}
        />
      </div>

      <section
        style={{
          marginTop: 18,
          padding: 16,
          borderRadius: 10,
          background: PLAIN_LOGIC_THEME.colors.canvasMid,
          border: `1px solid ${PLAIN_LOGIC_THEME.colors.strokeSubtle}`,
          display: 'grid',
          gap: 8,
          fontSize: 14,
        }}
      >
        <strong style={{ color: PLAIN_LOGIC_THEME.colors.accentAmber }}>
          One Scene = One Idea · {scene.title}
        </strong>
        <div>
          <span style={{ color: PLAIN_LOGIC_THEME.colors.inkMuted }}>Focus: </span>
          {scene.focalSubject}
        </div>
        <div>
          <span style={{ color: PLAIN_LOGIC_THEME.colors.inkMuted }}>Action: </span>
          {scene.primaryAction}
        </div>
        <div>
          <span style={{ color: PLAIN_LOGIC_THEME.colors.inkMuted }}>Goal: </span>
          {scene.learningGoal}
        </div>
      </section>
    </main>
  );
};
