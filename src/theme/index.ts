/**
 * Peninsula Sotheby's Design System
 *
 * Design Philosophy: Calm, Confident, Premium
 * Reference: Airbnb + Things + Calm app + Reel app
 */

export const colors = {
  // Primary
  primary: {
    navy: '#1C2A3D',
    warmWhite: '#FDFCFA',
  },

  // Accent
  accent: {
    sand: '#E8DCC8',
    green: '#5C6B58',
    gold: '#C9A96E',
  },

  // Semantic
  semantic: {
    success: '#4A7C59',
    warning: '#D97E3C',
    error: '#C85C48',
  },

  // Grays
  gray: {
    900: '#1A1A1A',
    700: '#4A4A4A',
    400: '#9E9E9E',
    200: '#E5E5E5',
    100: '#F0F0F0',
    50: '#F8F8F8',
  },

  // Utility
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const typography = {
  // Font families
  fontFamily: {
    serif: 'Georgia', // Fallback - use expo-font for custom
    sansSerif: 'System',
    mono: 'Courier',
  },

  // Font sizes (in pt, converted to pixels for RN)
  fontSize: {
    display: 32,
    h1: 28,
    h2: 22,
    h3: 18,
    bodyLarge: 17,
    body: 15,
    caption: 13,
    small: 11,
  },

  // Font weights
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  // Line heights (multipliers)
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },
};

export const spacing = {
  micro: 4,
  tight: 8,
  default: 16,
  comfortable: 24,
  generous: 32,
  luxurious: 48,
  xl: 64,
  xxl: 80,
};

export const borderRadius = {
  none: 0,
  small: 4,
  medium: 8,
  card: 12,
  large: 16,
  xl: 24,
  full: 9999,
};

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  subtle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
};

export const animation = {
  // Durations (ms)
  duration: {
    instant: 100,
    fast: 200,
    normal: 300,
    slow: 400,
    verySlow: 500,
  },

  // Easing functions (for react-native-reanimated)
  easing: {
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    spring: { damping: 0.85 },
  },
};

export const layout = {
  // Screen padding
  screenPadding: spacing.default,

  // Tab bar
  tabBarHeight: 84,

  // Header
  headerHeight: 56,

  // Property card
  propertyCardAspectRatio: 16 / 9,

  // Touch targets
  minTouchTarget: 44,

  // Max content width (for tablets)
  maxContentWidth: 600,
};

// Status badge colors
export const statusColors = {
  live: colors.semantic.success,
  quietly_available: colors.accent.gold,
  coming_soon: colors.accent.sand,
  sold: colors.gray[400],
  off_market: colors.primary.navy,
};

// Status badge labels
export const statusLabels = {
  live: 'For Sale',
  quietly_available: 'Quietly Available',
  coming_soon: 'Coming Soon',
  sold: 'Sold',
  off_market: 'Off Market',
};

// Theme object for easy imports
const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animation,
  layout,
  statusColors,
  statusLabels,
};

export default theme;
