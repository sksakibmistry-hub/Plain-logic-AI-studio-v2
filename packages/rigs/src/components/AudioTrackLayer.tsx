import React from 'react';
import {
  clamp01,
  getActiveSubtitle,
  progressInRange,
  type SfxCue,
  type SubtitleCue,
} from '@plain-logic/core';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';

export interface AudioTrackLayerProps {
  narrationSrc: string;
  bgmSrc: string;
  subtitleCues: readonly SubtitleCue[];
  sfxCues: readonly SfxCue[];
}

/**
 * Deterministic documentary audio mix:
 * - Voiceover always sits at full priority (1.0)
 * - Calm BGM loops seamlessly and ducks smoothly under active speech
 * - Timed SFX trigger on meaningful visual actions without overpowering narration
 */
export const AudioTrackLayer: React.FC<AudioTrackLayerProps> = ({
  narrationSrc,
  bgmSrc,
  subtitleCues,
  sfxCues,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <>
      <Audio src={staticFile(narrationSrc)} volume={1} />
      <Audio
        src={staticFile(bgmSrc)}
        loop
        volume={(f) => {
          const sec = f / fps;
          const fadeIn = progressInRange(f, 0, Math.round(1.8 * fps));
          const fadeOut = 1 - progressInRange(f, Math.max(0, durationInFrames - Math.round(3.0 * fps)), Math.round(3.0 * fps));
          const isSpeaking = Boolean(getActiveSubtitle(subtitleCues, sec));
          const isPreSpeech = Boolean(getActiveSubtitle(subtitleCues, sec + 0.25));
          const targetDuck = isSpeaking || isPreSpeech ? 0.28 : 0.48;
          return clamp01(targetDuck * fadeIn * fadeOut);
        }}
      />
      {sfxCues.map((sfx) => {
        const from = Math.max(0, Math.round(sfx.startSec * fps));
        if (from >= durationInFrames) {
          return null;
        }
        return (
          <Sequence key={sfx.id} from={from}>
            <Audio src={staticFile(sfx.src)} volume={sfx.volume} />
          </Sequence>
        );
      })}
    </>
  );
};
