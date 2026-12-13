# Project Rules & Guidelines

This document contains strict rules and best practices for this React Native Expo project.

## 🍎 iOS 26-27 Design System (2026-12)

The app follows an iOS 26-27 native look:

### Core Tokens (`constants/design.ts`, `constants/colors.ts`)
- **Canvas**: `#121212` (dark background) · **Surface**: `#262626` · **Accent**: `#EE1045`
- **Font**: Poppins family, bundled in `assets/fonts/` and loaded in `app/_layout.tsx`.
  Always use `fonts.regular / medium / semiBold / bold / italic` from `constants/fonts.ts`.
- **Grid**: 2pt — every spacing value is even (2, 4, 6, 8, 12, 16, 24, 32).
- **Buttons**: fully rounded (1000px). **Toggle tabs**: fully rounded capsules — use `components/CapsuleTabs.tsx`.
- **Sheets**: 32px top corners, grabber handle, spring presentation — use `components/Sheet.tsx`.

### Reusable iOS-native Components
- `components/GlassView.tsx` — glass (liquid) surface: expo-blur on native, CSS `backdrop-filter: blur(16px)` on web. Use for any background with opacity (the blur rule below).
- `components/GlassHeader.tsx` — scroll-edge glass screen header with 48px fully rounded back button.
- `components/Sheet.tsx` — iOS 26-27 bottom sheet with blurred backdrop, spring animation, haptics.
- `components/CapsuleTabs.tsx` — fully rounded segmented toggle with springing pill indicator.
- `components/Button.tsx` — fully rounded, spring press scale, haptic on tap.

### Haptics (`utils/haptics.ts`)
- Always trigger `haptics.light()` on tab/nav presses and sheet open/close, `haptics.medium()` on standard buttons and toggle changes, `haptics.heavy()` on destructive actions, `haptics.success/warning/error()` for outcomes.
- No-ops automatically on web.

### Post Cards
- Inside padding **12px on all sides** (left/right and top/bottom) via `spacing.lg`.

## 🎨 Color System

