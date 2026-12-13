import React from 'react';
import { Platform, View, ViewStyle, StyleProp } from 'react-native';import { BlurView } from 'expo-blur';
import { design, isNative } from '@/constants/design';

type GlassViewProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Blur strength; default follows the 16px project rule. */
  intensity?: number;
  tint?: 'dark' | 'light';
  /** Fill colour behind the blur (use a translucent white/black). */
  fill?: string;
};

/**
 * Native-feeling glass (liquid) surface used by the floating nav bar,
 * headers, sheets and floating players.
 *
 * Native: expo-blur BlurView. Web: CSS backdrop-filter blur(16px)
 * per the PROJECT_RULES blur-on-opacity rule.
 */
export function GlassView({
  children,
  style,
  intensity = design.glass.intensityNative,
  tint = design.glass.tints.dark,
  fill,
}: GlassViewProps) {
  if (isNative) {
    return (
      <BlurView intensity={intensity} tint={tint} style={style}>
        {fill ? (
          <View style={[{ backgroundColor: fill }, style]}>
            {children}
          </View>
        ) : (
          children
        )}
      </BlurView>
    );
  }

  return (
    <View
      style={[
        style,
        {
          backgroundColor: fill ?? design.glass.darkFill,
          // @ts-ignore web-only
          backdropFilter: `blur(${design.glass.intensityWeb}px)`,
          WebkitBackdropFilter: `blur(${design.glass.intensityWeb}px)`,
        },
      ]}
    >
      {children}
    </View>
  );
}
