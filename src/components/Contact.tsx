import { useState } from "react";
import { css, cx } from "../../styled-system/css";
import { container } from "../styles/layout";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

const contactSection = css({
  paddingTop: { base: "16", md: "24" },
  paddingBottom: { base: "10", md: "16" },
});

const panel = css({
  position: "relative",
  overflow: "hidden",
  borderRadius: { base: "24px", md: "34px" },
  background: "night",
  color: "cream",
  padding: { base: "7", sm: "9", md: "14" },
});

const panelGlow = css({
  position: "absolute",
  right: "-120px",
  top: "-140px",
  width: "460px",
  height: "460px",
  borderRadius: "50%",
  background: "rgba(90, 79, 196, 0.28)",
  filter: "blur(28px)",
  pointerEvents: "none",
});

const panelGrid = css({
  position: "relative",
  display: "grid",
  gridTemplateColumns: { base: "1fr", lg: "1.05fr 0.95fr" },
  gap: { base: "10", lg: "14" },
  alignItems: "start",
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
  maxWidth: "12ch",
});

const lead = css({
  margin: "6 0 0",
  color: "nightMuted",
  fontSize: { base: "0.98rem", md: "1.05rem" },
  lineHeight: 1.7,
  maxWidth: "34rem",
});

const actions = css({
  display: "flex",
  flexWrap: "wrap",
  gap: "3",
  marginTop: "8",
});

const copyButton = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2.5",
  paddingX: "5.5",
  paddingY: "3.5",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "cream",
  background: "cream",
  color: "night",
  fontSize: "0.9rem",
  fontWeight: 600,
  cursor: "pointer",
  transition: "transform 0.2s ease, background 0.2s ease",
  _hover: { transform: "translateY(-2px)", background: "white" },
});

const copyButtonDone = css({
  background: "#93dfb4",
  borderColor: "#93dfb4",
});

const mailButton = css({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2.5",
  paddingX: "5.5",
  paddingY: "3.5",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "rgba(245, 242, 234, 0.26)",
  background: "transparent",
  color: "cream",
  fontSize: "0.9rem",
  fontWeight: 600,
  transition: "borderColor 0.2s ease, transform 0.2s ease",
  _hover: {
    borderColor: "rgba(245, 242, 234, 0.65)",
    transform: "translateY(-2px)",
  },
});

const contactList = css({
  display: "grid",
  gap: "2",
});

const contactRow = css({
  display: "flex",
  alignItems: "center",
  gap: "3.5",
  padding: "3.5",
  borderRadius: "16px",
  border: "1px solid",
  borderColor: "nightLine",
  background: "rgba(255, 255, 255, 0.03)",
  color: "cream",
  transition: "background 0.2s ease, borderColor 0.2s ease",
  _hover: {
    background: "rgba(255, 255, 255, 0.07)",
    borderColor: "rgba(255, 255, 255, 0.22)",
  },
});

const contactRowStatic = css({
  _hover: {
    background: "rgba(255, 255, 255, 0.03)",
    borderColor: "nightLine",
  },
});

const iconBox = css({
  display: "grid",
  placeItems: "center",
  width: "40px",
  height: "40px",
  borderRadius: "12px",
  background: "nightSoft",
  color: "#d8d2ff",
  flexShrink: 0,
});

const rowText = css({
  display: "flex",
  flexDirection: "column",
  gap: "0.5",
  flex: 1,
  minWidth: 0,
});

const rowLabel = css({
  fontFamily: "mono",
  fontSize: "0.58rem",
  fontWeight: 600,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "nightMuted",
});

const rowValue = css({
  fontSize: "0.92rem",
  fontWeight: 500,
  color: "cream",
  overflowWrap: "anywhere",
});

const rowArrow = css({
  color: "nightMuted",
  flexShrink: 0,
});

const email = "adesolaog@gmail.com";

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path below.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand("copy");
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const succeeded = await copyToClipboard(email);
    if (succeeded) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className={contactSection}>
      <div className={container}>
        <div className={panel}>
          <div className={panelGlow} aria-hidden="true" />

          <div className={panelGrid}>
            <div>
              <p className={eyebrow}>
                <span className={eyebrowLine} aria-hidden="true" />
                04 / Contact
              </p>
              <h2 className={heading}>Have a problem worth solving?</h2>
              <p className={lead}>
                Whether it&apos;s backend systems, AI tooling, or a product
                you&apos;re shaping, I&apos;d love to hear about it. Send a
                message or reach out on LinkedIn — I&apos;m always happy to
                talk shop.
              </p>

              <div className={actions}>
                <button
                  type="button"
                  className={cx(copyButton, copied && copyButtonDone)}
                  onClick={handleCopy}
                >
                  {copied ? <CheckIcon size={17} /> : <CopyIcon size={17} />}
                  {copied ? "Email copied!" : "Copy email address"}
                </button>
                <a href={`mailto:${email}`} className={mailButton}>
                  <MailIcon size={17} />
                  Send an email
                </a>
              </div>
            </div>

            <div className={contactList}>
              <a href={`mailto:${email}`} className={contactRow}>
                <span className={iconBox} aria-hidden="true">
                  <MailIcon size={18} />
                </span>
                <span className={rowText}>
                  <span className={rowLabel}>Email</span>
                  <span className={rowValue}>{email}</span>
                </span>
                <ArrowUpRight size={16} className={rowArrow} />
              </a>

              <a href="tel:+2348080069243" className={contactRow}>
                <span className={iconBox} aria-hidden="true">
                  <PhoneIcon size={18} />
                </span>
                <span className={rowText}>
                  <span className={rowLabel}>Phone</span>
                  <span className={rowValue}>+234 808 006 9243</span>
                </span>
                <ArrowUpRight size={16} className={rowArrow} />
              </a>

              <a
                href="https://github.com/Kingston-smj"
                target="_blank"
                rel="noopener noreferrer"
                className={contactRow}
              >
                <span className={iconBox} aria-hidden="true">
                  <GithubIcon size={18} />
                </span>
                <span className={rowText}>
                  <span className={rowLabel}>GitHub</span>
                  <span className={rowValue}>Kingston-smj</span>
                </span>
                <ArrowUpRight size={16} className={rowArrow} />
              </a>

              <a
                href="https://www.linkedin.com/in/oluwaseyifunmi-adesola-247a652a7"
                target="_blank"
                rel="noopener noreferrer"
                className={contactRow}
              >
                <span className={iconBox} aria-hidden="true">
                  <LinkedinIcon size={18} />
                </span>
                <span className={rowText}>
                  <span className={rowLabel}>LinkedIn</span>
                  <span className={rowValue}>Oluwaseyifunmi Adesola</span>
                </span>
                <ArrowUpRight size={16} className={rowArrow} />
              </a>

              <div className={cx(contactRow, contactRowStatic)}>
                <span className={iconBox} aria-hidden="true">
                  <MapPinIcon size={18} />
                </span>
                <span className={rowText}>
                  <span className={rowLabel}>Location</span>
                  <span className={rowValue}>Lagos, Nigeria</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
