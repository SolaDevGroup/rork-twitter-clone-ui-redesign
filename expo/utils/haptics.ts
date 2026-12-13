import { Platform } from 'react-native';

/**
 * Central haptics helper — wraps expo-haptics so every press, toggle,
 * swipe and sheet presentation in the app can trigger native feedback.
 * No-ops on web, where vibration APIs are inconsistent.
 *
 * Usage: `import { haptics } from '@/utils/haptics'` then
 * `haptics.light()` inside onPress.
 */
async function impact(style: 'light' | 'medium' | 'heavy') {
  if (Platform.OS === 'web') return;
  try {
    const Haptics = await import('expo-haptics');
    await Haptics.impactAsync(
      style === 'light'
        ? Haptics.ImpactFeedbackStyle.Light
        : style === 'medium'
        ? Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Heavy
    );
  } catch {
    // Haptics are a polish layer — never let them break a press.
  }
}

async function notify(type: 'success' | 'warning' | 'error') {
  if (Platform.OS === 'web') return;
  try {
    const Haptics = await import('expo-haptics');
    const t =
      type === 'success'
        ? Haptics.NotificationFeedbackType.Success
        : type === 'warning'
        ? Haptics.NotificationFeedbackType.Warning
        : Haptics.NotificationFeedbackType.Error;
    await Haptics.notificationAsync(t);
  } catch {}
}

export const haptics = {
  /** Small controls: tab taps, chips, icon buttons. */
  light: () => impact('light'),
  /** Standard buttons, capsule toggles, votes. */
  medium: () => impact('medium'),
  /** Destructive or high-emphasis actions. */
  heavy: () => impact('heavy'),
  /** Task outcomes: post created, saved, error. */
  success: () => notify('success'),
  warning: () => notify('warning'),
  error: () => notify('error'),
  /** Long swipes: like/pass in Matching, drag-to-camera. */
  async selectionChange() {
    if (Platform.OS === 'web') return;
    try {
      const Haptics = await import('expo-haptics');
      await Haptics.selectionAsync();
    } catch {}
  },
};
