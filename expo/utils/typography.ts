import { Platform } from 'react-native';

/**
 * Global Poppins default.
 *
 * The Poppins family is bundled and loaded in app/_layout.tsx, but raw
 * <Text> elements that never set fontFamily fall back to the system
 * font. On web we inject a CSS default for React Native Web text nodes
 * (div[dir="auto"]) inside #root — inline fontFamily styles from
 * fonts.ts still win, so faces like Poppins-SemiBold are untouched.
 * On native, iOS resolves fontWeight inside the Poppins family
 * automatically; components already pass explicit families.
 */
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const styleId = 'poppins-default-font';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      #root div[dir="auto"], #root span[dir="auto"] {
        font-family: 'Poppins', -apple-system, 'Segoe UI', sans-serif;
      }
    `;
    document.head.appendChild(style);
  }
}

export {};
