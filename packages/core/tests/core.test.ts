import { describe, expect, it } from 'vitest';
import {
  VIDEO_CONFIG,
  clamp01,
  easeInOutCubic,
  easeOutQuart,
  framesToMs,
  getTotalFrames,
  lerp,
  msToFrames,
  progressInRange,
  secondsToFrames,
  EpisodeManifestSchema,
  SceneSchema,
  SubtitleCueSchema,
  getActiveSubtitle,
} from '../src/index';

describe('VIDEO_CONFIG and frame conversions', () => {
  it('locks baseline format to 1920x1080 @ 30fps', () => {
    expect(VIDEO_CONFIG).toEqual({
      width: 1920,
      height: 1080,
      fps: 30,
      aspectRatio: '16:9',
    });
  });

  it('converts between seconds, ms, and frames deterministically', () => {
    expect(secondsToFrames(1)).toBe(30);
    expect(secondsToFrames(2.5)).toBe(75);
    expect(msToFrames(500)).toBe(15);
    expect(framesToMs(45)).toBe(1500);
  });

  it('rejects invalid negative durations or non-positive fps', () => {
    expect(() => secondsToFrames(-1)).toThrow(RangeError);
    expect(() => secondsToFrames(1, 0)).toThrow(RangeError);
  });
});

describe('Deterministic easing and motion math', () => {
  it('clamps values cleanly to [0, 1]', () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(0.4)).toBe(0.4);
    expect(clamp01(2)).toBe(1);
  });

  it('evaluates boundary points identically on repeated calls', () => {
    expect(easeInOutCubic(0)).toBe(0);
    expect(easeInOutCubic(0.5)).toBe(0.5);
    expect(easeInOutCubic(1)).toBe(1);
    expect(easeOutQuart(0)).toBe(0);
    expect(easeOutQuart(1)).toBe(1);
    expect(lerp(100, 200, 0.25)).toBe(125);
    expect(progressInRange(45, 30, 30)).toBe(0.5);
    expect(progressInRange(10, 30, 30)).toBe(0);
    expect(progressInRange(90, 30, 30)).toBe(1);
  });
});

describe('One Scene = One Idea schema enforcement', () => {
  const validScene = {
    id: 'scene-01',
    title: 'How a Centrifugal Pump Builds Pressure',
    focalSubject: 'Spinning curved impeller inside a volute casing',
    primaryAction: 'Accelerates fluid radially outward into the expanding chamber',
    learningGoal: 'Show how kinetic energy converts into static pressure',
    rigType: 'mechanism-demo' as const,
    durationSec: 6,
    callouts: [
      { id: 'c1', label: 'Impeller vanes', anchorX: 0.48, anchorY: 0.52, direction: 'left' as const },
      { id: 'c2', label: 'Volute outlet', anchorX: 0.72, anchorY: 0.28, direction: 'right' as const },
    ],
  };

  it('accepts a focused single-idea scene and computes total frames', () => {
    const parsedScene = SceneSchema.parse(validScene);
    expect(parsedScene.callouts).toHaveLength(2);

    const manifest = EpisodeManifestSchema.parse({
      id: 'ep-001',
      title: 'How Pumps Work',
      fps: 30,
      width: 1920,
      height: 1080,
      scenes: [validScene, { ...validScene, id: 'scene-02', durationSec: 4 }],
    });

    expect(getTotalFrames(manifest)).toBe(300);
  });

  it('rejects cluttered scenes with more than 3 callout pins', () => {
    const cluttered = {
      ...validScene,
      callouts: [
        { id: '1', label: 'One', anchorX: 0.2, anchorY: 0.2 },
        { id: '2', label: 'Two', anchorX: 0.3, anchorY: 0.3 },
        { id: '3', label: 'Three', anchorX: 0.4, anchorY: 0.4 },
        { id: '4', label: 'Four', anchorX: 0.5, anchorY: 0.5 },
      ],
    };

    expect(() => SceneSchema.parse(cluttered)).toThrow();
  });
});

describe('Subtitle cue lookup and validation', () => {
  const cues = [
    SubtitleCueSchema.parse({ id: 's1', startSec: 0, endSec: 3.5, text: 'First line.' }),
    SubtitleCueSchema.parse({ id: 's2', startSec: 4.0, endSec: 7.5, text: 'Second line.' }),
  ];

  it('finds active subtitle via binary search and returns undefined in gaps', () => {
    expect(getActiveSubtitle(cues, 1.2)?.id).toBe('s1');
    expect(getActiveSubtitle(cues, 3.7)).toBeUndefined();
    expect(getActiveSubtitle(cues, 5.0)?.id).toBe('s2');
    expect(getActiveSubtitle(cues, 8.0)).toBeUndefined();
  });
});
