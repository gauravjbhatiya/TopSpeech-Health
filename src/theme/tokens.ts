/**
 * Design tokens shared by MUI theme and Tailwind (@theme in globals.css).
 * Single source of truth prevents drift between Emotion and utility classes.
 */
export const tokens = {
  color: {
    primary: {
      main: "#3D8B7A",
      light: "#5FA896",
      dark: "#2A6357",
      contrast: "#FFFFFF",
    },
    secondary: {
      main: "#4A7FD4",
      light: "#6B9AE0",
      dark: "#345A9C",
      contrast: "#FFFFFF",
    },
    success: { main: "#4CAF7A" },
    warning: { main: "#E8A84B" },
    error: { main: "#D96B6B" },
    neutral: {
      50: "#F7FAF9",
      100: "#EDF4F2",
      200: "#D8E8E3",
      300: "#B8D4CC",
      400: "#8FAFA5",
      500: "#6B8F84",
      600: "#4F6F65",
      700: "#3A534C",
      800: "#283935",
      900: "#1A2623",
    },
    background: {
      light: "#F4F9F7",
      lightPaper: "#FFFFFF",
      dark: "#121A18",
      darkPaper: "#1C2825",
    },
    text: {
      lightPrimary: "#1A2623",
      lightSecondary: "#4F6F65",
      darkPrimary: "#EDF4F2",
      darkSecondary: "#B8D4CC",
    },
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    pill: 9999,
  },
  spacing: {
    safeTop: "env(safe-area-inset-top, 0px)",
    safeRight: "env(safe-area-inset-right, 0px)",
    safeBottom: "env(safe-area-inset-bottom, 0px)",
    safeLeft: "env(safe-area-inset-left, 0px)",
  },
  motion: {
    duration: {
      fast: 150,
      normal: 250,
      slow: 400,
    },
    easing: {
      standard: "cubic-bezier(0.4, 0, 0.2, 1)",
      emphasized: "cubic-bezier(0.2, 0, 0, 1)",
      spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },
  },
  layout: {
    maxWidth: {
      sm: 480,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
  },
} as const;

export type Tokens = typeof tokens;
