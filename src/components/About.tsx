import { useState } from "react";
import { css, cx } from "../../styled-system/css";
import { fieldPhotos, type Photo } from "../data/photos";
import { container, section } from "../styles/layout";
import { Lightbox } from "./Lightbox";

const aboutSection = css({
  position: "relative",
});

const header = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "1fr 0.85fr" },
  gap: { base: "4", md: "12" },
  alignItems: "end",
  marginBottom: { base: "10", md: "14" },
});

const headerLeft = css({
  minWidth: 0,
});

const eyebrow = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2.5",
  fontFamily: "mono",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "muted",
  marginBottom: "4",
});

const eyebrowLine = css({
  width: "26px",
  height: "1px",
  background: "lineStrong",
});

const heading = css({
  textStyle: "sectionTitle",
  margin: 0,
});

const headerNote = css({
  margin: 0,
  color: "muted",
  fontSize: "0.98rem",
  lineHeight: 1.65,
  maxWidth: "30rem",
  justifySelf: { md: "end" },
});

const grid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "0.96fr 1.04fr" },
  gap: { base: "12", lg: "14" },
  alignItems: "start",
});

const copy = css({
  display: "flex",
  flexDirection: "column",
  gap: "5",
});

const lead = css({
  margin: 0,
  fontSize: { base: "1.06rem", md: "1.2rem" },
  lineHeight: 1.6,
  color: "ink",
  fontWeight: 500,
  letterSpacing: "-0.01em",
});

const paragraph = css({
  margin: 0,
  color: "muted",
  fontSize: "0.98rem",
  lineHeight: 1.72,
});

const toolkit = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
  gap: "3",
  marginTop: "3",
});

const toolCard = css({
  padding: "4.5",
  borderRadius: "18px",
  border: "1px solid",
  borderColor: "line",
  background: "paperRaised",
  transition: "borderColor 0.2s ease, transform 0.2s ease",
  _hover: { borderColor: "lineStrong", transform: "translateY(-2px)" },
});

const toolTop = css({
  display: "flex",
  alignItems: "center",
  gap: "2.5",
  marginBottom: "2.5",
});

const toolDot = css({
  width: "8px",
  height: "8px",
  borderRadius: "full",
  flexShrink: 0,
});

const toolTitle = css({
  margin: 0,
  fontSize: "0.92rem",
  fontWeight: 600,
  letterSpacing: "-0.01em",
});

const toolText = css({
  margin: 0,
  fontSize: "0.84rem",
  lineHeight: 1.55,
  color: "muted",
});

const galleryWrap = css({
  minWidth: 0,
});

const galleryHeader = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  marginBottom: "4",
});

const galleryLabel = css({
  fontFamily: "mono",
  fontSize: "0.68rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "ink",
});

const galleryHint = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  letterSpacing: "0.04em",
  color: "muted",
});

const photoButton = css({
  position: "relative",
  display: "block",
  width: "100%",
  padding: 0,
  border: "1px solid",
  borderColor: "line",
  borderRadius: "18px",
  overflow: "hidden",
  background: "paperDim",
  cursor: "zoom-in",
  textAlign: "left",
  _hover: { "& img": { transform: "scale(1.035)" } },
});

const photoWide = css({
  aspectRatio: "16 / 9",
  marginBottom: "3",
});

const photoGrid = css({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: "3",
});

const photoSquare = css({
  aspectRatio: "1 / 1",
});

const photoSpan = css({
  gridColumn: "1 / -1",
  aspectRatio: "16 / 8",
});

const photoImg = css({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  transition: "transform 0.5s ease",
});

const photoCaption = css({
  position: "absolute",
  left: "3",
  bottom: "3",
  paddingX: "2.5",
  paddingY: "1.5",
  borderRadius: "full",
  background: "rgba(15, 17, 21, 0.74)",
  backdropFilter: "blur(6px)",
  color: "paper",
  fontSize: "0.72rem",
  fontWeight: 500,
  letterSpacing: "-0.005em",
});

