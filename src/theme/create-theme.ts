"use client";

import { createTheme, type ThemeOptions } from "@mui/material/styles";

import { tokens } from "@/theme/tokens";

const fontFamily = "var(--font-dm-sans), system-ui, sans-serif";
const fontFamilyHeading = "var(--font-fraunces), var(--font-dm-sans), serif";

const sharedTypography: ThemeOptions["typography"] = {
  fontFamily,
  h1: { fontFamily: fontFamilyHeading, fontWeight: 600, fontSize: "2rem", lineHeight: 1.25 },
  h2: { fontFamily: fontFamilyHeading, fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.3 },
  h3: { fontFamily: fontFamilyHeading, fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.35 },
  body1: { fontSize: "1rem", lineHeight: 1.6 },
  body2: { fontSize: "0.875rem", lineHeight: 1.55 },
  button: { textTransform: "none", fontWeight: 600 },
};

const sharedShape: ThemeOptions["shape"] = {
  borderRadius: tokens.radius.md,
};

export function createAppTheme() {
  return createTheme({
    cssVariables: {
      colorSchemeSelector: "class",
    },
    colorSchemes: {
      light: {
        palette: {
          mode: "light",
          primary: {
            main: tokens.color.primary.main,
            light: tokens.color.primary.light,
            dark: tokens.color.primary.dark,
            contrastText: tokens.color.primary.contrast,
          },
          secondary: {
            main: tokens.color.secondary.main,
            light: tokens.color.secondary.light,
            dark: tokens.color.secondary.dark,
            contrastText: tokens.color.secondary.contrast,
          },
          success: { main: tokens.color.success.main },
          warning: { main: tokens.color.warning.main },
          error: { main: tokens.color.error.main },
          background: {
            default: tokens.color.background.light,
            paper: tokens.color.background.lightPaper,
          },
          text: {
            primary: tokens.color.text.lightPrimary,
            secondary: tokens.color.text.lightSecondary,
          },
        },
      },
      dark: {
        palette: {
          mode: "dark",
          primary: {
            main: tokens.color.primary.light,
            light: "#7BC4B3",
            dark: tokens.color.primary.main,
            contrastText: tokens.color.primary.contrast,
          },
          secondary: {
            main: tokens.color.secondary.light,
            light: "#8BB4EB",
            dark: tokens.color.secondary.main,
            contrastText: tokens.color.secondary.contrast,
          },
          background: {
            default: tokens.color.background.dark,
            paper: tokens.color.background.darkPaper,
          },
          text: {
            primary: tokens.color.text.darkPrimary,
            secondary: tokens.color.text.darkSecondary,
          },
        },
      },
    },
    typography: sharedTypography,
    shape: sharedShape,
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: tokens.radius.lg,
            padding: "10px 20px",
          },
          sizeLarge: {
            padding: "14px 28px",
            fontSize: "1rem",
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            WebkitTapHighlightColor: "transparent",
            overscrollBehaviorY: "none",
          },
        },
      },
    },
  });
}
