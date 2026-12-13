/**
 * iOS 26-27 design system tokens.
 *
 * Colours: #121212 (canvas) / #262626 (surface) / #EE1045 (accent).
 * Type: Poppins (bundled in assets/fonts, loaded in app/_layout.tsx).
 * Grid: 2pt — even spacing values only.
 * Glass: every background with opacity gets a 16px blur (GlassView).
 * Motion: spring-driven, matching native iOS sheet/tab transitions.
 */
import { Platform } from 'react-native';

export const design = {
  colors: {
    canvas: '#121212',
    surface: '#262626',
    accent: '#EE1045',
    white: '#FFFFFF',
    black: '#000000',
  },

  /**
   * PROJECT_RULES mandates a 16px blur wherever a background has opacity.
   * expo-blur's intensity scale (0-100) maps roughly to 2.5x the CSS px
   * value on iOS, so 16px CSS blur ≈ intensity 40.
   */
  glass: {
    intensityNative: 40, // ≈ backdrop-filter: blur(16px)
    intensityWeb: 16, // CSS px, applied via backdrop-filter
    tints: { dark: 'dark' as const, light: 'light' as const },
    darkFill: 'rgba(18, 18, 18, 0.8)',
    lightFill: 'rgba(255, 255, 255, 0.16)',
  },

  /**
   * iOS-style spring configurations (for Animated or reanimated).
   * `sheet` mirrors the native modal sheet presentation curve,
   * `tab` the quick snappy feel of tab switches.
   */
  motion: {
    spring: {
      sheet: { friction: 9, tension: 120, useNativeDriver: true },
      tab: { friction: 7, tension: 180, useNativeDriver: true },
      press: { friction: 6, tension: 300, useNativeDriver: true },
    },
    duration: {
      fast: 150,
      base: 220,
      slow: 320,
    },
  },

  radii: {
    card: 12,
    sheet: 32,
    capsule: 1000,
  },

  grid: 2, // 2pt grid — all spacing is a multiple of this
};

/** True where native blur/haptics APIs are unavailable (web). */
export const isNative = Platform.OS === 'ios' || Platform.OS === 'android';
