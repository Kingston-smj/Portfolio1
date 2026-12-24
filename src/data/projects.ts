const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export type ProjectCategory = "backend" | "ai" | "desktop" | "mobile";
export type ProjectAccent = "accent" | "teal" | "clay" | "blue";
export type ProjectStatus = "Shipped" | "In progress";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  accent: ProjectAccent;
  repo: string;
  preview:
    | { type: "svg"; src: string }
    | { type: "slides"; slides: string[] };
};

export const projects: Project[] = [
  {
    id: "clipit",
    title: "ClipIt",
    category: "desktop",
    categoryLabel: "Desktop",
    status: "Shipped",
    summary:
      "A Win+V-style clipboard manager for Ubuntu, built with Qt6 and C++ for Wayland.",
    description:
      "ClipIt brings a bounded, memory-conscious clipboard history to Linux with a tabbed dark popup. It monitors text and image entries, supports pinned snippets that survive restarts, and includes built-in pickers for emoji, kaomoji, and symbols — packaged for Ubuntu testers.",
    highlights: [
      "Bounded clipboard history with pinned entries that persist across restarts",
      "Tabbed popup with emoji, kaomoji, and symbol pickers plus duplicate prevention",
      "Self-healing global shortcut trigger and a clean Qt Model/View architecture",
    ],
    stack: ["C++", "Qt6", "Wayland", "Linux"],
    accent: "accent",
    repo: "https://github.com/Kingston-smj/ClipIt",
    preview: { type: "svg", src: asset("projects/clipit-animated.svg") },
  },
  {
    id: "taskdock",
    title: "Taskdock",
    category: "backend",
    categoryLabel: "Backend",
    status: "Shipped",
    summary:
      "Single-host build and test job runner in Go with a SQLite-backed queue.",
    description:
      "Taskdock runs named build and test jobs on one Linux machine. It keeps the queue in SQLite, limits concurrent work, retries failed attempts, and recovers interrupted jobs after a daemon restart. It ships with a CLI, a local HTTP API, bounded attempt logs, and Prometheus-format metrics.",
    highlights: [
      "SQLite queue with bounded concurrency, retries, and attempt logs",
      "Crash recovery for interrupted jobs after daemon restarts",
      "CLI, local HTTP API, and Prometheus-format metrics",
    ],
    stack: ["Go", "SQLite", "HTTP API", "Prometheus"],
    accent: "blue",
    repo: "https://github.com/Kingston-smj/Taskdock",
    preview: { type: "svg", src: asset("projects/taskdock-animated.svg") },
  },
  {
    id: "timetablegen",
    title: "TimeTableGen",
    category: "desktop",
    categoryLabel: "Desktop",
    status: "Shipped",
    summary:
      "PyQt6 desktop app that generates weekly school timetables from complex constraints.",
    description:
      "Built for FUTA Staff Secondary School, TimeTableGen creates curriculum-first weekly timetables for around 27 classes across junior and senior levels using a multi-pass constraint-satisfaction heuristic. A teacher-assignment pass then makes staffing-capacity gaps visible to administrators.",
    highlights: [
      "Four-pass heuristic: strict placement, constraint relaxation, local optimisation, and backtracking",
      "Handles double periods, co-taught subjects, and calculation-subject morning caps",
      "Sub-second generation plus a teacher-assignment pass that surfaces staffing gaps",
    ],
    stack: ["Python", "PyQt6", "Algorithms"],
    accent: "clay",
    repo: "https://github.com/Kingston-smj/TimeTableGen",
    preview: {
      type: "slides",
      slides: Array.from({ length: 8 }, (_, index) =>
        asset(`projects/timetablegen/${index + 1}.png`),
      ),
    },
  },
  {
    id: "see-my-speech",
    title: "See-My-Speech",
    category: "ai",
    categoryLabel: "AI",
    status: "Shipped",
    summary:
      "Whisper-powered audio transcription behind a responsive PyQt desktop interface.",
    description:
      "See-My-Speech is a desktop audio transcription application for Linux and Windows built on OpenAI Whisper and PyQt. Worker threads keep the interface responsive through long transcription jobs while results stream in with language detection and timestamps.",
    highlights: [
      "OpenAI Whisper transcription for Linux and Windows",
      "Worker threads keep the UI responsive during long jobs",
      "Detected-language labels, timestamps, TXT export, and copy-to-clipboard",
    ],
    stack: ["Python", "PyQt", "Whisper"],
    accent: "accent",
    repo: "https://github.com/Kingston-smj/See-My-Speech",
    preview: {
      type: "svg",
      src: asset("projects/see-my-speech-animated.svg"),
    },
  },
  {
    id: "writeit",
    title: "WriteIt",
    category: "ai",
    categoryLabel: "AI",
    status: "In progress",
    summary:
      "A local-first AI writing assistant for Ubuntu, powered by Rust, Tauri, and Ollama.",
    description:
      "WriteIt is an in-progress Grammarly-style companion for Linux that keeps everything on-device. The goal is real-time grammar and spelling help, tone and style feedback, and generative rewrites without sending text to the cloud — built with Rust, Tauri, and Ollama.",
    highlights: [
      "Local-first architecture built on Rust, Tauri, and Ollama",
      "Planned grammar, tone, style, and rewrite assistance",
      "Designed for system-wide assistance across Linux applications",
    ],
    stack: ["Rust", "Tauri", "Ollama", "Linux"],
    accent: "teal",
    repo: "https://github.com/Kingston-smj/WriteIt",
    preview: { type: "svg", src: asset("projects/writeit-animated.svg") },
  },
  {
    id: "sos-now",
    title: "SOS Now",
    category: "mobile",
    categoryLabel: "Mobile",
    status: "Shipped",
    summary:
      "Citizen incident reporting for Nigeria — a Flutter client backed by a Python API.",
    description:
      "SOS Now lets people report accidents, fights, riots, and other incidents with a category, description, place, coordinates, and a picture. Reports are stored immediately, can be browsed by signed-in users, and trigger alerts. It was built as a Bincom Academy assessment.",
    highlights: [
      "Flutter mobile app with Nigerian phone-number login and per-user report history",
      "Python FastAPI backend stores incident records, locations, and uploaded photos",
      "Browse nearby reports and receive alerts for new incidents",
    ],
    stack: ["Flutter", "Dart", "FastAPI", "SQLite"],
    accent: "clay",
    repo: "https://github.com/Kingston-smj/Sos-now",
    preview: { type: "svg", src: asset("projects/sos-now-animated.svg") },
  },
  {
    id: "colab",
    title: "CoLab",
    category: "mobile",
    categoryLabel: "Mobile",
    status: "In progress",
    summary:
      "A Flutter + Firebase study-group app for courses, group chat, and shared learning.",
    description:
      "CoLab is a study-group collaboration app built with Flutter and Firebase. It includes authentication, user profiles, course spaces, group chats, invites, and cloud functions — and is currently being polished.",
    highlights: [
      "Flutter client backed by Firebase Auth and Firestore",
      "Study-group chat, course records, invites, and member profiles",
      "Firebase Cloud Functions API with Rive animations",
    ],
    stack: ["Flutter", "Dart", "Firebase"],
    accent: "blue",
    repo: "https://github.com/Kingston-smj/CoLab",
    preview: { type: "svg", src: asset("projects/colab-animated.svg") },
  },
];

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI" },
  { id: "desktop", label: "Desktop" },
  { id: "mobile", label: "Mobile" },
];
