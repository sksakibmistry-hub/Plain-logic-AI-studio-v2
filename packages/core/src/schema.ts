import { z } from 'zod';
import { secondsToFrames, VIDEO_CONFIG } from './config';

export const VisualStyleSchema = z.enum([
  'white-on-navy',
  'classic-clean',
  'isometric',
  'cut-paper',
  'soft-3d-purple',
  'hand-drawn',
]);

export const TransitionTypeSchema = z.enum([
  'crossfade',
  'slide-left',
  'slide-up',
  'zoom-through',
  'wipe-right',
]);

export const RigTypeSchema = z.enum([
  'parallax-stage',
  'engineering-cutaway',
  'animated-map',
  'mechanism-demo',
]);

export const CalloutPinSchema = z.object({
  id: z.string().min(1),
  /** Short, scannable label — avoids paragraph text inside scenes. */
  label: z.string().min(1).max(40),
  /** Normalized stage coordinates [0..1] on the 1920x1080 canvas. */
  anchorX: z.number().min(0).max(1),
  anchorY: z.number().min(0).max(1),
  direction: z.enum(['left', 'right', 'up', 'down']).default('right'),
});

export const SceneCameraSchema = z.object({
  startZoom: z.number().min(0.5).max(3).default(1),
  endZoom: z.number().min(0.5).max(3).default(1.08),
  startX: z.number().min(-400).max(400).default(0),
  startY: z.number().min(-250).max(250).default(0),
  endX: z.number().min(-400).max(400).default(0),
  endY: z.number().min(-250).max(250).default(0),
});

/**
 * Enforces the core creative principle: ONE SCENE = ONE IDEA.
 */
export const SceneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(80),
  /** Single primary visual focus of the scene. */
  focalSubject: z.string().min(1).max(120),
  /** Single meaningful visual action taking place. */
  primaryAction: z.string().min(1).max(160),
  /** Clear explanatory purpose for the viewer. */
  learningGoal: z.string().min(1).max(200),
  rigType: RigTypeSchema,
  visualStyle: VisualStyleSchema.default('white-on-navy'),
  transition: TransitionTypeSchema.default('crossfade'),
  durationSec: z.number().positive().max(180),
  camera: SceneCameraSchema.default({
    startZoom: 1,
    endZoom: 1.08,
    startX: 0,
    startY: 0,
    endX: 0,
    endY: 0,
  }),
  /** Hard cap of 3 callouts per scene to prevent slide-like clutter. */
  callouts: z.array(CalloutPinSchema).max(3).default([]),
});

export const EpisodeManifestSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(120),
  fps: z.literal(VIDEO_CONFIG.fps),
  width: z.literal(VIDEO_CONFIG.width),
  height: z.literal(VIDEO_CONFIG.height),
  scenes: z.array(SceneSchema).min(1),
});

export type VisualStyle = z.infer<typeof VisualStyleSchema>;
export type TransitionType = z.infer<typeof TransitionTypeSchema>;
export type RigType = z.infer<typeof RigTypeSchema>;
export type CalloutPinSpec = z.infer<typeof CalloutPinSchema>;
export type SceneCameraSpec = z.infer<typeof SceneCameraSchema>;
export type SceneSpec = z.infer<typeof SceneSchema>;
export type EpisodeManifest = z.infer<typeof EpisodeManifestSchema>;

/**
 * Compute total frame count across all scenes in a validated episode manifest.
 */
export function getTotalFrames(manifest: EpisodeManifest): number {
  return manifest.scenes.reduce(
    (sum, scene) => sum + secondsToFrames(scene.durationSec, manifest.fps),
    0,
  );
}
