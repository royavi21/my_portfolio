# Avijit Roy — Portfolio v3 (Ink & Retro)

Click [here to visit](https://avijitport.vercel.app/) — the portfolio

A modern, interactive terminal portfolio built with React + Vite + TypeScript + Tailwind CSS.
This version adds a **hand-drawn "Ink & Lines" theme by default**, keeps the original **Retro CRT**
theme as a switchable option, pulls in projects from [github.com/royavi21](https://github.com/royavi21),
and adds a manually maintained **BSc semester-results tracker** (3rd semester: **3.98 / 4.00** is included).

## ✨ Design highlights

- **Ink & Lines (default)** — warm paper + grid background, sketchy hand-drawn borders, hard offset
  shadows, handwritten headings (`Caveat`) and notes (`Kalam`), and doodled page annotations.
- **Retro CRT** — the original dark glassmorphism terminal with cyan/violet/green neon, scanlines,
  JetBrains Mono + Syne, and glowing traffic lights.
- **Theme switching** — click the ◐ button in the title bar, use the picker in the intro modal, or
  type `theme`, `theme ink`, `theme retro`. Your choice is saved in `localStorage` and applied
  before first paint (no flash).
- **Draggable terminal window** with macOS-style traffic lights (red = reset, yellow = minimize,
  green = maximize).
- **Projects hub** — 37 projects with category filters (Website / App / Game / Backend / Tool /
  Practice), tech badges, GitHub links and live demo links where available.
- **Adjustable semester results** — add, update, or remove any BSc semester manually in
  `src/assets/data/education.ts`; the CGPA is recalculated automatically on the next build.
- **Live command suggestions** — suggestions appear as soon as you start typing a command (or a
  `theme` value). Use ↑↓ to pick one, Tab to complete, or click it.
- **Animated blinking cursor**, command history (↑↓), Tab autocomplete, quick-command pills, and a
  live status bar.

## 🗂 Available commands

| Command | Description |
|---|---|
| `help` / `ls` | Show all commands |
| `about` | Who I am & my journey |
| `skills` | Tech stack by category |
| `projects` | Projects from GitHub + earlier work, with type filters |
| `experience` | Work history |
| `education` | Academic background & BSc semester results |
| `contact` | Social / contact links |
| `theme` | Toggle theme (`theme ink` / `theme retro`) |
| `clear` / `cls` | Clear the terminal |
| `exit` | Minimize window |

**Keyboard shortcuts:** ↑↓ select a suggestion while typing (or browse history when the input is
empty) · Tab autocomplete (also completes theme names) · Enter runs the command.

## 🎓 Updating semester results

Edit `src/assets/data/education.ts` directly (the portfolio only displays what is in this file):

```ts
semesters: [
  { semester: 1, gpa: 4.0 },
  { semester: 2, gpa: 4.0 },
  { semester: 3, gpa: 3.98 },
  // { semester: 4, gpa: 3.85 },
],
```

`credits` is optional on each entry — if every completed semester has credits, CGPA is
credit-weighted; otherwise it is the simple average. The 8 semester slots are driven by
`totalSemesters`.

## 🚀 Getting started

```bash
npm install
npm run dev       # development
npm run build     # production build → ./dist
npm run preview   # preview production build
```

## 📦 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or push to GitHub and connect via [vercel.com](https://vercel.com) — it auto-detects Vite.

## 📁 Project structure

```
src/
├── assets/data/
│   ├── projects.ts       # Projects (GitHub + earlier work), typed + categorized
│   ├── education.ts      # BSc programme, semester results, other education
│   ├── command.tsx       # Command metadata (help, quick pills, Tab completion)
│   └── commands.json     # Human-readable command reference
├── components/
│   ├── terminal/
│   │   ├── Head.tsx      # Title bar, traffic lights, theme switch, visual link
│   │   └── Body.tsx      # Terminal body + welcome banner + scroll
│   └── body/
│       ├── CmdInput.tsx      # Prompt, live suggestions, history, Tab autocomplete
│       ├── CmdOutput.tsx     # Rendered output history
│       └── CmdSuggestion.tsx # Quick-command pills
├── Context/
│   ├── Context.tsx       # Context + types (theme, outputs, window state)
│   └── ContextProvider.tsx
├── helpers/
│   ├── commands.tsx      # Command → JSX renderers + interactive components
│   └── runCommand.ts     # Runs a command line (clear/exit/theme side effects)
├── pages/
│   └── Home.tsx          # Layout, intro modal, drag, minimize, maximize, doodles
└── index.css             # Both themes: Ink & Lines (default) + Retro CRT overrides
```

## 🎨 Customising

- **Toggle / default theme** → theme is stored in `localStorage` (`avijit-theme`). The default
  (before any saved choice) is `ink` in `src/Context/ContextProvider.tsx`.
- **Add a project** → edit `src/assets/data/projects.ts` (pick a `type` so it appears in filters).
- **Update semester results** → edit `src/assets/data/education.ts` manually, then rebuild/redeploy.
- **Change ink colours** → edit the `:root` variables in `src/index.css`
  (`--accent`, `--accent-2`, `--accent-3`, `--ink`, `--bg`, …). Retro colours live in
  `:root[data-theme="retro"]`.
- **Add a command** → add metadata in `src/assets/data/command.tsx`, add a renderer in
  `src/helpers/commands.tsx`, and register it in `CheckCommandAndExecute`.
- **Update personal info** → edit the renderers in `src/helpers/commands.tsx`
  (`AboutCommand`, `ContactCommand`, `ExperienceCommand`, `SkillsCommand`).
