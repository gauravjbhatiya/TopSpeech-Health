"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { MuiThemeProvider } from "@/providers/mui-theme-provider";

type AppProvidersProps = {
  children: React.ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <MuiThemeProvider>{children}</MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}
