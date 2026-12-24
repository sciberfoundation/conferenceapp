/**
 * Design tokens matching the Participant Web App (/app) color scheme:
 * Indigo primary (#4f46e5), Cyan accent (#06b6d4), Slate 50 canvas (#f8fafc),
 * crisp white surfaces, and Slate 900 typography (#0f172a).
 */
export const colors = {
  // Brand Indigo Ramp
  brand950: '#0f172a',
  brand900: '#4f46e5',
  brand800: '#4338ca',
  brand700: '#4f46e5',
  brand100: '#eef2ff',

  // Primary & Accent
  primary: '#4f46e5', // Indigo 600
  primaryDark: '#4338ca', // Indigo 700
  primaryLight: '#eef2ff', // Indigo 50
  primaryText: '#4f46e5', // Indigo 600 text/icons on light surfaces
  accent: '#06b6d4', // Cyan 500
  accentSoft: '#a5b4fc', // Indigo 300
  accentLight: '#eef2ff',

  // Canvas & Surfaces
  background: '#f8fafc', // Slate 50
  surface: '#ffffff', // White
  surfaceSubtle: '#f1f5f9', // Slate 100
  surfaceMuted: '#f1f5f9',

  // Typography Ink
  textPrimary: '#0f172a', // Slate 900
  textSecondary: '#475569', // Slate 600
  textMuted: '#94a3b8', // Slate 400
  textInverse: '#ffffff',

  // Borders & Focus
  border: '#e2e8f0', // Slate 200
  borderInput: '#e2e8f0',
  borderFocus: '#6366f1', // Indigo 500

  // Semantic Status
  success: '#10b981', // Emerald 500
  successLight: '#ecfdf5', // Emerald 50
  successText: '#047857', // Emerald 700
  successBorder: '#a7f3d0',

  warning: '#f59e0b', // Amber 500
  warningLight: '#fffbeb', // Amber 50
  warningText: '#b45309', // Amber 700
  warningBorder: '#fde68a',

  error: '#ef4444', // Red 500
  errorLight: '#fef2f2', // Red 50
  errorText: '#b91c1c', // Red 700
  errorBorder: '#fca5a5',

  // Hero / Contrast Navy-Indigo Panel
  heroBg: '#1e1b4b',
  heroBgEnd: '#312e81',
  heroBorder: 'rgba(255, 255, 255, 0.2)',
  heroText: '#ffffff',
  heroMuted: 'rgba(255, 255, 255, 0.8)',
  heroEyebrow: '#a5b4fc',
};

export type ThemeColors = typeof colors;

export const darkColors: ThemeColors = {
  brand950: '#f8fafc',
  brand900: '#6366f1',
  brand800: '#4f46e5',
  brand700: '#818cf8',
  brand100: '#312e81',

  primary: '#6366f1',
  primaryDark: '#4f46e5',
  primaryLight: '#312e81',
  primaryText: '#818cf8',
  accent: '#22d3ee',
  accentSoft: '#a5b4fc',
  accentLight: '#1e1b4b',

  background: '#0b1220',
  surface: '#111827',
  surfaceSubtle: '#1e293b',
  surfaceMuted: '#1e293b',

  textPrimary: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  textInverse: '#ffffff',

  border: '#334155',
  borderInput: '#334155',
  borderFocus: '#818cf8',

  success: '#34d399',
  successLight: '#064e3b',
  successText: '#6ee7b7',
  successBorder: '#047857',

  warning: '#fbbf24',
  warningLight: '#78350f',
  warningText: '#fcd34d',
  warningBorder: '#b45309',

  error: '#f87171',
  errorLight: '#7f1d1d',
  errorText: '#fca5a5',
  errorBorder: '#b91c1c',

  heroBg: '#1e1b4b',
  heroBgEnd: '#312e81',
  heroBorder: 'rgba(165, 180, 252, 0.25)',
  heroText: '#f8fafc',
  heroMuted: '#cbd5e1',
  heroEyebrow: '#a5b4fc',
};
