import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, LayoutChangeEvent } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { haptics } from '@/utils/haptics';
import { fonts, fontSizes, borderRadius } from '@/constants/fonts';
import { design } from '@/constants/design';

type CapsuleTabsProps = {
  tabs: { key: string; label: string; icon?: React.ComponentType<{ size?: number; color?: string }> }[];
  activeKey: string;
  onChange: (key: string) => void;
  /** Height of the capsule row (default 32px, the M button size). */
  height?: number;
  style?: any;
};

/**
 * Fully rounded capsule toggle tabs (iOS 26-27 segmented control).
 * A pill indicator springs between segments; switches carry a
 * selection haptic. Indicator uses the inverted text/surface colours;
 * the active label sits on it.
 */
export function CapsuleTabs({ tabs, activeKey, onChange, height = 32, style }: CapsuleTabsProps) {
  const { colors } = useTheme();
  const indicatorX = useRef(new Animated.Value(0)).current;
  const [segmentWidth, setSegmentWidth] = React.useState(0);

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.key === activeKey)
  );

  useEffect(() => {
    if (segmentWidth > 0) {
      Animated.spring(indicatorX, {
        toValue: activeIndex * segmentWidth,
        ...design.motion.spring.tab,
        useNativeDriver: true,
      }).start();
    }
  }, [activeIndex, segmentWidth]);

  const onLayout = (e: LayoutChangeEvent) => {
    setSegmentWidth(e.nativeEvent.layout.width / tabs.length);
  };

  return (
    <View
      style={[
        styles.track,
        {
          height,
          backgroundColor: colors.inputBackground,
          borderColor: colors.border,
        },
        style,
      ]}
      onLayout={onLayout}
    >
      {segmentWidth > 0 && (
        <Animated.View
          style={[
            styles.indicator,
            {
              width: segmentWidth,
              backgroundColor: colors.text,
              transform: [{ translateX: indicatorX }],
            },
          ]}
        />
      )}
      {tabs.map((tab) => {
        const isActive = tab.key === activeKey;
        const Icon = tab.icon;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.segment}
            activeOpacity={0.8}
            onPress={() => {
              if (!isActive) {
                haptics.medium();
                onChange(tab.key);
              }
            }}
            accessibilityRole="tab"
            accessibilityState={isActive ? { selected: true } : {}}
          >
            {Icon && <Icon size={16} color={isActive ? colors.background : colors.textSecondary} />}
            <Text
              style={[
                styles.label,
                { color: isActive ? colors.background : colors.textSecondary },
              ]}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    borderRadius: borderRadius.capsule,
    borderWidth: 1,
    overflow: 'hidden',
  },
  indicator: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    left: 2,
    borderRadius: borderRadius.capsule,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    zIndex: 1,
  },
  label: {
    fontSize: fontSizes.sm,
    fontFamily: fonts.medium,
  },
});
