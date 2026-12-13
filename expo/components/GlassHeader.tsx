import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { GlassView } from '@/components/GlassView';
import { haptics } from '@/utils/haptics';
import { fonts, fontSizes, spacing } from '@/constants/fonts';
import { SCREEN_HORIZONTAL_PADDING } from '@/constants/layout';

type GlassHeaderProps = {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  /** Show the scroll-edge blur even without content behind yet. */
  transparent?: boolean;
};

/**
 * iOS 26-27 screen header: glass blur across the top edge, 48px fully
 * rounded back button (icon half its size), 20px Poppins semiBold title.
 * Content scrolls underneath the blur.
 */
export function GlassHeader({ title, onBack, right, transparent = false }: GlassHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    haptics.light();
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/(home)/home');
    }
  };

  return (
    <GlassView
      style={[styles.header, { paddingTop: insets.top + spacing.xs }]}
      fill={transparent ? 'transparent' : undefined}
    >
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: colors.inputBackground }]}
          onPress={handleBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <ArrowLeft size={24} color={colors.text} style={{ opacity: 0.64 }} />
        </TouchableOpacity>

        {title ? (
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {title}
          </Text>
        ) : (
          <View style={styles.spacer} />
        )}

        <View style={styles.rightSlot}>{right}</View>
      </View>
    </GlassView>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingVertical: spacing.md,
    gap: spacing.lg,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontSize: fontSizes.xl,
    fontFamily: fonts.semiBold,
  },
  spacer: {
    width: 48,
  },
  rightSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
});
