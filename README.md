# 👨‍💻 Avijit Roy — Developer Portfolio
**[Explore the Live Portfolio →](https://avijitport.vercel.app/)**
<div align="center">

### A little corner of the internet where code meets creativity.

An interactive developer portfolio featuring a hand-drawn **Ink & Lines** aesthetic and a nostalgic **Retro CRT** terminal experience.

[![Portfolio](https://img.shields.io/badge/🌐_Visit_Portfolio-avijitport.vercel.app-0F172A?style=for-the-badge)](https://avijitport.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-royavi21-181717?style=for-the-badge&logo=github)](https://github.com/royavi21)

<div align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-4-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/License-Personal_Project-8B5CF6?style=flat-square" />
</div>

**Explore. Interact. Discover.**

</div>

---

## 📑 Table of Contents

- [✨ Overview](#-overview)
- [🎨 Design & Themes](#-design--themes)
- [🚀 Features](#-features)
- [⌨️ Available Commands](#️-available-commands)
- [🛠️ Tech Stack](#️-tech-stack)
- [⚡ Getting Started](#-getting-started)
- [📂 Project Structure](#-project-structure)
- [⚙️ Customization](#️-customization)
- [🎓 Academic Results](#-academic-results)
- [🌍 Deployment](#-deployment)
- [🤝 Connect With Me](#-connect-with-me)

---

## ✨ Overview

Welcome to my personal developer portfolio!

This project is more than a traditional portfolio website. It brings together a command-line-inspired interface, interactive elements, and two completely different visual experiences.

The portfolio introduces my background, technical skills, academic journey, experience, and development projects through an interactive terminal window.

It also integrates my GitHub projects into a dedicated projects hub, making it easier to explore what I've been building.

**The idea is simple:** turn a conventional portfolio into something a little more interactive, personal, and memorable.

<div align="center">

🌐 **[Explore the Live Portfolio →](https://avijitport.vercel.app/)**

</div>

## 🎨 Design & Themes

The portfolio features two distinct visual identities.

### 🖋️ Ink & Lines — Default Theme

A warm, paper-inspired interface with a hand-drawn personality.

- Soft paper textures and grid backgrounds.
- Sketch-style borders and decorative doodles.
- Hard-offset shadows for a handmade appearance.
- Handwritten typography using Caveat and Kalam.
- A clean, playful, and notebook-inspired aesthetic.

### 🖥️ Retro CRT — Alternative Theme

A nostalgic terminal experience inspired by classic CRT monitors.

- Dark glassmorphism interface.
- Cyan, violet, and green neon accents.
- Animated scanlines and glowing effects.
- JetBrains Mono and Syne typography.
- Classic terminal-inspired visual elements.

### 🔄 Theme Switching

Switch between both themes whenever you want.

You can change the theme using:

- The theme toggle in the terminal title bar.
- The theme selector in the introduction modal.
- Terminal commands: `theme`, `theme ink`, or `theme retro`.

Your preference is saved in `localStorage` and restored before the page renders to prevent theme flashing.

## 🚀 Features

| Feature | Description |
|---|---|
| 🖥️ Interactive Terminal | Explore the portfolio through terminal commands. |
| 🎨 Dual Themes | Switch between Ink & Lines and Retro CRT. |
| 🪟 Draggable Window | Move, minimize, maximize, and reset the terminal window. |
| 📁 Projects Hub | Explore 37 projects with category filters and technology badges. |
| 🔗 GitHub Integration | Discover projects with GitHub and available live demo links. |
| 💡 Live Suggestions | Get command suggestions while typing. |
| ⌨️ Autocomplete | Use Tab to complete available commands. |
| 📜 Command History | Navigate previous commands using arrow keys. |
| 🎓 Education Tracker | Display academic information and semester results. |
| 📊 Automatic CGPA | Calculate CGPA from manually maintained semester results. |
| ✨ Animated Cursor | Enjoy a blinking terminal cursor and interactive feedback. |
| ⚡ Quick Commands | Access frequently used commands through clickable shortcuts. |
| 💾 Theme Persistence | Remember your preferred theme between visits. |

## ⌨️ Available Commands

The portfolio uses a simple terminal command system.

| Command | Description |
|---|---|
| `help` | Display all available commands. |
| `ls` | List available commands and sections. |
| `about` | Learn more about me and my journey. |
| `skills` | Explore my technical skills. |
| `projects` | Browse my development projects. |
| `experience` | View my work experience. |
| `education` | Explore my academic background and results. |
| `contact` | Find my social and contact links. |
| `theme` | Display or switch the current theme. |
| `theme ink` | Switch to Ink & Lines. |
| `theme retro` | Switch to Retro CRT. |
| `clear` / `cls` | Clear the terminal screen. |
| `exit` | Minimize the terminal window. |

### ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Enter` | Execute the current command. |
| `↑` / `↓` | Navigate suggestions or command history. |
| `Tab` | Autocomplete the current command. |
| `↑` / `↓` (empty input) | Browse command history. |

## 🛠️ Tech Stack

The project is built using modern frontend technologies.

| Technology | Purpose |
|---|---|
| [React](https://react.dev/) | Component-based user interface. |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe JavaScript development. |
| [Vite](https://vite.dev/) | Fast development server and build tooling. |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling. |
| [React Router](https://reactrouter.com/) | Client-side routing. |
| [React Helmet](https://github.com/nfl/react-helmet) | Document metadata management. |
| [ESLint](https://eslint.org/) | Code quality and linting. |

## ⚡ Getting Started

Want to run the project locally? Follow these steps.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (with npm).
- [Git](https://git-scm.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/royavi21/my_portfolio.git
```

### 2. Navigate to the Project

```bash
cd my_portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

### 5. Build for Production

```bash
npm run build
```

The optimized production files will be generated inside the `dist/` directory.

### 6. Preview the Production Build

```bash
npm run preview
```

### Additional Command

Run ESLint to check the code:

```bash
npm run lint
```

## 📂 Project Structure

A simplified overview of the main project directories:

```text
my_portfolio/
│
├── public/                  # Static public assets
│
├── src/
│   ├── assets/
│   │   └── data/
│   │       ├── projects.ts  # Project information
│   │       ├── education.ts # Education and semester results
│   │       ├── command.tsx  # Command metadata
│   │       └── commands.json
│   │
│   ├── components/
│   │   ├── terminal/
│   │   │   ├── Head.tsx     # Terminal title bar
│   │   │   └── Body.tsx     # Terminal interface
│   │   │
│   │   └── body/
│   │       ├── CmdInput.tsx
│   │       ├── CmdOutput.tsx
│   │       └── CmdSuggestion.tsx
│   │
│   ├── Context/
│   │   ├── Context.tsx
│   │   └── ContextProvider.tsx
│   │
│   ├── helpers/
│   │   ├── commands.tsx
│   │   └── runCommand.ts
│   │
│   ├── pages/
│   │   └── Home.tsx
│   │
│   └── index.css            # Application styles and themes
│
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## ⚙️ Customization

The portfolio is designed to be easy to maintain and personalize.

### Add or Update Projects

Edit:

```text
src/assets/data/projects.ts
```

Add your project information and select the appropriate category.

Available project categories include:

- Website
- App
- Game
- Backend
- Tool
- Practice

### Update Personal Information

Edit the relevant command renderers in:

```text
src/helpers/commands.tsx
```

You can update:

- About information.
- Technical skills.
- Contact links.
- Experience details.

### Customize Themes

Edit:

```text
src/index.css
```

The main theme variables are defined in `:root`, while Retro CRT overrides are defined under:

```css
:root[data-theme="retro"]
```

You can customize colors, backgrounds, shadows, and other visual properties.

### Change the Default Theme

Edit:

```text
src/Context/ContextProvider.tsx
```

The default theme is `ink`. The selected theme is also persisted in browser `localStorage` using the key `avijit-theme`.

### Add a New Terminal Command

To introduce a new command:

1. Register its metadata in `src/assets/data/command.tsx`.
2. Implement its renderer in `src/helpers/commands.tsx`.
3. Register its execution behavior in `CheckCommandAndExecute`.

## 🎓 Academic Results

The portfolio includes a manually maintained academic results tracker for my BSc programme.

To update semester results, edit:

```text
src/assets/data/education.ts
```

Example:

```typescript
semesters: [
  { semester: 1, gpa: 4.00 },
  { semester: 2, gpa: 4.00 },
  { semester: 3, gpa: 3.98 },
  // Add future semesters here
],
```

You can also provide credits for each semester:

```typescript
semesters: [
  { semester: 1, gpa: 4.00, credits: 18 },
  { semester: 2, gpa: 3.90, credits: 20 },
  { semester: 3, gpa: 3.98, credits: 19 },
],
```

**CGPA calculation:**
- If all completed semesters have credit information, the tracker calculates a credit-weighted CGPA.
- Otherwise, it uses the simple average of semester GPAs.
- The total number of semester slots is controlled by `totalSemesters`.

Remember to rebuild and redeploy after making changes.

## 🌍 Deployment

This project is deployed using [Vercel](https://vercel.com/).

You can deploy your own instance in two ways.

### Option 1: Vercel Dashboard

1. Push your repository to GitHub.
2. Sign in to Vercel.
3. Import your GitHub repository.
4. Allow Vercel to detect the Vite configuration.
5. Deploy your project.

### Option 2: Vercel CLI

Install the Vercel CLI:

```bash
npm install -g vercel
```

Deploy:

```bash
vercel --prod
```

---

## 🤝 Connect With Me

I'm always interested in learning, building projects, exploring new technologies, and connecting with fellow developers.

<div align="center">

### Avijit Roy

**Computer Science & Technology Student | Aspiring Software Developer**

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-0F172A?style=for-the-badge&logo=vercel)](https://avijitport.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow_Me-181717?style=for-the-badge&logo=github)](https://github.com/royavi21)

<br/>

*Built with curiosity, creativity, and a lot of code. ❤️*

**If you like this project, consider giving it a ⭐ on GitHub!**

</div>

---

<div align="center">

<sub>© Avijit Roy · Personal Developer Portfolio</sub>

</div>