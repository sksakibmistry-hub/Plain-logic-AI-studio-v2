import { describe, expect, it } from 'vitest';
import {
  EpisodeManifestSchema,
  SfxCueSchema,
  SubtitleCueSchema,
  getTotalFrames,
} from '@plain-logic/core';
import { DEMO_EPISODE_MANIFEST } from '../src/DemoEpisode';
import { EP01_MANIFEST, EP01_SFX_CUES, EP01_SUBTITLES } from '../src/episodes/ep01/ep01Data';

describe('DEMO_EPISODE_MANIFEST', () => {
  it('validates against EpisodeManifestSchema and yields 180 frames at 30fps', () => {
    const parsed = EpisodeManifestSchema.parse(DEMO_EPISODE_MANIFEST);
    expect(parsed.scenes).toHaveLength(1);
    expect(parsed.scenes[0]?.callouts.length).toBeLessThanOrEqual(3);
    expect(getTotalFrames(parsed)).toBe(180);
  });
});

describe('EP01_MANIFEST and audio/subtitle sync', () => {
  it('validates all 23 scenes and matches exact 6m48.14s voiceover duration (12,244 frames)', () => {
    const parsed = EpisodeManifestSchema.parse(EP01_MANIFEST);
    expect(parsed.scenes).toHaveLength(23);
    for (const scene of parsed.scenes) {
      expect(scene.callouts.length).toBeLessThanOrEqual(3);
    }
    expect(getTotalFrames(parsed)).toBe(12244);
  });

  it('validates strictly ordered subtitles and timed SFX cues', () => {
    let prevEnd = 0;
    for (const cue of EP01_SUBTITLES) {
      const parsed = SubtitleCueSchema.parse(cue);
      expect(parsed.startSec).toBeGreaterThanOrEqual(prevEnd);
      prevEnd = parsed.endSec;
    }
    expect(prevEnd).toBeLessThanOrEqual(408.2);

    for (const sfx of EP01_SFX_CUES) {
      const parsed = SfxCueSchema.parse(sfx);
      expect(parsed.startSec).toBeLessThan(408.137);
    }
  });
});
