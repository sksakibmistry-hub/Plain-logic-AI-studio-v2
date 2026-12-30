import { describe, expect, it } from 'vitest';
import { EpisodeManifestSchema, getTotalFrames } from '@plain-logic/core';
import { DEMO_EPISODE_MANIFEST } from '../src/DemoEpisode';

describe('DEMO_EPISODE_MANIFEST', () => {
  it('validates against EpisodeManifestSchema and yields 180 frames at 30fps', () => {
    const parsed = EpisodeManifestSchema.parse(DEMO_EPISODE_MANIFEST);
    expect(parsed.scenes).toHaveLength(1);
    expect(parsed.scenes[0]?.callouts.length).toBeLessThanOrEqual(3);
    expect(getTotalFrames(parsed)).toBe(180);
  });
});
