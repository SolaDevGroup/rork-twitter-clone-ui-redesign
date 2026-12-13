import React, { useRef } from 'react';
import { View, TouchableOpacity, StyleSheet, Platform, Image, Animated, Pressable } from 'react-native';
import { Home, Heart, Plus, Tv } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, usePathname } from 'expo-router';
import { GlassView } from '@/components/GlassView';
import { haptics } from '@/utils/haptics';
import { design, isNative } from '@/constants/design';
import { SCREEN_HORIZONTAL_PADDING } from '@/constants/layout';

/**
 * iOS 26-27 floating glass nav bar: an inset liquid capsule that hovers
 * above content, with the active tab in a solid circular highlight and
 * spring scale feedback plus haptics on every press.
 */
export default function BottomNavBar({ state, descriptors, navigation }: any) {
  const insets = useSafeAreaInsets();
  const { colors, primary, isDark } = useTheme();
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const currentRoute = state.routes[state.index];
  const shouldHideTabBar = currentRoute.name === '(shorts)';

  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () =>
    Animated.spring(scale, { toValue: 0.9, ...design.motion.spring.press, useNativeDriver: true }).start();
  const pressOut = () =>
    Animated.spring(scale, { toValue: 1, ...design.motion.spring.press, useNativeDriver: true }).start();

  if (shouldHideTabBar) {
    return null;
  }

  const getIcon = (routeName: string, isFocused: boolean) => {
    const size = 24;
    // Active tab: inverted icon on the solid circular highlight.
    const color = isFocused ? colors.background : colors.textSecondary;

    switch (routeName) {
      case '(home)':
        return <Home size={size} color={color} fill={isFocused ? color : 'none'} />;
      case '(matching)':
        return <Heart size={size} color={color} fill={isFocused ? color : 'none'} />;
      case '(shows)':
        return <Tv size={size} color={color} fill={isFocused ? color : 'none'} />;
      case '(profile)':
        return (
          <Image
            source={{ uri: user?.avatar || 'https://ui-avatars.com/api/?name=User&background=EE1045&color=fff&size=200' }}
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              borderWidth: isFocused ? 2 : 0,
              borderColor: colors.background,
            }}
          />
        );
      default:
        return null;
    }
  };

  const styles = StyleSheet.create({
    container: {
      position: 'absolute',
      bottom: insets.bottom > 0 ? insets.bottom - 4 : 8,
      left: SCREEN_HORIZONTAL_PADDING,
      right: SCREEN_HORIZONTAL_PADDING,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      zIndex: 100,
    },
    tabBarContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      borderRadius: 1000,
      paddingVertical: 4,
      paddingHorizontal: 4,
      borderWidth: isNative ? 0 : 1,
      borderColor: colors.border,
      // Web fallback fill (GlassView handles native)
      backgroundColor: isNative ? 'transparent' : 'rgba(38, 38, 38, 0.9)',
    },
    tabButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: 'center',
      alignItems: 'center',
    },
    tabHighlight: {
      backgroundColor: colors.text,
    },
    createButton: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  const renderTabBar = () => (
    <GlassView style={styles.tabBarContent} tint={isDark ? 'dark' : 'light'} fill={isNative ? 'rgba(38, 38, 38, 0.55)' : undefined}>
      {state.routes.filter((route: any) => ['(home)', '(matching)', '(shows)', '(profile)'].includes(route.name)).map((route: any) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === state.routes.indexOf(route);

        const onPress = () => {
          haptics.light();
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const isProfile = route.name === '(profile)';

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            onPressIn={pressIn}
            onPressOut={pressOut}
            style={[styles.tabButton, isFocused && !isProfile && styles.tabHighlight]}
          >
            {getIcon(route.name, isFocused)}
          </Pressable>
        );
      })}

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => {
          haptics.medium();
          if (pathname.includes('/shows')) {
            router.push('/upload-video');
          } else {
            router.push('/create-post');
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={pathname.includes('/shows') ? 'Upload video' : 'Create a post'}
      >
        <Plus size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </GlassView>
  );

  return <View style={styles.container}>{renderTabBar()}</View>;
}
