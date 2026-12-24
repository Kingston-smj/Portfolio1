import { useEffect, useState } from "react";
import { css, cx } from "../../styled-system/css";
import { CloseIcon, MenuIcon } from "./Icons";
import { container } from "../styles/layout";

const navItems = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

const headerStyle = css({
  position: "sticky",
  top: 0,
  zIndex: 50,
  background: "rgba(245, 242, 234, 0.86)",
  backdropFilter: "blur(14px)",
  borderBottom: "1px solid",
  borderColor: "line",
});

const navBar = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  height: "72px",
  gap: "6",
});

const brand = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "3",
  flexShrink: 0,
});

const brandMark = css({
  display: "grid",
  placeItems: "center",
  width: "38px",
  height: "38px",
  borderRadius: "12px",
  background: "ink",
  color: "paper",
  fontFamily: "mono",
  fontSize: "0.78rem",
  fontWeight: 700,
  letterSpacing: "-0.04em",
});

const brandText = css({
  display: "flex",
  flexDirection: "column",
  lineHeight: 1.15,
});

const brandName = css({
  fontSize: "0.95rem",
  fontWeight: 600,
  letterSpacing: "-0.01em",
});

const brandRole = css({
  fontFamily: "mono",
  fontSize: "0.6rem",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "muted",
  marginTop: "3px",
});

const desktopNav = css({
  display: { base: "none", md: "flex" },
  alignItems: "center",
  gap: "1",
});

const navLink = css({
  paddingX: "3.5",
  paddingY: "2",
  borderRadius: "full",
  fontSize: "0.9rem",
  fontWeight: 500,
  color: "inkSoft",
  transition: "background 0.2s ease, color 0.2s ease",
  _hover: { background: "rgba(21, 23, 28, 0.06)", color: "ink" },
});

const navLinkActive = css({
  background: "paperRaised",
  color: "ink",
  boxShadow: "0 1px 2px rgba(21, 23, 28, 0.08)",
});

const headerActions = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "3",
});

const cta = css({
  display: { base: "none", md: "inline-flex" },
  alignItems: "center",
  justifyContent: "center",
  gap: "2",
  paddingX: "4.5",
  paddingY: "2.5",
  borderRadius: "full",
  background: "ink",
  color: "paper",
  fontSize: "0.86rem",
  fontWeight: 600,
  transition: "transform 0.2s ease, background 0.2s ease",
  _hover: { background: "accentDeep", transform: "translateY(-1px)" },
});

const menuButton = css({
  display: { base: "inline-grid", md: "none" },
  placeItems: "center",
  width: "42px",
  height: "42px",
  borderRadius: "12px",
  border: "1px solid",
  borderColor: "line",
  background: "paperRaised",
  color: "ink",
  cursor: "pointer",
});

const mobilePanel = css({
  position: "absolute",
  top: "100%",
  left: 0,
  right: 0,
  display: { base: "block", md: "none" },
  background: "paperRaised",
  borderBottom: "1px solid",
  borderColor: "line",
  boxShadow: "0 24px 40px -28px rgba(21, 23, 28, 0.35)",
  paddingX: "5",
  paddingY: "4",
});

const mobileLinks = css({
  display: "grid",
  gap: "1",
});

const mobileLink = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingX: "3",
  paddingY: "3",
  borderRadius: "12px",
  fontSize: "1rem",
  fontWeight: 500,
  color: "inkSoft",
  _hover: { background: "paper", color: "ink" },
});

const mobileLinkActive = css({
  background: "accentSoft",
  color: "accentDeep",
});

const mobileCta = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "3",
  paddingY: "3",
  borderRadius: "12px",
  background: "ink",
  color: "paper",
  fontWeight: 600,
  fontSize: "0.95rem",
});

export function Header() {
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  return (
    <header className={headerStyle}>
      <div className={cx(container, navBar)}>
        <a
          href="#top"
          className={brand}
          aria-label="Oluwaseyifunmi Adesola Gabriel — back to top"
        >
          <span className={brandMark} aria-hidden="true">
            OA
          </span>
          <span className={brandText}>
            <span className={brandName}>Adesola Gabriel</span>
            <span className={brandRole}>Software Engineer</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className={desktopNav}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={cx(navLink, active === item.id && navLinkActive)}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={headerActions}>
          <a href="#contact" className={cta}>
            Let&apos;s talk
          </a>
          <button
            type="button"
            className={menuButton}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className={mobilePanel}>
          <nav aria-label="Mobile navigation" className={mobileLinks}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cx(mobileLink, active === item.id && mobileLinkActive)}
                aria-current={active === item.id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              href="#contact"
              className={mobileCta}
              onClick={() => setMenuOpen(false)}
            >
              Let&apos;s talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
