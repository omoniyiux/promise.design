// Ported from the mobile app's src/tokens/tokens.ts (Figma source of truth: OvuaVRCLGDoPJz49s6aUES).
// Prefer the Tailwind classes in globals.css / tailwind for styling. Use these raw values only
// where a class can't reach — inline SVG `color` props, canvas/chart colors, framer-motion values.

export const colors = {
  green50: "#f4fbe6",
  green400: "#aadf33",
  green500: "#95d700",
  green500Alt: "#83c341",
  green600: "#77ac00",

  orange500: "#fc8102",
  orange600: "#ca6702",

  gray25: "#fcfcfd",
  gray50: "#f6f7fa",
  gray100: "#e0e2e7",
  gray200: "#c2c6ce",
  gray400: "#858d9d",
  gray500: "#667085",
  gray600: "#475467",

  white: "#ffffff",
  black: "#000000",
  darkBlue: "#0a1429",

  error: "#e40000",
  errorBorder: "red",
  labelGreen: "#134a18",

  chipBg: "#b9ec48",
  chipBorder: "#a0e700",

  navActive: "#95d700",
  navInactive: "#c2c6ce",

  surface: "#ffffff",

  gradientStart: "#ffffff",
  gradientEnd: "#cdff5c",
} as const;

export const typography = {
  fontFamily: "var(--font-sans)",
  weights: {
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 14,
    lg: 16,
    xl: 20,
    "2xl": 25,
    "3xl": 30,
    "4xl": 31,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.26,
    relaxed: 1.35,
    loose: 1.4,
  },
  tracking: {
    tight: -0.3,
    statusBar: -0.165,
    normal: 0,
  },
} as const;

export const radii = {
  sm: 8,
  md: 16,
  lg: 20,
  xl: 32,
  full: 9999,
} as const;

export const shadows = {
  logoBubble: "1px 3.671px 1.836px rgba(75,75,75,0.12)",
  backButton: "2px 2px 2.5px rgba(0,0,0,0.12)",
  searchBar: "0px 4px 2px rgba(208,208,208,0.12)",
  navBar: "4px 4px 4px rgba(153,153,153,0.12)",
} as const;
