# Avijit Roy — Portfolio v2

A modern, interactive terminal-style portfolio built with React + Vite + TypeScript + Tailwind CSS.

## ✨ Design highlights

- **Glassmorphism** terminal window with `backdrop-filter` blur + cyan glow
- **Scanline CRT overlay** for retro depth
- **Radial gradient mesh** background (violet / cyan / green)
- **JetBrains Mono** for terminal content, **Syne** for section headings
- macOS-style **traffic lights** (red = reset, yellow = minimize, green = maximize)
- Animated **blinking cursor** with cyan glow
- **Micro-interactions** — project cards slide right, badges glow, pills lift on hover
- **Status bar** with live-pulsing dot

## 🗂 Available commands

| Command | Description |
|---|---|
| `help` | Show all commands |
| `about` | Who I am & my journey |
| `skills` | Tech stack by category |
| `projects` | 21 projects with tech tags + links |
| `experience` | Work history |
| `education` | Academic background |
| `contact` | All social/contact links |
| `clear` | Clear terminal |
| `exit` | Minimize window |

**Keyboard shortcuts:** ↑↓ arrow keys for history · Tab for autocomplete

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
│   ├── projects.ts       # All project data
│   └── commands.json     # Command list for autocomplete
├── components/
│   ├── terminal/
│   │   ├── Head.tsx      # Title bar + traffic lights
│   │   └── Body.tsx      # Terminal body + scroll
│   └── body/
│       ├── CmdInput.tsx  # Input line with history + Tab
│       ├── CmdOutput.tsx # Rendered output history
│       └── CmdSuggestion.tsx  # Quick-command pill row
├── Context/
│   ├── Context.tsx       # React context definition
│   └── ContextProvider.tsx
├── helpers/
│   └── commands.tsx      # All command → JSX renderers
├── pages/
│   └── Home.tsx          # Main layout + intro modal + dragging
└── index.css             # Full design system (CSS variables, animations)
```

## 🎨 Customising

**Add a project** → edit `src/assets/data/projects.ts`

**Change accent color** → edit `--accent-cyan` in `src/index.css`

**Add a command** → add a renderer function in `src/helpers/commands.tsx` and register it in `CheckCommandAndExecute`

**Update personal info** → edit the functions in `src/helpers/commands.tsx` (AboutCommand, ContactCommand, ExperienceCommand, EducationCommand)
