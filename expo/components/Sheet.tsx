import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableWithoutFeedback,
  Animated,
  Easing,
  StatusBar,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { GlassView } from '@/components/GlassView';
import { haptics } from '@/utils/haptics';
import { fonts, fontSizes, borderRadius } from '@/constants/fonts';
import { design, isNative } from '@/constants/design';

type SheetProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  /** Vertical fraction of the screen the sheet occupies (0-1). */
  heightFraction?: number;
};

/**
 * iOS 26-27 bottom sheet: native-feeling spring presentation,
 * grabber handle, glass surface and a blurred dimmed backdrop.
 * Close taps carry a light haptic; opening carries selection haptic.
 */
export function Sheet({
  visible,
  onClose,
  title,
  children,
  heightFraction = 0.6,
}: SheetProps) {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const backdrop = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(1)).current; // 1 = fully off-screen

  useEffect(() => {
    if (visible) {
      haptics.light();
      backdrop.setValue(0);
      translateY.setValue(1);
      Animated.parallel([
        Animated.timing(backdrop, {
          toValue: 1,
          duration: design.motion.duration.base,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          ...design.motion.spring.sheet,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const close = () => {
    haptics.light();
    Animated.parallel([
      Animated.timing(backdrop, {
        toValue: 0,
        duration: design.motion.duration.fast,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 1,
        duration: design.motion.duration.base,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) onClose();
    });
  };

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={close} statusBarTranslucent>
      <StatusBar barStyle="light-content" />
      <TouchableWithoutFeedback onPress={close}>
        <Animated.View
          style={[
            styles.backdrop,
            {
              opacity: backdrop,
              // @ts-ignore web-only
              backdropFilter: isNative ? undefined : `blur(${design.glass.intensityWeb}px)`,
            },
          ]}
        />
      </TouchableWithoutFeedback>

      <Animated.View
        style={[
          styles.sheet,
          {
            height: `${Math.round(heightFraction * 100)}%` as any,
            paddingBottom: insets.bottom + 8,
            backgroundColor: isNative ? 'transparent' : colors.background,
            transform: [
              {
                translateY: translateY.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 800],
                }),
              },
            ],
          },
        ]}
      >
        <GlassView style={styles.sheetGlass} tint={isDark ? 'dark' : 'light'} fill={colors.background}>
          <View style={styles.grabber}>
            <View style={[styles.grabberHandle, { backgroundColor: colors.textSecondary }]} />
          </View>

          {title ? (
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          ) : null}

          {children}
        </GlassView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheetGlass: {
    flex: 1,
    borderTopLeftRadius: borderRadius.sheet,
    borderTopRightRadius: borderRadius.sheet,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  grabber: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },
  grabberHandle: {
    width: 36,
    height: 4,
    borderRadius: 1000,
    opacity: 0.4,
  },
  title: {
    fontSize: fontSizes.xl,
    fontFamily: fonts.semiBold,
    textAlign: 'center',
    paddingTop: 8,
    paddingBottom: 12,
  },
});

/** Capsule button used inside sheets (Close, action rows). */
export function SheetButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={() => {
        haptics.light();
        onPress();
      }}
      style={({ pressed }) => [
        {
          backgroundColor: colors.inputBackground,
          opacity: pressed ? 0.82 : 1,
        },
        sheetButtonStyles.sheetButton,
      ]}
    >
      <Text style={[sheetButtonStyles.sheetButtonText, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const sheetButtonStyles = StyleSheet.create({
  sheetButton: {
    height: 40,
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  sheetButtonText: {
    fontSize: fontSizes.base,
    fontFamily: fonts.medium,
  },
});
