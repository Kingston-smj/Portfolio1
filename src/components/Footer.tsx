import { css, cx } from "../../styled-system/css";
import { container } from "../styles/layout";
import { ArrowUpRight } from "./Icons";

const footer = css({
  borderTop: "1px solid",
  borderColor: "line",
  paddingY: "6",
});

const inner = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  color: "muted",
  fontSize: "0.82rem",
});

const left = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "4",
  rowGap: "1",
});

const name = css({
  color: "ink",
  fontWeight: 600,
});

const tech = css({
  fontFamily: "mono",
  fontSize: "0.64rem",
  letterSpacing: "0.04em",
  color: "muted",
});

const link = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  fontWeight: 500,
  color: "inkSoft",
  transition: "color 0.2s ease",
  _hover: { color: "accentDeep" },
});

export function Footer() {
  return (
    <footer className={footer}>
      <div className={cx(container, inner)}>
        <div className={left}>
          <span className={name}>© 2026 Oluwaseyifunmi Adesola Gabriel</span>
          <span className={tech}>Built with React, Vite &amp; Panda CSS</span>
        </div>
        <a href="#top" className={link}>
          Back to top
          <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
}