### Theme Colors
- **Light Theme**: White background (#FFFFFF), dark text (#121212)
- **Dark Theme**: Dark background (#121212), white text (#FFFFFF)
- **Surface Colors**: 4% opacity overlays for subtle backgrounds
- **Text Secondary**: 64% opacity for secondary text
- **Success**: #37B874 (green)
- **Error**: #EE1045 (light) / #EE1045 (dark)
- **When a button has no background, when hovered, apply a background 4% white or black, depending on the theme color, and 8% opacity when clicked**

### 🚨 CRITICAL: Background Blur Rule
**ALWAYS apply a blur effect when using opacity on backgrounds:**
- **Blur Intensity**: 16px (use `blurRadius` on iOS/Android, `backdrop-filter: blur(16px)` on web)
- **When to Apply**: Any background with opacity (rgba colors, transparent overlays, glass morphism effects)
- **Examples**:
  - Action buttons over images: `backgroundColor: 'rgba(255, 255, 255, 0.2)'` + blur effect
  - Headers over content: `backgroundColor: 'rgba(18, 18, 18, 0.8)'` + blur effect
  - Modal overlays: `backgroundColor: 'rgba(0, 0, 0, 0.5)'` + blur effect
  - Icon buttons on images: `backgroundColor: 'rgba(255, 255, 255, 0.16)'` + blur effect

**Implementation**:
- Use `BlurView` from `expo-blur` for iOS/Android
- Use CSS `backdrop-filter: blur(16px)` for web with Platform.select
- Never use opacity backgrounds without blur - it looks unpolished

### Color Usage Rules
- Always use theme colors from `useTheme()` hook
- Never hardcode colors except for pure white/black when necessary
- Available theme colors:
  - `colors.background`
  - `colors.surface`
  - `colors.text`
  - `colors.textSecondary`
  - `colors.border`
  - `colors.inputBackground`
  - `primary`
  - `error`

## 📝 Typography

### Font System
- **Default Font**: Poppins
- **Font Sizes**: 8px to 24px (max)
- **Font Weights**: 400 (regular) to max 600 (SB)

### Display Typography Rule
For text 24px and above:
- Font weight: 600 (SB)
- Text transform: Capital 1st letter of each word
- Letter spacing: -0.5px
- Font family: Poppins

### Heading Styles
- **HS1**: 24px, 600 weight, regular case
- **HS2**: 18px, 600 weight, regular case

### Font Sizes
```typescript
export const fontSizes = {
  xs: 8,
  sm: 10,
  base: 12,
  md: 14,
  lg: 16,  // Standard for inputs
  xl: 18,
  xxl: 20,
  xxxl: 22,
  display: 24, // Maximum size
};
```

## 📏 Spacing & Layout

### Grid System
- **2pt Grid**: All spacing values are even numbers
- **Standard Gaps**: 2, 4, 6, 8, 12, 16, 24, 32px
- **Page Margins**: 12px horizontal
- **Critical Rule**: Never use margins - always use gaps for spacing

### Spacing Constants
```typescript
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,  // STANDARD HORIZONTAL PADDING
  xl: 16,
  xxl: 24,
  xxxl: 32,
} as const;
```

### Horizontal Padding (CRITICAL)
- **ALL screens MUST use 12px horizontal padding**
- Import and use: `SCREEN_HORIZONTAL_PADDING` from `@/constants/layout`
- This applies to:
  - Screen containers
  - Headers
  - Content sections
  - List items
  - Any horizontally padded elements

```typescript
import { SCREEN_HORIZONTAL_PADDING } from '@/constants/layout';

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING, // 12px
  },
});
```

### Border Radius
- **Standard**: 12px maximum
- **Buttons**: Fully rounded (1000px)
- **Search Bars**: Fully rounded (1000px)
- **Toggles**: Fully rounded (1000px)

## 🔘 Component System

### Buttons
5 sizes (XS to XL) with consistent height, padding, and icon sizing:
- **XS**: 16px height, 8px padding
- **S**: 24px height, 10px padding
- **M**: 32px height, 12px padding
- **L**: 40px height, 14px padding
- **XL**: 48px height, 16px padding

### Button States
- **Inactive**: 64% opacity
- **Hover**: 82% opacity
- **Active**: 100% opacity

### Icon Button Component (Reusable)
For icon-only buttons that appear multiple times (back buttons, close buttons, etc.):

**On Solid Color Background:**
- Background: 4% white/black (theme-dependent)
- Border radius: 1000px (fully rounded)
- States:
  - Static: 64% icon opacity
  - Hovered: 82% icon opacity, 4% background opacity
  - Clicked/Active: 100% icon opacity, 8% background opacity

**On Image/Non-Solid Background:**
- Background: Blur effect (16px intensity) with 16% opacity
- Border radius: 1000px (fully rounded)
- States:
  - Static: 64% icon opacity
  - Hovered: 82% icon opacity
  - Clicked/Active: 100% icon opacity

**Implementation Rule:**
- If an icon button pattern repeats more than once, create a reusable component
- Component should accept: icon name, size, onPress, and background type (solid/blur)
- Always use consistent sizing: 40x40px or 48x48px containers with icon half the size

### Icon Rules
- **Size**: Always half the container height
- **Positioning**: Left icons for back/cancel, right icons for forward/confirm
- **Gap**: 8px between icon and text

### Input Components
- **Max Height**: 56px
- **Padding**: 12px horizontal
- **Border Radius**: 12px
- **Search Bars**: 40px height, fully rounded
- **Font Size**: Always use 16px to prevent iOS zoom
- **No Borders**: Inputs should NOT have borders (borderWidth: 0)
- **Background Only**: Use backgroundColor for visual separation

```typescript
const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16, // Prevents iOS zoom
    color: colors.text,
    maxHeight: 56,
    // NO borderWidth, NO borderColor
  },
});
```

## 🖼️ Images & Media

### 🚨 CRITICAL: Image Source Rule
**ALWAYS use correct Image source syntax:**

**Correct Syntax:**
```typescript
<Image source={{ uri: imageUrl }} style={styles.image} />
```

**Common Mistakes to NEVER Make:**
- ❌ `<Image sources={{ uri: imageUrl }} />` (typo: "sources" instead of "source")
- ❌ `<Image source={imageUrl} />` (missing object wrapper)
- ❌ `<Image source={{ url: imageUrl }} />` (wrong property: "url" instead of "uri")
- ❌ `<Image src={imageUrl} />` (wrong property: "src" instead of "source")

**Rules:**
1. Property name is `source` (singular, not "sources")
2. Value must be an object: `{{ uri: string }}`
3. For local images: `source={require('./path/to/image.png')}`
4. For remote images: `source={{ uri: 'https://...' }}`
5. Always provide fallback for undefined URIs:
   ```typescript
   source={{ uri: user.avatar ?? 'https://ui-avatars.com/api/?name=User&background=78706B&color=fff&size=200' }}
   ```

### Profile Pictures
5 sizes: 12, 16, 32, 40, 48px - all fully rounded

### Standard Images
- **User profile pic**: 32px, fully rounded
- **Large Profile Pic**: 40px, fully rounded
- **Logos**: 40px, fully rounded

## 📱 Navigation & Headers

### 🚨 CRITICAL: Custom Header Rule
**NEVER use default Expo Router headers. ALWAYS implement custom headers using our design system:**

1. **Disable Default Header**: Always set `headerShown: false` in Stack.Screen options
2. **Custom Header Implementation**: Create custom header using our design system
3. **Consistency**: All screens must use the same header pattern

### Standard Header Pattern
- **Back Button**: 48x48px, fully rounded, icon should be half the size of the group (24px if parent is 48px)
  - 64% opacity for icon default state
  - 82% when parent group is hovered
  - 100% when clicked
- **Title**: 20px, Semibold, middle, left aligned
- **Spacer**: For visual balance
- **Blur Header**: For scroll states

### Custom Header Implementation Example
```typescript
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '@/contexts/ThemeContext';
import { SCREEN_HORIZONTAL_PADDING } from '@/constants/layout';
import { fontSizes, spacing } from '@/constants/fonts';

// In your screen component:
<View style={styles.header}>
  <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
    <ArrowLeft size={24} color={colors.text} style={{ opacity: 0.64 }} />
  </TouchableOpacity>
  <Text style={styles.headerTitle}>Screen Title</Text>
  <View style={styles.spacer} />
</View>

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingVertical: spacing.lg,
    gap: spacing.lg,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inputBackground,
  },
  headerTitle: {
    flex: 1,
    fontSize: fontSizes.xl,
    fontWeight: '600' as const,
    color: colors.text,
  },
  spacer: {
    width: 48,
  },
});
```

### Stack.Screen Configuration
```typescript
// In _layout.tsx files:
<Stack.Screen 
  name="screen-name" 
  options={{ 
    headerShown: false  // ALWAYS set this
  }} 
/>
```

### 🚨 CRITICAL: Screen Header Configuration
**EVERY new screen file MUST include `<Stack.Screen options={{ headerShown: false }} />` at the top:**

```typescript
import { Stack } from 'expo-router';

export default function MyScreen() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      {/* Rest of your screen content */}
    </>
  );
}
```

**Why this is critical:**
1. Prevents double headers (default + custom)
2. Ensures consistent design system usage
3. Avoids layout issues and spacing problems
4. Must be done for EVERY screen, even if it seems to work without it

**This applies to:**
- All new screens in the app/ directory
- All settings screens
- All modal screens
- All detail screens
- Every single screen file without exception

## 🎯 Key Design Principles

1. **Consistency**: Use design system values consistently
2. **Accessibility**: Proper touch targets and contrast
3. **Performance**: Optimized for both mobile and web
4. **Modern UI**: Clean, minimal, Instagram-inspired design
5. **Cross-Platform**: Works on iOS, Android, and Web

## 🚫 Design Don'ts

- ❌ Don't ever use margins (use gaps instead)
- ❌ Don't exceed 24px font size
- ❌ Don't exceed 600 font weight
- ❌ Don't exceed 12px border radius (except buttons)
- ❌ Don't use odd spacing numbers
- ❌ Don't create inconsistent button states

## 🎯 Safe Area

- Use `useSafeAreaInsets()` for screens without headers
- Use `SafeAreaView` from `react-native-safe-area-context`
- Headers and tabs automatically handle safe areas

## 📱 Platform Compatibility

- Code must work on iOS, Android, AND Web
- Use Platform checks for platform-specific features
- Test web compatibility for all features

## ✅ Checklist for New Screens

When creating a new screen:
- [ ] **CRITICAL**: Add `<Stack.Screen options={{ headerShown: false }} />` at the top of the component
- [ ] Implement custom header using design system pattern
- [ ] Use `SCREEN_HORIZONTAL_PADDING` (12px) for horizontal padding
- [ ] Input fields use 16px font size
- [ ] No borders on input fields
- [ ] Use theme colors (no hardcoded colors)
- [ ] Handle safe area properly
- [ ] Test on web compatibility
- [ ] Use TypeScript with proper types
- [ ] Add console logs for debugging
- [ ] Follow 2pt grid system (even numbers only)
- [ ] Use gaps instead of margins
- [ ] Button states follow opacity rules
- [ ] Icons are half the container height
- [ ] Border radius follows system rules
- [ ] All images use `source={{ uri: url }}` (not "sources", not "src", not "url")
- [ ] All image URIs have fallback values for undefined cases

## 🚫 Common Mistakes to Avoid

1. ❌ Using `paddingHorizontal: 16` or `paddingHorizontal: 32`
   ✅ Use `paddingHorizontal: SCREEN_HORIZONTAL_PADDING`

2. ❌ Input with `borderWidth: 1`
   ✅ Input with `borderWidth: 0` and `backgroundColor`

3. ❌ Input with `fontSize: 14`
   ✅ Input with `fontSize: 16` (prevents iOS zoom)

4. ❌ Hardcoded colors like `#000` or `#fff`
   ✅ Use theme colors: `colors.text`, `colors.background`

5. ❌ Using `spacing.lg` (16px) for screen padding
   ✅ Use `SCREEN_HORIZONTAL_PADDING` (12px)

6. ❌ Using margins for spacing
   ✅ Use gaps for spacing

7. ❌ Font size above 24px
   ✅ Maximum 24px for display text

8. ❌ Font weight above 600
   ✅ Maximum 600 (Semibold)

9. ❌ Border radius above 12px (except buttons/search)
   ✅ 12px max, or fully rounded (1000px) for buttons

10. ❌ Odd spacing numbers (13px, 15px, etc.)
    ✅ Even numbers only (2pt grid system)

11. ❌ Image with `sources={{ uri: url }}` (typo)
    ✅ Image with `source={{ uri: url }}` (correct)

12. ❌ Image with `source={url}` (missing object wrapper)
    ✅ Image with `source={{ uri: url }}` (correct)

13. ❌ Image with `src={url}` (wrong property)
    ✅ Image with `source={{ uri: url }}` (correct)

## 📚 Import Patterns

```typescript
// Layout constants
import { SCREEN_HORIZONTAL_PADDING } from '@/constants/layout';

// Theme
import { useTheme } from '@/contexts/ThemeContext';

// Fonts
import { fontSizes, fonts, spacing, borderRadius } from '@/constants/fonts';

// Safe area
import { useSafeAreaInsets } from 'react-native-safe-area-context';
```

## 🔄 Updates

When this document is updated, all existing screens should be reviewed and updated to match the new rules.

Last updated: 2025-10-05
