import { useEffect, useState } from "react";
import { css, cx } from "../../styled-system/css";
import type { Project } from "../data/projects";

const svgPreview = css({
  width: "100%",
  height: "100%",
  objectFit: "cover",
});

const slidesWrap = css({
  position: "relative",
  width: "100%",
  height: "100%",
  background: "#e9edf1",
});

const slideImage = css({
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  opacity: 0,
  transition: "opacity 0.55s ease",
});

const slideImageActive = css({
  opacity: 1,
});

function Slides({ slides }: { slides: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion || slides.length < 2) {
      setIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className={slidesWrap}>
      {slides.map((src, slideIndex) => (
        <img
          key={src}
          src={src}
          alt=""
          className={cx(slideImage, slideIndex === index && slideImageActive)}
          loading="lazy"
        />
      ))}
    </div>
  );
}

export function ProjectPreview({ project }: { project: Project }) {
  if (project.preview.type === "svg") {
    return (
      <img
        src={project.preview.src}
        alt=""
        className={svgPreview}
        loading="lazy"
      />
    );
  }

  return <Slides slides={project.preview.slides} />;
}
