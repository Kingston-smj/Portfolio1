import { css, cx } from "../../styled-system/css";
import { portraitPhoto } from "../data/photos";
import { container } from "../styles/layout";
import {
  ArrowDown,
  ArrowUpRight,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "./Icons";

const heroSection = css({
  position: "relative",
  overflow: "hidden",
  paddingTop: { base: "12", md: "20" },
  paddingBottom: { base: "0", md: "0" },
});

const dotGrid = css({
  position: "absolute",
  inset: 0,
  backgroundImage:
    "radial-gradient(rgba(21, 23, 28, 0.14) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
  maskImage: "linear-gradient(180deg, rgba(0,0,0,0.55), transparent 78%)",
  pointerEvents: "none",
});

const glow = css({
  position: "absolute",
  top: "-160px",
  right: "-120px",
  width: "520px",
  height: "520px",
  borderRadius: "50%",
  background: "rgba(90, 79, 196, 0.10)",
  filter: "blur(20px)",
  pointerEvents: "none",
});

const heroWrap = css({
  position: "relative",
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "1.12fr 0.88fr" },
  gap: { base: "14", lg: "12" },
  alignItems: "center",
  paddingBottom: { base: "14", md: "20" },
});

const heroCopy = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
});

const kicker = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2.5",
  paddingX: "3.5",
  paddingY: "2",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "line",
  background: "rgba(253, 251, 247, 0.78)",
  fontFamily: "mono",
  fontSize: "0.68rem",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "inkSoft",
  marginBottom: "6",
});

const pulseDot = css({
  position: "relative",
  width: "8px",
  height: "8px",
  borderRadius: "full",
  background: "green",
  flexShrink: 0,
  _before: {
    content: '""',
    position: "absolute",
    inset: 0,
    borderRadius: "full",
    background: "green",
    animation: "pulseRing 2.2s ease-out infinite",
  },
});

const headline = css({
  textStyle: "display",
  margin: 0,
  maxWidth: "13ch",
  color: "ink",
});

const headlineAccent = css({
  color: "accent",
});

const headlineTeal = css({
  color: "teal",
});

const intro = css({
  marginTop: "6",
  marginBottom: 0,
  maxWidth: "37rem",
  fontSize: { base: "1rem", md: "1.12rem" },
  lineHeight: 1.65,
  color: "inkSoft",
});

const introStrong = css({
  color: "ink",
  fontWeight: 600,
});

const ctaRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "3",
  marginTop: "8",
});

const primaryButton = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2.5",
  paddingX: "5.5",
  paddingY: "3.5",
  borderRadius: "full",
  background: "ink",
  color: "paper",
  fontSize: "0.93rem",
  fontWeight: 600,
  boxShadow: "0 12px 24px -16px rgba(21, 23, 28, 0.6)",
  transition: "transform 0.2s ease, background 0.2s ease",
  _hover: { background: "accentDeep", transform: "translateY(-2px)" },
});

const secondaryButton = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2.5",
  paddingX: "5.5",
  paddingY: "3.5",
  borderRadius: "full",
  background: "paperRaised",
  border: "1px solid",
  borderColor: "lineStrong",
  color: "ink",
  fontSize: "0.93rem",
  fontWeight: 600,
  transition: "transform 0.2s ease, borderColor 0.2s ease",
  _hover: { borderColor: "ink", transform: "translateY(-2px)" },
});

const socialRow = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "1",
  marginTop: "7",
});

const socialLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  paddingX: "3",
  paddingY: "2",
  borderRadius: "10px",
  color: "muted",
  fontSize: "0.86rem",
  fontWeight: 500,
  transition: "color 0.2s ease, background 0.2s ease",
  _hover: { color: "ink", background: "rgba(21, 23, 28, 0.05)" },
});

const visual = css({
  position: "relative",
  width: "100%",
  maxWidth: { base: "440px", lg: "460px" },
  marginX: { base: "auto", lg: "0" },
  paddingBottom: { base: "16", md: "10" },
});

