import { useState } from "react";
import { css, cx } from "../../styled-system/css";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "../data/projects";
import { container } from "../styles/layout";
import {
  ArrowUpRight,
  ExpandIcon,
  GithubIcon,
} from "./Icons";
import { ProjectDialog } from "./ProjectDialog";
import { ProjectPreview } from "./ProjectPreview";

const projectsSection = css({
  position: "relative",
  overflow: "hidden",
  background: "night",
  color: "cream",
  paddingY: { base: "16", md: "24" },
});

const darkGrid = css({
  position: "absolute",
  inset: 0,
  backgroundImage:
    "radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px)",
  backgroundSize: "26px 26px",
  maskImage: "linear-gradient(180deg, rgba(0,0,0,0.55), transparent 72%)",
  pointerEvents: "none",
});

const accentGlow = css({
  position: "absolute",
  left: "-160px",
  top: "120px",
  width: "460px",
  height: "460px",
  borderRadius: "50%",
  background: "rgba(90, 79, 196, 0.18)",
  filter: "blur(30px)",
  pointerEvents: "none",
});

const inner = css({
  position: "relative",
});

const header = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "1.05fr 0.8fr" },
  gap: { base: "4", md: "12" },
  alignItems: "end",
  marginBottom: { base: "8", md: "10" },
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
  color: "#a9adb8",
  marginBottom: "4",
});

const eyebrowLine = css({
  width: "26px",
  height: "1px",
  background: "rgba(245, 242, 234, 0.35)",
});

const heading = css({
  textStyle: "sectionTitle",
  margin: 0,
  color: "cream",
});

const headerNote = css({
  margin: 0,
  color: "nightMuted",
  fontSize: "0.96rem",
  lineHeight: 1.65,
  maxWidth: "28rem",
  justifySelf: { md: "end" },
});

const filters = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2",
  marginBottom: { base: "7", md: "9" },
});

const filterButton = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  paddingX: "4",
  paddingY: "2",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "nightLine",
  background: "transparent",
  color: "nightMuted",
  fontSize: "0.82rem",
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s ease, color 0.2s ease, borderColor 0.2s ease",
  _hover: { borderColor: "rgba(255, 255, 255, 0.28)", color: "cream" },
});

const filterButtonActive = css({
  background: "cream",
  borderColor: "cream",
  color: "night",
  fontWeight: 600,
  _hover: { background: "cream", borderColor: "cream", color: "night" },
});

const filterCount = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  opacity: 0.65,
});

const grid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", md: "repeat(2, minmax(0, 1fr))" },
  gap: { base: "5", md: "6" },
});

const card = css({
  display: "flex",
  flexDirection: "column",
  background: "nightRaised",
  border: "1px solid",
  borderColor: "nightLine",
  borderRadius: "24px",
  overflow: "hidden",
  transition: "transform 0.25s ease, borderColor 0.25s ease, boxShadow 0.25s ease",
  animation: "fadeUp 0.35s ease both",
  _hover: {
    transform: "translateY(-5px)",
    borderColor: "rgba(255, 255, 255, 0.24)",
    boxShadow: "0 30px 60px -32px rgba(0, 0, 0, 0.75)",
  },
});

const previewButton = css({
  position: "relative",
  display: "block",
  width: "100%",
  aspectRatio: "16 / 10",
  padding: 0,
  border: 0,
  borderBottom: "1px solid",
  borderColor: "nightLine",
  background: "#0f1116",
  overflow: "hidden",
  cursor: "pointer",
  textAlign: "left",
});

const previewPill = css({
  position: "absolute",
  right: "3.5",
  bottom: "3.5",
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  paddingX: "2.5",
  paddingY: "1.5",
  borderRadius: "full",
  background: "rgba(15, 17, 21, 0.78)",
  backdropFilter: "blur(6px)",
  border: "1px solid",
  borderColor: "rgba(255, 255, 255, 0.16)",
  color: "cream",
  fontSize: "0.68rem",
  fontWeight: 600,
  letterSpacing: "0.02em",
});

const cardBody = css({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  gap: "3",
  padding: { base: "5", md: "6" },
});

const metaRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
});

const statusBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  paddingX: "2.5",
  paddingY: "1",
  borderRadius: "full",
  fontFamily: "mono",
  fontSize: "0.58rem",
  fontWeight: 600,
  letterSpacing: "0.09em",
  textTransform: "uppercase",
});

const statusShipped = css({
  background: "rgba(47, 138, 93, 0.2)",
  color: "#93dfb4",
});

const statusProgress = css({
  background: "rgba(189, 93, 57, 0.24)",
  color: "#f4b195",
});

