import { css, cx } from "../../styled-system/css";
import type { Project } from "../data/projects";
import { useModalDialog } from "../hooks/useModalDialog";
import { ArrowUpRight, CloseIcon, GithubIcon } from "./Icons";
import { ProjectPreview } from "./ProjectPreview";

const dialog = css({
  margin: "auto",
  padding: 0,
  border: "none",
  background: "transparent",
  width: "min(880px, 94vw)",
  maxWidth: "none",
  maxHeight: "92vh",
  overflow: "visible",
  color: "ink",
});

const inner = css({
  display: "flex",
  flexDirection: "column",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "paperRaised",
  border: "1px solid",
  borderColor: "line",
  borderRadius: "26px",
  boxShadow: "lift",
});

const topBar = css({
  display: "flex",
  flexShrink: 0,
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "5",
  padding: { base: "5", md: "6" },
  paddingBottom: { base: "4", md: "5" },
  borderBottom: "1px solid",
  borderColor: "line",
});

const topMeta = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "2.5",
  marginBottom: "2.5",
});

const statusBase = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "1.5",
  paddingX: "2.5",
  paddingY: "1",
  borderRadius: "full",
  fontFamily: "mono",
  fontSize: "0.6rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
});

const statusShipped = css({
  background: "greenSoft",
  color: "#1f6646",
});

const statusProgress = css({
  background: "claySoft",
  color: "#954222",
});

const categoryLabel = css({
  fontFamily: "mono",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "muted",
});

const dialogTitle = css({
  textStyle: "sectionTitle",
  fontSize: { base: "1.8rem", md: "2.25rem" },
  margin: 0,
});

const closeButton = css({
  display: "grid",
  placeItems: "center",
  width: "40px",
  height: "40px",
  flexShrink: 0,
  borderRadius: "full",
  border: "1px solid",
  borderColor: "line",
  background: "paper",
  color: "ink",
  cursor: "pointer",
  transition: "background 0.2s ease, borderColor 0.2s ease",
  _hover: { background: "paperDim", borderColor: "lineStrong" },
});

const media = css({
  width: "100%",
  flexShrink: 0,
  aspectRatio: "16 / 10",
  overflow: "hidden",
  background: "#0f1116",
  borderBottom: "1px solid",
  borderColor: "line",
});

const body = css({
  flexShrink: 0,
  padding: { base: "5", md: "7" },
  display: "flex",
  flexDirection: "column",
  gap: "5",
});

const description = css({
  margin: 0,
  fontSize: { base: "0.96rem", md: "1.02rem" },
  lineHeight: 1.72,
  color: "inkSoft",
});

const groupTitle = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "muted",
  marginBottom: "3",
});

const highlights = css({
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gap: "2.5",
});

const highlightItem = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "2.5",
  fontSize: "0.92rem",
  lineHeight: 1.55,
  color: "inkSoft",
});

const highlightDot = css({
  width: "7px",
  height: "7px",
  marginTop: "0.48rem",
  borderRadius: "full",
  background: "accent",
  flexShrink: 0,
});

const tagRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "2",
});

const tag = css({
  paddingX: "3",
  paddingY: "1.5",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "line",
  background: "paper",
  fontSize: "0.76rem",
  fontWeight: 500,
  color: "inkSoft",
});

const footer = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  paddingTop: "5",
  borderTop: "1px solid",
  borderColor: "line",
});

const repoButton = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2.5",
  paddingX: "5",
  paddingY: "3",
  borderRadius: "full",
  background: "ink",
  color: "paper",
  fontSize: "0.88rem",
  fontWeight: 600,
  transition: "background 0.2s ease, transform 0.2s ease",
  _hover: { background: "accentDeep", transform: "translateY(-1px)" },
});

const previewNote = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  letterSpacing: "0.03em",
  color: "muted",
});

type ProjectDialogProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useModalDialog(Boolean(project), onClose);

  return (
    <dialog
      ref={dialogRef}
      className={dialog}
      aria-labelledby={project ? `project-dialog-${project.id}` : undefined}
      aria-label={project ? `${project.title} details` : "Project details"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <div className={inner}>
          <header className={topBar}>
            <div>
              <div className={topMeta}>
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
                <span className={categoryLabel}>{project.categoryLabel}</span>
              </div>
              <h2 id={`project-dialog-${project.id}`} className={dialogTitle}>
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              className={closeButton}
              aria-label="Close project details"
              onClick={onClose}
              autoFocus
            >
              <CloseIcon size={19} />
            </button>
          </header>

          <div className={media}>
            <ProjectPreview project={project} />
          </div>

          <div className={body}>
            <p className={description}>{project.description}</p>

            <div>
              <p className={groupTitle}>Highlights</p>
              <ul className={highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight} className={highlightItem}>
                    <span
                      className={highlightDot}
                      style={{ background: `var(--colors-${project.accent})` }}
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className={groupTitle}>Stack</p>
              <div className={tagRow}>
                {project.stack.map((item) => (
                  <span key={item} className={tag}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={footer}>
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={repoButton}
              >
                <GithubIcon size={17} />
                View source on GitHub
                <ArrowUpRight size={16} />
              </a>
              <span className={previewNote}>
                Animated preview · re-creation of the app UI
              </span>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
