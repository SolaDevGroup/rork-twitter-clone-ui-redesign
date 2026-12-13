import React from 'react';
import { Text, StyleSheet, ActivityIndicator, Animated, Pressable } from 'react-native';
import { useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { LucideIcon } from 'lucide-react-native';
import { haptics } from '@/utils/haptics';
import { fonts } from '@/constants/fonts';
import { design } from '@/constants/design';

type ButtonSize = 'small' | 'medium' | 'large';
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'accent';

type ButtonProps = {
  title: string;
  onPress: () => void;
  size?: ButtonSize;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  icon?: LucideIcon;
  testID?: string;
};

/**
 * Fully rounded (1000px) button with iOS-native press feedback:
 * spring scale on press and a light haptic on tap.
 * Variants: primary (inverted text/background), accent (#EE1045),
 * secondary (surface fill), outline (border only).
 */
export function Button({
  title,
  onPress,
  size = 'medium',
  variant = 'primary',
  disabled = false,
  loading = false,
  icon: Icon,
  testID,
}: ButtonProps) {
  const { colors, primary } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return { paddingVertical: 8, paddingHorizontal: 16, fontSize: 14, iconSize: 16, height: 32 };
      case 'large':
        return { paddingVertical: 16, paddingHorizontal: 24, fontSize: 18, iconSize: 24, height: 56 };
      case 'medium':
      default:
        return { paddingVertical: 12, paddingHorizontal: 20, fontSize: 16, iconSize: 20, height: 44 };
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return { backgroundColor: colors.surface, textColor: colors.text, borderWidth: 0, borderColor: 'transparent' };
      case 'outline':
        return { backgroundColor: 'transparent', textColor: colors.text, borderWidth: 1, borderColor: colors.border };
      case 'accent':
        return { backgroundColor: primary, textColor: '#FFFFFF', borderWidth: 0, borderColor: 'transparent' };
      case 'primary':
      default:
        return { backgroundColor: colors.text, textColor: colors.background, borderWidth: 0, borderColor: 'transparent' };
    }
  };

  const sizeStyles = getSizeStyles();
  const variantStyles = getVariantStyles();

  const pressIn = () => {
    haptics.light();
    Animated.spring(scale, {
      toValue: 0.96,
      ...design.motion.spring.press,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      ...design.motion.spring.press,
      useNativeDriver: true,
    }).start();
  };

  const styles = StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 1000, // Fully rounded
      paddingVertical: sizeStyles.paddingVertical,
      paddingHorizontal: sizeStyles.paddingHorizontal,
      backgroundColor: variantStyles.backgroundColor,
      borderWidth: variantStyles.borderWidth,
      borderColor: variantStyles.borderColor,
      gap: 8,
    },
    buttonDisabled: {
      opacity: 0.5,
    },
    text: {
      fontSize: sizeStyles.fontSize,
      fontFamily: fonts.semiBold,
      color: variantStyles.textColor,
    },
  });

  return (
    <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={onPress}
      disabled={disabled || loading}
      testID={testID}
    >
      <Animated.View style={[styles.button, (disabled || loading) && styles.buttonDisabled, { transform: [{ scale }] }]}>
        {loading ? (
          <ActivityIndicator color={variantStyles.textColor} />
        ) : (
          <>
            {Icon && <Icon size={sizeStyles.iconSize} color={variantStyles.textColor} />}
            <Text style={styles.text}>{title}</Text>
          </>
        )}
      </Animated.View>
    </Pressable>
  );
}
