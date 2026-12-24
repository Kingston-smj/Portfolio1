import { css } from "../../styled-system/css";
import type { Photo } from "../data/photos";
import { useModalDialog } from "../hooks/useModalDialog";
import { CloseIcon } from "./Icons";

const dialog = css({
  margin: "auto",
  padding: 0,
  border: "none",
  background: "transparent",
  width: "min(920px, 92vw)",
  maxWidth: "none",
  maxHeight: "92vh",
  overflow: "visible",
  color: "paper",
});

const inner = css({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  background: "night",
  border: "1px solid",
  borderColor: "nightLine",
  borderRadius: "22px",
  overflow: "hidden",
  boxShadow: "lift",
});

const closeButton = css({
  position: "absolute",
  top: "3",
  right: "3",
  zIndex: 2,
  display: "grid",
  placeItems: "center",
  width: "40px",
  height: "40px",
  borderRadius: "full",
  border: "1px solid",
  borderColor: "rgba(255, 255, 255, 0.22)",
  background: "rgba(15, 17, 21, 0.72)",
  color: "paper",
  cursor: "pointer",
  transition: "background 0.2s ease",
  _hover: { background: "rgba(15, 17, 21, 0.92)" },
});

const image = css({
  width: "100%",
  maxHeight: "76vh",
  objectFit: "contain",
  background: "#0e1014",
});

const captionBar = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "4",
  paddingX: "5",
  paddingY: "3",
  background: "nightRaised",
});

const captionText = css({
  fontSize: "0.88rem",
  color: "rgba(245, 242, 234, 0.86)",
});

const captionHint = css({
  fontFamily: "mono",
  fontSize: "0.6rem",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "nightMuted",
  flexShrink: 0,
});

type LightboxProps = {
  photo: Photo | null;
  onClose: () => void;
};

export function Lightbox({ photo, onClose }: LightboxProps) {
  const dialogRef = useModalDialog(Boolean(photo), onClose);

  return (
    <dialog
      ref={dialogRef}
      className={dialog}
      aria-label={photo ? `Photo: ${photo.caption}` : "Photo preview"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {photo && (
        <div className={inner}>
          <button
            type="button"
            className={closeButton}
            aria-label="Close photo preview"
            onClick={onClose}
            autoFocus
          >
            <CloseIcon size={18} />
          </button>
          <img src={photo.src} alt={photo.alt} className={image} />
          <div className={captionBar}>
            <span className={captionText}>{photo.caption}</span>
            <span className={captionHint}>Esc to close</span>
          </div>
        </div>
      )}
    </dialog>
  );
}
