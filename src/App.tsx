import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { css } from "../styled-system/css";

const page = css({
  minHeight: "100vh",
  background: "paper",
  overflowX: "clip",
});

export function App() {
  return (
    <div className={page}>
      <a
        href="#main-content"
        className={css({
          position: "absolute",
          left: "-9999px",
          top: "3",
          zIndex: 100,
          paddingX: "4",
          paddingY: "2",
          borderRadius: "full",
          background: "ink",
          color: "paper",
          fontSize: "0.85rem",
          fontWeight: 600,
          _focus: { left: "4" },
        })}
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
