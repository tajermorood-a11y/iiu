// src/theme/colors.js — Material Design 3 Dark Theme
// ✔ ONE SOURCE OF TRUTH — never hardcode values in components

export const colors = {
  // ── M3 Surface Scale ─────────────────────────────────────
  background:      "#0F0F13", // Surface Dim
  card:            "#1C1B1F", // Surface
  secondary:       "#28272C", // Surface Container Low
  tertiary:        "#313035", // Surface Container
  elevated:        "#3A3840", // Surface Container High
  border:          "#44414A", // Outline Variant

  // ── M3 Text ───────────────────────────────────────────────
  foreground:      "#E6E1E5", // On Surface
  mutedForeground: "#938F99", // On Surface Variant
  inverse:         "#1C1B1F", // Inverse On Surface

  // ── M3 Primary (Blue-Violet) ──────────────────────────────
  primary:         "#D0BCFF", // Primary
  onPrimary:       "#21005D", // On Primary
  primaryContainer:"#4F378B", // Primary Container
  primaryLight:    "#D0BCFF18",

  // ── M3 Secondary ─────────────────────────────────────────
  accent:          "#CCC2DC", // Secondary
  accentContainer: "#4A4458", // Secondary Container

  // ── M3 Tertiary ──────────────────────────────────────────
  teal:            "#EFB8C8", // Tertiary
  tealContainer:   "#633B48", // Tertiary Container

  // ── M3 Semantic ───────────────────────────────────────────
  success:         "#B5CCBA", // custom green toned for M3
  successContainer:"#1F4A27",
  destructive:     "#F2B8B5", // Error
  errorContainer:  "#8C1D18",

  // ── Base ─────────────────────────────────────────────────
  white:   "#FFFFFF",
  black:   "#000000",
  overlay: "rgba(0,0,0,0.6)",
  scrim:   "rgba(15,15,19,0.85)",
};

export const fonts = {
  light:     "Tajawal_300Light",
  regular:   "Tajawal_400Regular",
  medium:    "Tajawal_500Medium",
  bold:      "Tajawal_700Bold",
  extraBold: "Tajawal_800ExtraBold",
  black:     "Tajawal_900Black",
};

export const radius = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  28, // M3 Large shape
  full: 999,
};

export const spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 24,
  xxxl:32,
};

// M3 Elevation Tint Overlays (color + opacity on surface)
export const elevation = {
  level0: "transparent",
  level1: "#D0BCFF0D", // 5%  primary tint
  level2: "#D0BCFF14", // 8%
  level3: "#D0BCFF1A", // 10%
  level4: "#D0BCFF1F", // 12%
  level5: "#D0BCFF26", // 15%
};
