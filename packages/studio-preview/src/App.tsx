import React, { useState } from 'react';
import { Player } from '@remotion/player';
import { getTotalFrames, PLAIN_LOGIC_THEME, VIDEO_CONFIG } from '@plain-logic/core';
import {
  DEMO_EPISODE_MANIFEST,
  DemoEpisode,
  EP01_MANIFEST,
  Ep01RenewableEnergy,
} from '@plain-logic/rigs';

const EPISODES = {
  Ep01RenewableEnergy: {
    manifest: EP01_MANIFEST,
    component: Ep01RenewableEnergy,
  },
  DemoEpisode: {
    manifest: DEMO_EPISODE_MANIFEST,
    component: DemoEpisode,
  },
} as const;

type EpisodeKey = keyof typeof EPISODES;

export const App: React.FC = () => {
  const [selected, setSelected] = useState<EpisodeKey>('Ep01RenewableEnergy');
  const active = EPISODES[selected];
  const durationInFrames = getTotalFrames(active.manifest);

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '20px 16px 36px',
        boxSizing: 'border-box',
        maxWidth: 1080,
        margin: '0 auto',
        fontFamily: PLAIN_LOGIC_THEME.typography.displayFont,
      }}
    >
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>
            Plain Logic Studio V2 · Preview
          </h1>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value as EpisodeKey)}
            style={{
              background: PLAIN_LOGIC_THEME.colors.canvasMid,
              color: PLAIN_LOGIC_THEME.colors.inkPrimary,
              border: `1px solid ${PLAIN_LOGIC_THEME.colors.strokeSubtle}`,
              borderRadius: 8,
              padding: '6px 10px',
              fontSize: 13,
            }}
          >
            <option value="Ep01RenewableEnergy">Ep 01 · Where Does Clean Energy Come From?</option>
            <option value="DemoEpisode">Demo · Centrifugal Pump Cutaway</option>
          </select>
        </div>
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
          key={selected}
          component={active.component}
          durationInFrames={durationInFrames}
          compositionWidth={VIDEO_CONFIG.width}
          compositionHeight={VIDEO_CONFIG.height}
          fps={VIDEO_CONFIG.fps}
          controls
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
          One Scene = One Idea · {active.manifest.title} ({active.manifest.scenes.length} scenes)
        </strong>
        {active.manifest.scenes.slice(0, 6).map((scene, idx) => (
          <div key={scene.id} style={{ color: PLAIN_LOGIC_THEME.colors.inkMuted }}>
            <span style={{ color: PLAIN_LOGIC_THEME.colors.inkPrimary, fontWeight: 600 }}>
              {String(idx + 1).padStart(2, '0')}. {scene.title} ({scene.durationSec.toFixed(1)}s)
            </span>{' '}
            — {scene.learningGoal}
          </div>
        ))}
        {active.manifest.scenes.length > 6 && (
          <div style={{ color: PLAIN_LOGIC_THEME.colors.accentCyan, fontSize: 13 }}>
            + {active.manifest.scenes.length - 6} more storyboarded scenes in full composition
          </div>
        )}
      </section>
    </main>
  );
};
