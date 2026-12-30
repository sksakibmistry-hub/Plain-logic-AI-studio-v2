/**
 * Shared visual identity tokens for Plain Logic documentary compositions.
 * Keeps lighting, palette, stroke weights, and typography consistent across all rigs.
 */
export const PLAIN_LOGIC_THEME = {
  colors: {
    canvasDeep: '#0B1220',
    canvasMid: '#121D33',
    canvasElevated: '#1A2947',
    paperWarm: '#F5F0E6',
    inkPrimary: '#F8FAFC',
    inkMuted: '#94A3B8',
    inkDark: '#0F172A',
    accentCyan: '#38BDF8',
    accentAmber: '#F59E0B',
    accentEmerald: '#34D399',
    accentCoral: '#FB7185',
    strokeSubtle: 'rgba(148, 163, 184, 0.24)',
    strokeStrong: 'rgba(248, 250, 252, 0.72)',
  },
  typography: {
    displayFont: '"Inter", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoFont: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    titleSize: 56,
    labelSize: 24,
    captionSize: 18,
  },
  strokes: {
    hairline: 1.5,
    primary: 3,
    emphasis: 5,
  },
  lighting: {
    keyShadow: '0 22px 48px rgba(4, 9, 20, 0.55)',
    softGlowCyan: '0 0 28px rgba(56, 189, 248, 0.28)',
    softGlowAmber: '0 0 28px rgba(245, 158, 11, 0.28)',
  },
} as const;

export type PlainLogicTheme = typeof PLAIN_LOGIC_THEME;
