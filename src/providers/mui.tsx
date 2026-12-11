"use client";

import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1A6FE8", contrastText: "#ffffff" },
    secondary: { main: "#E8EEF6", contrastText: "#111827" },
    error: { main: "#DC2626" },
  },
  typography: {
    fontFamily: "inherit",
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.01em",
    },
  },
  shape: { borderRadius: 999 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          minWidth: 0,
          transition:
            "transform 220ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 220ms cubic-bezier(0.4, 0, 0.2, 1), background-color 220ms cubic-bezier(0.4, 0, 0.2, 1)",
          "&.MuiButton-contained:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 8px 18px rgba(26, 111, 232, 0.28)",
          },
          "&.MuiButton-contained:active": {
            transform: "translateY(0) scale(0.98)",
          },
          "&.MuiButton-outlined:hover, &.MuiButton-text:hover": {
            transform: "translateY(-1px)",
          },
        },
        sizeLarge: {
          padding: "10px 28px",
          fontSize: "1rem",
        },
        sizeMedium: {
          padding: "8px 20px",
          fontSize: "0.95rem",
        },
      },
    },
  },
});

export default function MuiProvider({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </AppRouterCacheProvider>
  );
}