const backdropOne = css({
  position: "absolute",
  top: "18px",
  left: "18px",
  right: "-14px",
  bottom: "36px",
  borderRadius: "34px",
  background: "accentSoft",
  border: "1px solid",
  borderColor: "rgba(90, 79, 196, 0.18)",
  transform: "rotate(3deg)",
});

const backdropTwo = css({
  position: "absolute",
  right: "14px",
  bottom: "0px",
  width: "42%",
  height: "42%",
  borderRadius: "28px",
  background: "tealSoft",
  border: "1px solid",
  borderColor: "rgba(31, 133, 137, 0.18)",
  transform: "rotate(-4deg)",
});

const portrait = css({
  position: "relative",
  zIndex: 1,
  margin: 0,
  aspectRatio: "4 / 5",
  borderRadius: "32px",
  overflow: "hidden",
  border: "1px solid",
  borderColor: "line",
  background: "paperDim",
  boxShadow: "lift",
});

const portraitImg = css({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "50% 22%",
});

const nowCard = css({
  position: "absolute",
  zIndex: 2,
  left: { base: "3", sm: "-6", md: "-8" },
  bottom: { base: "12", md: "14" },
  width: { base: "72%", sm: "240px" },
  padding: "4",
  borderRadius: "18px",
  background: "paperRaised",
  border: "1px solid",
  borderColor: "line",
  boxShadow: "lift",
  animation: "floatSlow 7s ease-in-out infinite",
});

const nowLabel = css({
  fontFamily: "mono",
  fontSize: "0.6rem",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "muted",
  display: "block",
  marginBottom: "2.5",
});

const nowList = css({
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gap: "2",
});

const nowItem = css({
  display: "flex",
  alignItems: "center",
  gap: "2.5",
  fontSize: "0.86rem",
  fontWeight: 600,
  color: "ink",
});

const nowDot = css({
  width: "7px",
  height: "7px",
  borderRadius: "full",
  flexShrink: 0,
});

const nowHint = css({
  marginTop: "2.5",
  fontSize: "0.78rem",
  lineHeight: 1.45,
  color: "muted",
});

const badgeCard = css({
  position: "absolute",
  zIndex: 2,
  top: { base: "4", sm: "5" },
  right: { base: "2", sm: "-4" },
  display: "flex",
  alignItems: "center",
  gap: "3",
  padding: "3",
  paddingRight: "4",
  borderRadius: "16px",
  background: "ink",
  color: "paper",
  boxShadow: "lift",
});

const badgeMark = css({
  display: "grid",
  placeItems: "center",
  width: "34px",
  height: "34px",
  borderRadius: "10px",
  background: "accent",
  color: "white",
  fontFamily: "mono",
  fontSize: "0.68rem",
  fontWeight: 700,
});

const badgeText = css({
  display: "flex",
  flexDirection: "column",
  lineHeight: 1.2,
});

const badgeTitle = css({
  fontSize: "0.82rem",
  fontWeight: 600,
});

const badgeSub = css({
  fontFamily: "mono",
  fontSize: "0.56rem",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "rgba(245, 242, 234, 0.7)",
  marginTop: "2px",
});

const techBand = css({
  position: "relative",
  borderTop: "1px solid",
  borderBottom: "1px solid",
  borderColor: "line",
  background: "rgba(253, 251, 247, 0.7)",
});

const techList = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: "5",
  rowGap: "2.5",
  paddingY: "4",
  fontFamily: "mono",
  fontSize: "0.68rem",
  fontWeight: 500,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "muted",
});

const techLabel = css({
  color: "ink",
  fontWeight: 700,
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
});

const techDot = css({
  width: "5px",
  height: "5px",
  borderRadius: "full",
  background: "clay",
});

