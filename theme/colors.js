/**
 * Theme Colors
 * Centralized color management for light and dark modes
 */
export const getThemeColors = (isDarkMode) => {
  if (isDarkMode) {
    return {
      background: "#0a0015",
      cardBackground: "#1a1a2e",
      text: "#e0e0e0",
      placeholder: "#888888",
      borderColor: "#2a2a3e",
      accent: "#2196F3",
    }
  } else {
    return {
      background: "#f5f7ff",
      cardBackground: "#ffffff",
      text: "#2c2c3c",
      placeholder: "#a0a0a0",
      borderColor: "#e8e8f0",
      accent: "#2196F3",
    }
  }
}
