export const palette = {
  mutedTeal: {
    primary: '#5F7F7C',
    accent: '#A3B18A',
    background: '#F4F5F3',
    surface: '#E7EBE8',
    text: '#2E3532',
    textSecondary: '#4A5565',
    textTertiary: '#6A7282',
    textMuted: '#9CA3AF',
    success: '#6C8E72',
    warning: '#B08968',
    danger: '#A26769',
    border: '#CCD3CF',
    white: '#FFFFFF',
    headerOverlayText: 'rgba(255,255,255,0.8)',
    headerSubText: 'rgba(255,255,255,0.9)',
  },
} as const;

export const colors = {
  light: {
    bg: palette.mutedTeal.background,
    card: palette.mutedTeal.surface,
    text: palette.mutedTeal.text,
    textSecondary: palette.mutedTeal.textSecondary,
    textTertiary: palette.mutedTeal.textTertiary,
    textMuted: palette.mutedTeal.textMuted,
    primary: palette.mutedTeal.primary,
    accent: palette.mutedTeal.accent,
    success: palette.mutedTeal.success,
    warning: palette.mutedTeal.warning,
    danger: palette.mutedTeal.danger,
    border: palette.mutedTeal.border,
    white: palette.mutedTeal.white,
    headerOverlay: palette.mutedTeal.headerOverlayText,
    headerSub: palette.mutedTeal.headerSubText,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
} as const;

export const radius = {
  sm: 8,
  md: 14,
  full: 9999,
} as const;

export const shadow = {
  card: {
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  },
  elevated: {
    boxShadow: '0px 4px 6px rgba(0,0,0,0.1)',
  },
} as const;

export const fontFamily = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  semibold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
} as const;

export const typography = {
  h1: { fontFamily: fontFamily.bold, fontSize: 24, lineHeight: 32 },
  h2: { fontFamily: fontFamily.bold, fontSize: 20, lineHeight: 28 },
  h3: { fontFamily: fontFamily.semibold, fontSize: 18, lineHeight: 27 },
  subtitle: { fontFamily: fontFamily.bold, fontSize: 16, lineHeight: 24 },
  body: { fontFamily: fontFamily.medium, fontSize: 16, lineHeight: 24 },
  bodySmall: { fontFamily: fontFamily.regular, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: fontFamily.semibold, fontSize: 14, lineHeight: 20 },
} as const;
