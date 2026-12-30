# Plain Logic Studio V2

An AI-assisted, frame-deterministic 2D documentary animation studio powered by **Remotion** (`1920×1080 @ 30 FPS`), built for **One Scene = One Idea** educational YouTube storytelling.

## Architecture

- `packages/core` (`@plain-logic/core`): Video format constants (`1920×1080 @ 30 FPS`), deterministic easing/spring math, visual identity tokens, and Zod storyboard schemas enforcing *One Scene = One Idea*.
- `packages/rigs` (`@plain-logic/rigs`): Reusable Remotion documentary primitives (`CameraRig`, `ParallaxStage`, `CalloutPin`) and registered compositions (`Root.tsx`, `entry.ts`).
- `packages/studio-preview` (`@plain-logic/studio-preview`): Lightweight Vite + `@remotion/player` preview app for scrubbing and inspecting episodes in a mobile or desktop browser.
- `cloud-render/`: Isolated Linux CI rendering package (`@remotion/bundler` + `@remotion/renderer`) kept outside `pnpm-workspace.yaml` so Android/Termux development stays pure JS/TS with zero native compositor incompatibilities.
- `docs/adr/001-architecture.md`: Architectural decisions and trade-offs.

## Local Workflow (Phone / Termux / Desktop)

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm dev
```

## Cloud Rendering (GitHub Actions)

Final MP4 exports run on `ubuntu-latest` inside `cloud-render/` so Chromium and FFmpeg execute reliably off-device against the exact same Remotion compositions.
