import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  preflight: true,
  presets: ["@pandacss/preset-base", "@pandacss/preset-panda"],
  include: ["./src/**/*.{js,jsx,ts,tsx}"],
  exclude: [],
  outdir: "styled-system",
  jsxFramework: "react",
  theme: {
    extend: {
      tokens: {
        colors: {
          paper: { value: "#f5f2ea" },
          paperRaised: { value: "#fdfbf7" },
          paperDim: { value: "#eae4d9" },
          ink: { value: "#15171c" },
          inkSoft: { value: "#363b44" },
          muted: { value: "#646a73" },
          line: { value: "#dcd5c8" },
          lineStrong: { value: "#c5bcab" },
          accent: { value: "#5a4fc4" },
          accentDeep: { value: "#3f359c" },
          accentSoft: { value: "#e8e4fb" },
          teal: { value: "#1f8589" },
          tealSoft: { value: "#def2f0" },
          clay: { value: "#bd5d39" },
          claySoft: { value: "#f7e7de" },
          blue: { value: "#2f6fa5" },
          blueSoft: { value: "#e4eff8" },
          green: { value: "#2f8a5d" },
          greenSoft: { value: "#dff1e7" },
          night: { value: "#15171c" },
          nightRaised: { value: "#1d2027" },
          nightSoft: { value: "#262a33" },
          nightLine: { value: "rgba(255, 255, 255, 0.10)" },
          nightMuted: { value: "#9ca1ad" },
          cream: { value: "#f5f2ea" },
          white: { value: "#ffffff" },
        },
        fonts: {
          sans: {
            value:
              "'Instrument Sans Variable', 'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
          },
          mono: {
            value:
              "'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, 'SFMono-Regular', monospace",
          },
        },
        radii: {
          sm: { value: "8px" },
          md: { value: "14px" },
          lg: { value: "20px" },
          xl: { value: "28px" },
          full: { value: "999px" },
        },
        shadows: {
          card: {
            value:
              "0 1px 2px rgba(21, 23, 28, 0.04), 0 18px 40px -24px rgba(21, 23, 28, 0.25)",
          },
          lift: {
            value:
              "0 2px 4px rgba(21, 23, 28, 0.05), 0 28px 60px -28px rgba(21, 23, 28, 0.35)",
          },
          inset: { value: "inset 0 1px 0 rgba(255, 255, 255, 0.65)" },
        },
      },
      textStyles: {
        display: {
          value: {
            fontFamily: "sans",
            fontWeight: 600,
            fontSize: {
              base: "2.6rem",
              sm: "3.2rem",
              md: "4rem",
              lg: "4.5rem",
            },
            lineHeight: "1.02",
            letterSpacing: "-0.045em",
          },
        },
        sectionTitle: {
          value: {
            fontFamily: "sans",
            fontWeight: 600,
            fontSize: { base: "2rem", md: "2.75rem" },
            lineHeight: "1.08",
            letterSpacing: "-0.03em",
          },
        },
        cardTitle: {
          value: {
            fontFamily: "sans",
            fontWeight: 600,
            fontSize: "1.35rem",
            lineHeight: "1.15",
            letterSpacing: "-0.02em",
          },
        },
        label: {
          value: {
            fontFamily: "mono",
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          },
        },
      },
      keyframes: {
        slideCycle: {
          "0%, 8%": { opacity: 0 },
          "10%, 20%": { opacity: 1 },
          "22%, 100%": { opacity: 0 },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: 0.7 },
          "70%, 100%": { transform: "scale(2.2)", opacity: 0 },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeUp: {
          from: { opacity: 0, transform: "translateY(10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  globalCss: {
    "*, *::before, *::after": { boxSizing: "border-box" },
    html: {
      scrollBehavior: "smooth",
      scrollPaddingTop: "88px",
      WebkitTextSizeAdjust: "100%",
    },
    body: {
      margin: 0,
      fontFamily: "sans",
      color: "ink",
      background: "paper",
      lineHeight: 1.55,
      WebkitFontSmoothing: "antialiased",
      textRendering: "optimizeLegibility",
    },
    "::selection": { background: "accent", color: "white" },
    a: { color: "inherit", textDecoration: "none" },
    button: { fontFamily: "inherit" },
    "img, svg": { display: "block", maxWidth: "100%" },
    ":focus-visible": {
      outline: "2px solid",
      outlineColor: "accent",
      outlineOffset: "3px",
    },
  },
});