const category = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
});

const accentText: Record<Project["accent"], string> = {
  accent: css({ color: "#b9b3ff" }),
  teal: css({ color: "#86dadd" }),
  clay: css({ color: "#f2ad8d" }),
  blue: css({ color: "#92c8f5" }),
};

const cardTitle = css({
  textStyle: "cardTitle",
  margin: 0,
  color: "cream",
  fontSize: "1.45rem",
});

const summary = css({
  margin: 0,
  color: "nightMuted",
  fontSize: "0.93rem",
  lineHeight: 1.62,
});

const tagRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "1.5",
  marginTop: "1",
});

const tag = css({
  paddingX: "2.5",
  paddingY: "1",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "nightLine",
  background: "nightSoft",
  color: "#cbd0da",
  fontSize: "0.72rem",
  fontWeight: 500,
});

const cardFooter = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
  flexWrap: "wrap",
  marginTop: "auto",
  paddingTop: "4",
});

const detailsButton = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  paddingX: "3.5",
  paddingY: "2",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "nightLine",
  background: "transparent",
  color: "cream",
  fontSize: "0.78rem",
  fontWeight: 500,
  cursor: "pointer",
  transition: "background 0.2s ease, borderColor 0.2s ease",
  _hover: { background: "nightSoft", borderColor: "rgba(255, 255, 255, 0.24)" },
});

const repoLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  color: "cream",
  fontSize: "0.78rem",
  fontWeight: 600,
  transition: "color 0.2s ease",
  _hover: { color: "#b9b3ff" },
});

const moreRow = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "4",
  marginTop: "10",
  paddingTop: "6",
  borderTop: "1px solid",
  borderColor: "nightLine",
});

const moreText = css({
  margin: 0,
  fontSize: "0.88rem",
  color: "nightMuted",
});

const moreLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  color: "cream",
  fontSize: "0.86rem",
  fontWeight: 600,
  transition: "color 0.2s ease",
  _hover: { color: "#b9b3ff" },
});

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>(
    "all",
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className={projectsSection}>
      <div className={darkGrid} aria-hidden="true" />
      <div className={accentGlow} aria-hidden="true" />

      <div className={cx(container, inner)}>
        <div className={header}>
          <div>
            <p className={eyebrow}>
              <span className={eyebrowLine} aria-hidden="true" />
              02 / Selected work
            </p>
            <h2 className={heading}>Projects built end-to-end.</h2>
          </div>
          <p className={headerNote}>
            From Linux desktop tools to backend services and mobile apps — a
            selection of things I&apos;ve designed, built, and shipped, plus a
            couple of projects still taking shape.
          </p>
        </div>

        <div
          className={filters}
          role="group"
          aria-label="Filter projects by category"
        >
          {projectFilters.map((filter) => {
            const count =
              filter.id === "all"
                ? projects.length
                : projects.filter((project) => project.category === filter.id)
                    .length;
            const isActive = activeFilter === filter.id;

            return (
              <button
                key={filter.id}
                type="button"
                className={cx(filterButton, isActive && filterButtonActive)}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
                <span className={filterCount}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className={grid}>
          {visibleProjects.map((project) => (
            <article key={project.id} className={card}>
              <button
                type="button"
                className={previewButton}
                aria-label={`Open preview of ${project.title}`}
                onClick={() => setSelectedProject(project)}
              >
                <ProjectPreview project={project} />
                <span className={previewPill}>
                  <ExpandIcon size={13} />
                  Preview
                </span>
              </button>

              <div className={cardBody}>
                <div className={metaRow}>
                  <span
                    className={cx(
                      statusBase,
                      project.status === "Shipped"
                        ? statusShipped
                        : statusProgress,
                    )}
                  >
                    {project.status}
                  </span>
                  <span
                    className={cx(category, accentText[project.accent])}
                  >
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className={cardTitle}>{project.title}</h3>
                <p className={summary}>{project.summary}</p>

                <div className={tagRow}>
                  {project.stack.map((item) => (
                    <span key={item} className={tag}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className={cardFooter}>
                  <button
                    type="button"
                    className={detailsButton}
                    onClick={() => setSelectedProject(project)}
                  >
                    <ExpandIcon size={13} />
                    Details
                  </button>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={repoLink}
                  >
                    <GithubIcon size={15} />
                    View code
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={moreRow}>
          <p className={moreText}>
            More experiments and work-in-progress live on GitHub.
          </p>
          <a
            href="https://github.com/Kingston-smj"
            target="_blank"
            rel="noopener noreferrer"
            className={moreLink}
          >
            Browse all repositories
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
