export const fonts = {
  regular: 'Poppins',
  italic: 'Poppins-Italic',
  medium: 'Poppins-Medium',
  mediumItalic: 'Poppins-MediumItalic',
  semiBold: 'Poppins-SemiBold',
  semiBoldItalic: 'Poppins-SemiBoldItalic',
  bold: 'Poppins-Bold',
};

export const fontSizes = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 22,
  xxxl: 24,
};

/**
 * 2pt grid system — every spacing value is an even number.
 * Standard gaps: 2, 4, 6, 8, 12, 16, 24, 32.
 * Page margins: 12px horizontal (SCREEN_HORIZONTAL_PADDING).
 */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12, // STANDARD HORIZONTAL PADDING
  xl: 16,
  xxl: 24,
  xxxl: 32,
} as const;

/**
 * Border radius system.
 * Cards, inputs and surfaces: 12px max.
 * Buttons, search bars, toggles and pills: fully rounded (1000).
 * Sheets (iOS 26-27): 32px top corners.
 */
export const borderRadius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  input: 12, // Standard input border radius
  button: 1000, // Fully rounded buttons
  capsule: 1000, // Fully rounded toggles / pills / search bars
  card: 12,
  sheet: 32, // iOS 26-27 bottom sheet top corners
};
