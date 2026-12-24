import { css } from "../../styled-system/css";

export const container = css({
  width: "100%",
  maxWidth: "1180px",
  marginX: "auto",
  paddingX: { base: "5", sm: "6", md: "8" },
});

export const section = css({
  paddingY: { base: "16", md: "24" },
});

export const eyebrow = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  fontFamily: "mono",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "muted",
});

export const eyebrowLine = css({
  width: "24px",
  height: "1px",
  background: "lineStrong",
});
