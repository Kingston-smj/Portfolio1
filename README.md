# Portfolio Website

Single-page personal portfolio for **Oluwaseyifunmi Adesola Gabriel** — Software
Engineer, AI Engineer, and Backend Developer building local-first AI and developer
tools for Linux.

Built with **React 19**, **Vite**, **TypeScript**, and **Panda CSS**. Content is
data-driven so projects and photos can be updated without touching layout code.

## Online

GitHub profile: <https://github.com/Kingston-smj/>

## Sections

- **Hero** — introduction, portrait, current focus, and toolkit strip.
- **About** — short bio, engineering toolkit cards, and a clickable field-photo
  gallery with a lightbox.
- **Selected work** — seven projects with category filters (`All`, `Backend`,
  `AI`, `Desktop`, `Mobile`), animated UI previews, and detail dialogs linking to
  each repository.
- **Experience** — TotalEnergies Marketing Nigeria internship and a "Now & next"
  card for work in progress.
- **Contact** — copy-email button plus email, phone, GitHub, LinkedIn, and location.

## Featured projects

- **ClipIt** — Qt6/C++ clipboard manager for Ubuntu with a Win+V-style history
  popup for Wayland, pinned entries, and emoji/kaomoji/symbol pickers.
- **Taskdock** — single-host build/test job runner in Go with a SQLite queue,
  retries, crash recovery, CLI, HTTP API, and Prometheus metrics.
- **TimeTableGen** — PyQt6 school timetable generator using a four-pass
  constraint-satisfaction heuristic for ~27 classes, plus teacher staffing checks.
- **See-My-Speech** — Whisper-powered desktop audio transcription behind a PyQt
  interface for Linux and Windows, with worker threads keeping the UI responsive.
- **WriteIt** — in-progress local-first AI writing assistant for Ubuntu built with
  Rust, Tauri, and Ollama.
- **SOS Now** — Flutter incident-reporting app for Nigeria backed by a Python
  FastAPI service, with phone-number auth, photo/location reports, and alerts.
- **CoLab** — Flutter + Firebase study-group app for courses, group chat, and
  shared learning.

## Tech stack

- React 19 + TypeScript
- Vite 7 (relative `base: "./"` so the build works from any subpath)
- Panda CSS 2 (PostCSS plugin + generated `styled-system/` helpers)
- `@fontsource-variable/instrument-sans` and
  `@fontsource-variable/jetbrains-mono`
- Animated SVG previews (CSS/SMIL) and a React crossfade slideshow for
  TimeTableGen's screenshots

## Repo structure

```
Portfolio1/
├── index.html                  # Vite entry document + metadata
├── panda.config.ts             # Panda CSS tokens, text styles, keyframes, global CSS
├── postcss.config.cjs          # Panda PostCSS plugin
├── vite.config.ts              # Vite + React config (base: "./")
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── photos/             # Portrait and field photos (data-driven)
│       └── projects/           # Animated SVG previews + TimeTableGen slides
├── src/
│   ├── main.tsx                # React entry (fonts + global CSS)
│   ├── App.tsx                 # Page composition
│   ├── index.css               # Layer declaration + dialog/reduced-motion rules
│   ├── components/             # Header, Hero, About, Projects, Experience, Contact, Footer
│   ├── data/
│   │   ├── projects.ts         # Project metadata, filters, preview references
│   │   └── photos.ts           # Photo list, portrait + field-photo selection
│   ├── hooks/useModalDialog.ts
│   └── styles/layout.ts        # Shared container/eyebrow helpers
└── README.md
```

## Running locally

Requires Node.js 20+ (tested on Node 24).

```sh
git clone https://github.com/Kingston-smj/Portfolio1.git
cd Portfolio1
npm install
npm run dev
```

Vite serves the site at <http://localhost:5173>. Panda's codegen runs automatically
before `dev`, `build`, and `typecheck`.

## Build + preview

```sh
npm run build      # panda codegen -> tsc --noEmit -> vite build
npm run preview    # serve dist/ locally
```

The production output is written to `dist/`.

## Editing content

- **Projects:** edit `src/data/projects.ts` to change copy, stack tags, categories,
  status, repo links, or preview assets. Add a project by appending an entry.
- **Photos:** edit `src/data/photos.ts`. The first match with `id: "portrait"` is
  used in the hero; all other entries appear in the About gallery. Removing a
  photo from the array removes it from the site.
- **Preview assets:** SVG previews live in `public/assets/projects/`. TimeTableGen
  uses the PNG slides in `public/assets/projects/timetablegen/`.
- **Theme:** colors, fonts, radii, shadows, text styles, keyframes, and global
  styles live in `panda.config.ts`; run `npm run dev` or `npm run build` to
  regenerate `styled-system/`.

## Hosting

`npm run build` produces a static `dist/` folder that can be deployed to Vercel,
Netlify, GitHub Pages, or any static host. The build uses `base: "./"`, so assets
resolve relative to `index.html` even when the site is served from a subpath.
