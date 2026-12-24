import { css, cx } from "../../styled-system/css";
import { container, section } from "../styles/layout";
import { ArrowUpRight, GithubIcon } from "./Icons";

const experienceSection = css({
  position: "relative",
});

const header = css({
  marginBottom: { base: "10", md: "14" },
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

const grid = css({
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "1.08fr 0.92fr" },
  gap: { base: "6", md: "8" },
  alignItems: "start",
});

const card = css({
  padding: { base: "5", md: "8" },
  borderRadius: "24px",
  border: "1px solid",
  borderColor: "line",
  background: "paperRaised",
  boxShadow: "card",
});

const roleTop = css({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "4",
});

const dateBadge = css({
  display: "inline-flex",
  alignItems: "center",
  paddingX: "3",
  paddingY: "1.5",
  borderRadius: "full",
  background: "claySoft",
  color: "#954222",
  fontFamily: "mono",
  fontSize: "0.62rem",
  fontWeight: 600,
  letterSpacing: "0.04em",
  whiteSpace: "nowrap",
});

const roleTitle = css({
  margin: 0,
  fontSize: { base: "1.25rem", md: "1.45rem" },
  fontWeight: 600,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
});

const company = css({
  margin: "2",
  fontSize: "0.98rem",
  fontWeight: 500,
  color: "inkSoft",
});

const meta = css({
  margin: 0,
  fontFamily: "mono",
  fontSize: "0.65rem",
  letterSpacing: "0.04em",
  color: "muted",
});

const divider = css({
  height: "1px",
  background: "line",
  marginY: "5",
});

const bulletList = css({
  listStyle: "none",
  margin: 0,
  padding: 0,
  display: "grid",
  gap: "3.5",
});

const bulletItem = css({
  display: "flex",
  alignItems: "flex-start",
  gap: "3",
  fontSize: "0.95rem",
  lineHeight: 1.65,
  color: "inkSoft",
});

const bulletDot = css({
  width: "7px",
  height: "7px",
  marginTop: "0.5rem",
  borderRadius: "full",
  background: "clay",
  flexShrink: 0,
});

const tagRow = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "2",
  marginTop: "5",
});

const tag = css({
  paddingX: "2.5",
  paddingY: "1",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "line",
  background: "paper",
  fontSize: "0.72rem",
  fontWeight: 500,
  color: "inkSoft",
});

const nowCard = css({
  padding: { base: "5", md: "8" },
  borderRadius: "24px",
  border: "1px solid",
  borderColor: "rgba(90, 79, 196, 0.18)",
  background: "accentSoft",
  color: "ink",
});

const nowEyebrow = css({
  fontFamily: "mono",
  fontSize: "0.62rem",
  fontWeight: 600,
  letterSpacing: "0.13em",
  textTransform: "uppercase",
  color: "accentDeep",
  marginBottom: "3",
});

const nowTitle = css({
  margin: 0,
  fontSize: { base: "1.25rem", md: "1.45rem" },
  fontWeight: 600,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
});

const nowList = css({
  listStyle: "none",
  margin: "5 0 0",
  padding: 0,
  display: "grid",
  gap: "3",
});

const nowItem = css({
  padding: "4",
  borderRadius: "16px",
  background: "rgba(253, 251, 247, 0.72)",
  border: "1px solid",
  borderColor: "rgba(90, 79, 196, 0.12)",
});

const nowItemTop = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "3",
});

const nowItemName = css({
  margin: 0,
  fontSize: "0.98rem",
  fontWeight: 600,
});

const nowItemStatus = css({
  fontFamily: "mono",
  fontSize: "0.58rem",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "accentDeep",
});

const nowItemText = css({
  margin: "1.5 0 0",
  fontSize: "0.86rem",
  lineHeight: 1.55,
  color: "inkSoft",
});

const nowNote = css({
  margin: "5 0 0",
  fontSize: "0.9rem",
  lineHeight: 1.65,
  color: "inkSoft",
});

const nowLink = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "2",
  marginTop: "6",
  paddingX: "4.5",
  paddingY: "2.5",
  borderRadius: "full",
  background: "ink",
  color: "paper",
  fontSize: "0.84rem",
  fontWeight: 600,
  transition: "background 0.2s ease, transform 0.2s ease",
  _hover: { background: "accentDeep", transform: "translateY(-1px)" },
});

const experienceBullets = [
  "Built an internal employee feedback application using Power Apps Canvas and Power Fx, with submission, history, and admin views.",
  "Added status tracking so administrators could mark feedback as pending, noted, in progress, or completed.",
  "Worked hands-on with depot IT systems and presented weekly progress to the team.",
];

export function Experience() {
  return (
    <section id="experience" className={cx(section, experienceSection)}>
      <div className={container}>
        <div className={header}>
          <p className={eyebrow}>
            <span className={eyebrowLine} aria-hidden="true" />
            03 / Experience
          </p>
          <h2 className={heading}>Where I&apos;ve worked.</h2>
        </div>

        <div className={grid}>
          <article className={card}>
            <div className={roleTop}>
              <div>
                <h3 className={roleTitle}>IT Department Intern</h3>
                <p className={company}>TotalEnergies Marketing Nigeria</p>
                <p className={meta}>Lagos, Nigeria · June – December 2025</p>
              </div>
              <span className={dateBadge}>Jun — Dec 2025</span>
            </div>

            <div className={divider} />

            <ul className={bulletList}>
              {experienceBullets.map((bullet) => (
                <li key={bullet} className={bulletItem}>
                  <span className={bulletDot} aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className={tagRow}>
              {["Power Apps", "Power Fx", "Internal tools", "IT operations"].map(
                (item) => (
                  <span key={item} className={tag}>
                    {item}
                  </span>
                ),
              )}
            </div>
          </article>

          <aside className={nowCard} aria-labelledby="now-title">
            <p className={nowEyebrow}>Now &amp; next</p>
            <h3 id="now-title" className={nowTitle}>
              Building in the open.
            </h3>

            <ul className={nowList}>
              <li className={nowItem}>
                <div className={nowItemTop}>
                  <p className={nowItemName}>WriteIt</p>
                  <span className={nowItemStatus}>In progress</span>
                </div>
                <p className={nowItemText}>
                  A local-first AI writing assistant for Ubuntu — Rust, Tauri,
                  and Ollama.
                </p>
              </li>
              <li className={nowItem}>
                <div className={nowItemTop}>
                  <p className={nowItemName}>CoLab</p>
                  <span className={nowItemStatus}>Polishing</span>
                </div>
                <p className={nowItemText}>
                  A Flutter + Firebase study-group app for chat, courses, and
                  shared learning.
                </p>
              </li>
            </ul>

            <p className={nowNote}>
              I have a couple of AI projects in the pipeline too — I&apos;ll
              share them as they take shape.
            </p>

            <a
              href="https://github.com/Kingston-smj"
              target="_blank"
              rel="noopener noreferrer"
              className={nowLink}
            >
              <GithubIcon size={16} />
              Follow along on GitHub
              <ArrowUpRight size={15} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
