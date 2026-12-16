export type ProjectType =
  | "Website"
  | "App"
  | "Game"
  | "Backend"
  | "Tool"
  | "Practice";

export interface Project {
  name: string;
  description: string;
  id: string;
  githubLink: string;
  type: ProjectType;
  webLink?: string;
  technologies: { name: string }[];
}

const Projects: Project[] = [
  // ── Fresh from GitHub (github.com/royavi21) ────────────────────────────
  {
    name: "Age Calculator (PWA)",
    description:
      "Installable offline PWA that computes exact age, birthday countdowns, age comparison, planetary age, date add/subtract and work-experience totals. No account, no server — data stays on the device.",
    id: "age-calculator",
    githubLink: "https://github.com/royavi21/Age-Calculator",
    type: "Website",
    webLink: "https://age-calculator-avi.netlify.app",
    technologies: [
      { name: "TypeScript" },
      { name: "React" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "PWA" },
    ],
  },
  {
    name: "Pulse",
    description:
      "Clean, offline-first Android music player with a fast local library, real queue, synced lyrics, sleep timer and full equalizer. No accounts, no ads, no streaming.",
    id: "pulse",
    githubLink: "https://github.com/royavi21/Pulse",
    type: "App",
    technologies: [
      { name: "Kotlin" },
      { name: "Jetpack Compose" },
      { name: "Media3 / ExoPlayer" },
      { name: "Material 3" },
    ],
  },
  {
    name: "Bug Jump",
    description:
      "Enhanced vertical platformer built with Java Swing and AWT — jump higher, collect stars, ride moving platforms, use spring boosts and dodge crumbling ledges.",
    id: "bug-jump",
    githubLink: "https://github.com/royavi21/Bug-Jump",
    type: "Game",
    technologies: [
      { name: "Java" },
      { name: "Swing" },
      { name: "AWT" },
      { name: "Game Loop" },
    ],
  },
  {
    name: "TicTacToe (Java)",
    description:
      "Two-player Tic-Tac-Toe built with Java Swing and AWT, featuring a scoreboard, win highlighting and restart functionality.",
    id: "tictactoe-java",
    githubLink: "https://github.com/royavi21/TicTacToe",
    type: "Game",
    technologies: [{ name: "Java" }, { name: "Swing" }, { name: "AWT" }],
  },
  {
    name: "Flappy Bird (Java)",
    description:
      "A 2D Flappy Bird clone built with Java Swing and AWT — my 4th-semester software development course project.",
    id: "flappy-bird",
    githubLink: "https://github.com/royavi21/FlappyBird",
    type: "Game",
    technologies: [{ name: "Java" }, { name: "Swing" }, { name: "AWT" }],
  },
  {
    name: "CodeCraft",
    description:
      "All-in-one QR code and barcode generator with live previews, custom colors and sizes, error-correction levels, multiple barcode formats and PNG/SVG export.",
    id: "codecraft",
    githubLink: "https://github.com/royavi21/CodeCraft",
    type: "Website",
    webLink: "https://royavi21.github.io/CodeCraft/",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "QR / Barcode" },
    ],
  },
  {
    name: "url2markdown",
    description:
      "Next.js web app that turns any web page into clean Markdown using Mozilla Readability and Turndown, with live preview and syntax highlighting.",
    id: "url2markdown",
    githubLink: "https://github.com/royavi21/url2markdown",
    type: "Tool",
    technologies: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Tailwind CSS" },
      { name: "Readability" },
    ],
  },
  {
    name: "My Portfolio (this site)",
    description:
      "This very site — a themeable terminal portfolio with command history, autocomplete, draggable window, ink & retro themes and an editable semester-results tracker.",
    id: "my-portfolio-v3",
    githubLink: "https://github.com/royavi21/my_portfolio",
    type: "Website",
    webLink: "https://avijitport.vercel.app/",
    technologies: [
      { name: "React" },
      { name: "Vite" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    name: "Avijit Portfolio (Visual)",
    description:
      "The visual edition of my portfolio — hand-coded, animated and powered by Three.js particles with a custom cursor and scroll-reveal sections.",
    id: "avijit-portfolio-visual",
    githubLink: "https://github.com/royavi21/Avijit_Portfolio",
    type: "Website",
    webLink: "https://royavi21.github.io/Avijit_Portfolio/",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "Three.js" },
    ],
  },
  {
    name: "YT Video Downloader",
    description:
      "Modern desktop-style YouTube downloader powered by yt-dlp, with video/audio modes, quality selection, MP3 extraction and a local Python backend.",
    id: "yt-video-downloader",
    githubLink: "https://github.com/royavi21/yt-video-downloader",
    type: "Tool",
    technologies: [
      { name: "Python" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "yt-dlp" },
    ],
  },
  {
    name: "Password Strength Detector",
    description:
      "Browser tool that scores password strength in real time and explains how to make it stronger.",
    id: "password-strength-detector",
    githubLink:
      "https://github.com/royavi21/Password-Strength-Detector",
    type: "Tool",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "Snake Game",
    description:
      "Classic Snake game built with HTML, CSS and JavaScript — playable right in the browser.",
    id: "snake-game",
    githubLink: "https://github.com/royavi21/Snake_game",
    type: "Game",
    webLink: "https://royavi21.github.io/Snake_game/",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "To-Do List",
    description:
      "Responsive to-do web app to add, complete and delete daily tasks — simple, elegant and built with vanilla HTML, CSS and JavaScript.",
    id: "to-do-list",
    githubLink: "https://github.com/royavi21/to-do-list",
    type: "Website",
    webLink: "https://royavi21.github.io/to-do-list/",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "LocalStorage" },
    ],
  },
  {
    name: "Diploma CGPA Calculator",
    description:
      "CGPA calculator for diploma-in-engineering students across three regulation years — enter each semester's result and get your CGPA instantly.",
    id: "diploma-cgpa-calculator",
    githubLink: "https://github.com/royavi21/Diploma_CGPA_Calculator",
    type: "Website",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "H4CK Password",
    description:
      "Playful Python machine that gives you your password — a small CLI experiment in logic and misdirection.",
    id: "h4ck-password",
    githubLink: "https://github.com/royavi21/H4CK-Password",
    type: "Tool",
    technologies: [{ name: "Python" }, { name: "CLI" }],
  },
  {
    name: "Python A-Z",
    description:
      "My Python notebook — from the very basics to advanced topics, written while learning in public.",
    id: "python-a-z",
    githubLink: "https://github.com/royavi21/Python-A-Z",
    type: "Practice",
    technologies: [{ name: "Python" }],
  },
  {
    name: "LeetCode Problems",
    description:
      "A running collection of LeetCode solutions and notes, mostly in Python.",
    id: "leetcode-problems",
    githubLink: "https://github.com/royavi21/Leetcode_Problems",
    type: "Practice",
    technologies: [{ name: "Python" }, { name: "Algorithms" }],
  },
  {
    name: "Intro to Computer",
    description:
      "Course assignment covering algorithms, flowcharts and pseudocode — the fundamentals of problem solving.",
    id: "intro-to-com",
    githubLink: "https://github.com/royavi21/Intro-to-com",
    type: "Practice",
    technologies: [{ name: "C" }, { name: "Algorithms" }],
  },
  {
    name: "Dart Programs",
    description:
      "Dart practice programs from my Flutter learning sprint, with notes and examples.",
    id: "dart-programs",
    githubLink: "https://github.com/royavi21/Dart_Programs-",
    type: "Practice",
    technologies: [{ name: "Dart" }],
  },

  // ── Earlier featured projects ──────────────────────────────────────────
  {
    name: "Code Compiler",
    description:
      "Code compiler where you can write, compile and run code in C, C++, JavaScript, Java, Go and Python right from the browser.",
    id: "code-compiler",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    webLink: "https://github.com/royavi21?tab=repositories",
    technologies: [
      { name: "React" },
      { name: "Vite" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Express" },
      { name: "Node.js" },
    ],
  },
  {
    name: "Chess",
    description:
      "Real-time multiplayer chess — players can play with each other using a shared room link or code.",
    id: "chess",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Game",
    webLink: "https://github.com/royavi21?tab=repositories",
    technologies: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Express" },
      { name: "MongoDB" },
      { name: "Socket.io" },
      { name: "Firebase" },
    ],
  },
  {
    name: "Twitter Clone",
    description:
      "A clone of Twitter with many features — both frontend and backend included.",
    id: "twitter-clone",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    webLink: "https://github.com/royavi21?tab=repositories",
    technologies: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Express" },
      { name: "MongoDB" },
      { name: "Node.js" },
    ],
  },
  {
    name: "STUMS (College Hackathon)",
    description:
      "Tech Fest hackathon project: students and faculty manage student profiles, mess bills, fee payments and leave applications.",
    id: "stums-app",
    githubLink: "https://github.com/royavi21/stums_app",
    type: "App",
    technologies: [{ name: "Flutter" }, { name: "Razorpay" }],
  },
  {
    name: "STUMS Backend",
    description: "Backend for the STUMS college hackathon app.",
    id: "stums-backend",
    githubLink: "https://github.com/royavi21/stums-web-and-server",
    type: "Backend",
    technologies: [
      { name: "Next.js" },
      { name: "MongoDB" },
      { name: "Razorpay" },
    ],
  },
  {
    name: "Shore App",
    description: "Social media app built with Flutter.",
    id: "shore-app",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "App",
    technologies: [{ name: "Flutter" }],
  },
  {
    name: "Shore Backend",
    description: "Backend for the Shore social app.",
    id: "shore-backend",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Backend",
    technologies: [
      { name: "Next.js" },
      { name: "MongoDB" },
      { name: "Node.js" },
    ],
  },
  {
    name: "DTask App",
    description:
      "You can store your tasks and view them the way you like.",
    id: "dtask",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "App",
    technologies: [{ name: "Flutter" }],
  },
  {
    name: "Mtrace App",
    description:
      "Store your expenses category-wise. (Heroku free tier is down, so the backend is not always live.)",
    id: "mtrace-app",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "App",
    technologies: [{ name: "Flutter" }],
  },
  {
    name: "Poll3",
    description:
      "Polling app on Web3: create a poll, share the link, and people vote using a crypto wallet on Goerli Eth.",
    id: "poll3",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    technologies: [
      { name: "Solidity" },
      { name: "Hardhat" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "Gymnaism",
    description:
      "Internship test project with gym videos and courses, built with React, SST and AWS. (Backend pauses when AWS charges kick in.)",
    id: "gymnaism",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    technologies: [
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "React" },
      { name: "AWS" },
      { name: "SST" },
    ],
  },
  {
    name: "Hopl",
    description:
      "Two-service shopping platform where customers can shop from nearby stores — Flutter app plus Next.js storefront.",
    id: "hopl",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "App",
    technologies: [
      { name: "Dart" },
      { name: "JavaScript" },
      { name: "Flutter" },
      { name: "Tailwind CSS" },
      { name: "MongoDB" },
      { name: "Next.js" },
    ],
  },
  {
    name: "Arime",
    description: "Find and explore any anime with details in one place.",
    id: "arime",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    technologies: [
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "MongoDB" },
      { name: "Next.js" },
    ],
  },
  {
    name: "Mtrace (Web)",
    description:
      "Web version of my expense tracker — store spending category-wise.",
    id: "mtrace-web",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Website",
    technologies: [
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "React" },
      { name: "MongoDB" },
      { name: "Express" },
    ],
  },
  {
    name: "Ecommerce Backend",
    description:
      "Go and PostgreSQL e-commerce backend API built with Gin (originally a team repo).",
    id: "ecommerce-backend",
    githubLink: "https://github.com/royavi21/ecommerce-backend-go",
    type: "Backend",
    technologies: [
      { name: "Go" },
      { name: "Gin" },
      { name: "PostgreSQL" },
      { name: "Docker" },
    ],
  },
  {
    name: "Holio Backend",
    description:
      "Hotel management system backend built with Go, Gin and PostgreSQL (originally a team repo).",
    id: "holio-backend",
    githubLink: "https://github.com/royavi21/holio-go",
    type: "Backend",
    technologies: [
      { name: "Go" },
      { name: "Gin" },
      { name: "PostgreSQL" },
    ],
  },
  {
    name: "Tic Tac Toe (Web Starter)",
    description:
      "Browser Tic-Tac-Toe for two players on the same device — the starter version before my Java Swing remake.",
    id: "tictactoe-web",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Game",
    webLink: "https://github.com/royavi21?tab=repositories",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "Bingo (Starter)",
    description:
      "Browser Bingo for two players on the same device.",
    id: "bingo",
    githubLink: "https://github.com/royavi21?tab=repositories",
    type: "Game",
    webLink: "https://github.com/royavi21?tab=repositories",
    technologies: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
];

export default Projects;