const tools = [
  {
    title: "Backend & APIs",
    text: "Go, Python, SQLite, HTTP APIs, job queues, retries, and Prometheus metrics.",
    color: "var(--colors-blue)",
  },
  {
    title: "AI & local models",
    text: "Whisper transcription, Ollama-powered local LLMs, and offline-first tooling.",
    color: "var(--colors-accent)",
  },
  {
    title: "Desktop & mobile",
    text: "Qt6 / C++, PyQt6, Rust / Tauri, and Flutter / Dart products.",
    color: "var(--colors-clay)",
  },
  {
    title: "Systems & Linux",
    text: "Wayland, crash recovery, scheduling, constraint solvers, and clean architecture.",
    color: "var(--colors-teal)",
  },
];

export function About() {
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  const rooftop = fieldPhotos.find((photo) => photo.id === "rooftop")!;
  const switches = fieldPhotos.find((photo) => photo.id === "switches")!;
  const depot = fieldPhotos.find((photo) => photo.id === "depot")!;
  const presentation = fieldPhotos.find(
    (photo) => photo.id === "presentation",
  )!;

  return (
    <section id="about" className={cx(section, aboutSection)}>
      <div className={container}>
        <div className={header}>
          <div className={headerLeft}>
            <p className={eyebrow}>
              <span className={eyebrowLine} aria-hidden="true" />
              01 / About
            </p>
            <h2 className={heading}>Software with a systems mindset.</h2>
          </div>
          <p className={headerNote}>
            I like the parts of engineering where reliability matters — the
            queue that survives a crash, the UI that stays responsive, the AI
            that runs on your own machine.
          </p>
        </div>

        <div className={grid}>
          <div className={copy}>
            <p className={lead}>
              I care about software that stays predictable under pressure.
              Queues that recover after a daemon restart, timetables that
              respect real constraints, clipboards that don&apos;t leak memory,
              and local AI tools that keep your data on your device.
            </p>
            <p className={paragraph}>
              Most of my work lives close to the system: backend services,
              Linux desktop tooling, mobile apps, and AI-powered products. I
              studied the fundamentals through real projects — and I&apos;ve
              also spent time in the field, troubleshooting network cabinets
              and presenting progress during an IT internship at TotalEnergies.
            </p>

            <div className={toolkit}>
              {tools.map((tool) => (
                <div key={tool.title} className={toolCard}>
                  <div className={toolTop}>
                    <span
                      className={toolDot}
                      style={{ background: tool.color }}
                      aria-hidden="true"
                    />
                    <h3 className={toolTitle}>{tool.title}</h3>
                  </div>
                  <p className={toolText}>{tool.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={galleryWrap}>
            <div className={galleryHeader}>
              <span className={galleryLabel}>In the field</span>
              <span className={galleryHint}>Click a photo to enlarge</span>
            </div>

            <button
              type="button"
              className={cx(photoButton, photoWide)}
              onClick={() => setActivePhoto(rooftop)}
              aria-label={`Open photo: ${rooftop.caption}`}
            >
              <img
                src={rooftop.src}
                alt={rooftop.alt}
                className={photoImg}
                loading="lazy"
              />
              <span className={photoCaption}>{rooftop.caption}</span>
            </button>

            <div className={photoGrid}>
              {[switches, depot].map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  className={cx(photoButton, photoSquare)}
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`Open photo: ${photo.caption}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className={photoImg}
                    loading="lazy"
                  />
                  <span className={photoCaption}>{photo.caption}</span>
                </button>
              ))}
              <button
                type="button"
                className={cx(photoButton, photoSpan)}
                onClick={() => setActivePhoto(presentation)}
                aria-label={`Open photo: ${presentation.caption}`}
              >
                <img
                  src={presentation.src}
                  alt={presentation.alt}
                  className={photoImg}
                  loading="lazy"
                />
                <span className={photoCaption}>{presentation.caption}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <Lightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
