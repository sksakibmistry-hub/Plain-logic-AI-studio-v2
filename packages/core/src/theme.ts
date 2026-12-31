/**
 * Shared visual identity tokens and per-style palettes for Plain Logic documentary compositions.
 */
export type VisualStyle =
  | 'white-on-navy'
  | 'classic-clean'
  | 'isometric'
  | 'cut-paper'
  | 'soft-3d-purple'
  | 'hand-drawn';

export interface StylePalette {
  isDark: boolean;
  backgroundCss: string;
  inkPrimary: string;
  inkMuted: string;
  surfaceFill: string;
  surfaceStroke: string;
  gridStroke: string;
  vignetteCss: string;
  accentPrimary: string;
  accentSecondary: string;
  accentWarm: string;
  accentCoral: string;
  accentEmerald: string;
}

export const STYLE_PALETTES: Record<VisualStyle, StylePalette> = {
  'white-on-navy': {
    isDark: true,
    backgroundCss: 'radial-gradient(circle at 50% 42%, #1A2947 0%, #121D33 48%, #0B1220 100%)',
    inkPrimary: '#F8FAFC',
    inkMuted: '#94A3B8',
    surfaceFill: '#121D33',
    surfaceStroke: '#64748B',
    gridStroke: 'rgba(148, 163, 184, 0.24)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 58%, rgba(4, 9, 20, 0.52) 100%)',
    accentPrimary: '#38BDF8',
    accentSecondary: '#60A5FA',
    accentWarm: '#F59E0B',
    accentCoral: '#FB7185',
    accentEmerald: '#34D399',
  },
  'classic-clean': {
    isDark: false,
    backgroundCss: '#FFFFFF',
    inkPrimary: '#0F172A',
    inkMuted: '#475569',
    surfaceFill: '#F8FAFC',
    surfaceStroke: '#1E293B',
    gridStroke: 'rgba(148, 163, 184, 0.14)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 72%, rgba(15, 23, 42, 0.04) 100%)',
    accentPrimary: '#2563EB',
    accentSecondary: '#38BDF8',
    accentWarm: '#F59E0B',
    accentCoral: '#E11D48',
    accentEmerald: '#10B981',
  },
  isometric: {
    isDark: false,
    backgroundCss: '#FFFFFF',
    inkPrimary: '#0F172A',
    inkMuted: '#475569',
    surfaceFill: '#F3F1FC',
    surfaceStroke: '#C7BCEB',
    gridStroke: 'rgba(99, 102, 241, 0.09)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 70%, rgba(91, 70, 168, 0.05) 100%)',
    accentPrimary: '#4F46E5',
    accentSecondary: '#0EA5E9',
    accentWarm: '#F59E0B',
    accentCoral: '#EF4444',
    accentEmerald: '#10B981',
  },
  'cut-paper': {
    isDark: false,
    backgroundCss: 'radial-gradient(circle at 50% 45%, #FCF9F0 0%, #FAF5E8 65%, #F3EAD6 100%)',
    inkPrimary: '#1E293B',
    inkMuted: '#57534E',
    surfaceFill: '#FFFDF7',
    surfaceStroke: '#D6CEBA',
    gridStroke: 'rgba(120, 113, 108, 0.08)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 66%, rgba(120, 100, 70, 0.08) 100%)',
    accentPrimary: '#1F6E78',
    accentSecondary: '#3B82F6',
    accentWarm: '#D99B26',
    accentCoral: '#D96B43',
    accentEmerald: '#5A8F69',
  },
  'soft-3d-purple': {
    isDark: false,
    backgroundCss: 'radial-gradient(circle at 50% 40%, #F4F2FA 0%, #EAE6F5 55%, #DED8EE 100%)',
    inkPrimary: '#1E1B4B',
    inkMuted: '#5B5478',
    surfaceFill: '#FAF8FF',
    surfaceStroke: '#C4B5FD',
    gridStroke: 'rgba(124, 58, 237, 0.08)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 65%, rgba(91, 70, 168, 0.09) 100%)',
    accentPrimary: '#7C3AED',
    accentSecondary: '#0EA5E9',
    accentWarm: '#F97316',
    accentCoral: '#EC4899',
    accentEmerald: '#10B981',
  },
  'hand-drawn': {
    isDark: false,
    backgroundCss: '#FFFDF8',
    inkPrimary: '#1E293B',
    inkMuted: '#475569',
    surfaceFill: '#FFFFFF',
    surfaceStroke: '#1E293B',
    gridStroke: 'rgba(59, 130, 246, 0.07)',
    vignetteCss: 'radial-gradient(circle at 50% 50%, transparent 72%, rgba(30, 41, 59, 0.04) 100%)',
    accentPrimary: '#0284C7',
    accentSecondary: '#6366F1',
    accentWarm: '#EA580C',
    accentCoral: '#DC2626',
    accentEmerald: '#16A34A',
  },
};

export const PLAIN_LOGIC_THEME = {
  colors: {
    canvasDeep: '#0B1220',
    canvasMid: '#121D33',
    canvasElevated: '#1A2947',
    paperWarm: '#FAF5E8',
    pureWhite: '#FFFFFF',
    lavenderMist: '#EAE6F5',
    inkPrimary: '#F8FAFC',
    inkMuted: '#94A3B8',
    inkDark: '#0F172A',
    accentCyan: '#38BDF8',
    accentAmber: '#F59E0B',
    accentEmerald: '#34D399',
    accentCoral: '#FB7185',
    accentPurple: '#7C3AED',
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
