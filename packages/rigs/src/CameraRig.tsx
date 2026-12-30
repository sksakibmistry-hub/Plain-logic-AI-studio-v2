import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { easeInOutCubic, lerp, type SceneCameraSpec } from '@plain-logic/core';

export interface CameraRigProps {
  camera: SceneCameraSpec;
  children: React.ReactNode;
}

/**
 * Deterministic documentary camera rig supporting smooth pan and zoom over a scene's duration.
 */
export const CameraRig: React.FC<CameraRigProps> = ({ camera, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const rawProgress = durationInFrames > 1 ? frame / (durationInFrames - 1) : 1;
  const eased = easeInOutCubic(rawProgress);

  const zoom = lerp(camera.startZoom, camera.endZoom, eased);
  const translateX = lerp(camera.startX, camera.endX, eased);
  const translateY = lerp(camera.startY, camera.endY, eased);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${zoom})`,
          transformOrigin: '50% 50%',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