const techItem = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "5",
  _before: {
    content: '"/"',
    color: "lineStrong",
    marginRight: "5",
  },
  _first: { _before: { content: '""', marginRight: "0" } },
});

const technologies = [
  "Go",
  "Python",
  "C++",
  "Rust",
  "Dart",
  "Qt6",
  "PyQt6",
  "Flutter",
  "SQLite",
  "Whisper",
  "Ollama",
  "Firebase",
  "Linux",
];

export function Hero() {
  return (
    <section id="top" className={heroSection} aria-labelledby="hero-title">
      <div className={dotGrid} aria-hidden="true" />
      <div className={glow} aria-hidden="true" />

      <div className={cx(container, heroWrap)}>
        <div className={heroCopy}>
          <p className={kicker}>
            <span className={pulseDot} aria-hidden="true" />
            Software Engineer · Lagos, Nigeria
          </p>

          <h1 id="hero-title" className={headline}>
            Software engineer building{" "}
            <span className={headlineAccent}>reliable systems</span> &amp;{" "}
            <span className={headlineTeal}>local-first AI</span>.
          </h1>

          <p className={intro}>
            I&apos;m{" "}
            <span className={introStrong}>Oluwaseyifunmi Adesola Gabriel</span>{" "}
            — a Software Engineer, AI Engineer and Backend Developer. I turn
            complex problems into dependable tools: Go job runners, PyQt
            desktop apps, Qt/C++ Linux utilities, Flutter products, and AI that
            runs on your machine.
          </p>

          <div className={ctaRow}>
            <a href="#projects" className={primaryButton}>
              Explore selected work
              <ArrowDown size={17} />
            </a>
            <a href="#contact" className={secondaryButton}>
              Get in touch
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className={socialRow}>
            <a
              href="https://github.com/Kingston-smj"
              target="_blank"
              rel="noopener noreferrer"
              className={socialLink}
            >
              <GithubIcon size={16} />
              GitHub
              <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.linkedin.com/in/oluwaseyifunmi-adesola-247a652a7"
              target="_blank"
              rel="noopener noreferrer"
              className={socialLink}
            >
              <LinkedinIcon size={16} />
              LinkedIn
              <ArrowUpRight size={13} />
            </a>
            <a href="mailto:adesolaog@gmail.com" className={socialLink}>
              <MailIcon size={16} />
              Email
            </a>
          </div>
        </div>

        <div className={visual}>
          <div className={backdropOne} aria-hidden="true" />
          <div className={backdropTwo} aria-hidden="true" />

          <figure className={portrait}>
            <img
              src={portraitPhoto.src}
              alt={portraitPhoto.alt}
              className={portraitImg}
              width={720}
              height={900}
            />
          </figure>

          <aside className={nowCard} aria-label="Currently building">
            <span className={nowLabel}>Currently building</span>
            <ul className={nowList}>
              <li className={nowItem}>
                <span
                  className={nowDot}
                  style={{ background: "var(--colors-teal)" }}
                  aria-hidden="true"
                />
                WriteIt
              </li>
              <li className={nowItem}>
                <span
                  className={nowDot}
                  style={{ background: "var(--colors-blue)" }}
                  aria-hidden="true"
                />
                CoLab
              </li>
            </ul>
            <p className={nowHint}>
              More AI projects in the pipeline — built in the open.
            </p>
          </aside>

          <div className={badgeCard} aria-hidden="true">
            <span className={badgeMark}>AI</span>
            <span className={badgeText}>
              <span className={badgeTitle}>AI × Backend</span>
              <span className={badgeSub}>Local-first · Linux-ready</span>
            </span>
          </div>
        </div>
      </div>

      <div className={techBand}>
        <div className={cx(container, techList)} aria-label="Technologies I work with">
          <span className={techLabel}>
            <span className={techDot} aria-hidden="true" />
            Toolkit
          </span>
          {technologies.map((tech) => (
            <span key={tech} className={techItem}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
