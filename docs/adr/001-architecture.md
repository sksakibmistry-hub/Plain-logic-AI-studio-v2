# ADR-001: Core Architecture for Plain Logic Studio V2

- **Status:** Accepted
- **Date:** 2026-12-30

## Context

Plain Logic Studio V2 produces long-form (10–20+ minute) educational 2D documentary animations in **1920×1080 (16:9)** for YouTube. Development happens primarily from an Android/Termux ARM64 environment, while final video rendering must run deterministically in GitHub Actions (`ubuntu-latest`).

## Decisions

### 1. Remotion as the Frame-Deterministic Composition Runtime
All visual scenes are authored as pure React/SVG/Canvas compositions driven strictly by `useCurrentFrame()` and `fps` (`useVideoConfig()`). Wall-clock timers (`Date.now()`, `setTimeout`, CSS transitions, `requestAnimationFrame`) are forbidden inside compositions so local preview and cloud rendering produce identical frames.

### 2. Baseline Output: 1920×1080 @ 30 FPS
- **30 FPS** halves frame counts compared to 60 FPS (27,000 frames vs. 54,000 frames for a 15-minute video), cutting GitHub Actions render time and memory pressure in half while delivering smooth motion on 60Hz displays without 24-to-60Hz judder.
- Compositions use viewBox-relative SVG layouts and `fps`-normalized springs so scaling to 4K (`3840×2160`) at render time requires no scene rewrites.

### 3. Phone Preview vs. Linux Cloud Render Split
Because `@remotion/renderer` and `@remotion/cli` depend on native Linux/macOS/Windows compositor binaries (`@remotion/compositor-*`) that do not target `android arm64`:
- `packages/*` (`core`, `rigs`, `studio-preview`) depend **only on pure JS/TS packages** (`remotion`, `@remotion/player`, `@remotion/paths`, `@remotion/shapes`, `vite`, `zod`, `vitest`) so local editing, testing, and mobile browser previewing work natively on Termux.
- `cloud-render/` is kept **outside `pnpm-workspace.yaml`** and houses `@remotion/bundler` + `@remotion/renderer`, installed and executed exclusively in Linux CI (`ubuntu-latest`).

### 4. Creative Constraint: One Scene = One Idea
Every scene manifest validated by `@plain-logic/core` enforces:
1. One primary visual focus (`focalSubject`)
2. One meaningful visual action (`primaryAction`)
3. One clear explanatory goal (`learningGoal`)
4. Hard limits on simultaneous callout pins (max 3) to prevent cluttered presentation-slide layouts.

## Consequences
- Phone development stays fast and dependency-safe with zero native build failures.
- Cloud rendering uses the exact same `Root` compositions previewed in `studio-preview`.
- Chunked parallel rendering (`--frame-range`) can be layered cleanly into `cloud-render/` in Phase 4 without touching scene code.
