"use client";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { useMemo } from "react";

import { createAppTheme } from "@/theme";

type MuiThemeProviderProps = {
  children: React.ReactNode;
};

export function MuiThemeProvider({ children }: MuiThemeProviderProps) {
  const theme = useMemo(() => createAppTheme(), []);

  return (
    <ThemeProvider theme={theme} defaultMode="system" disableTransitionOnChange={false}>
      <CssBaseline enableColorScheme />
      {children}
    </ThemeProvider>
  );
}
