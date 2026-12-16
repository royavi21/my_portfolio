export interface CommandMeta {
  cmd: string;
  desc: string;
  icon: string;
  /** Shown as a quick-command pill under the prompt. */
  quick?: boolean;
}

export const commands: CommandMeta[] = [
  { cmd: "about", desc: "Who I am & my journey", icon: "◈", quick: true },
  { cmd: "skills", desc: "Languages, frameworks & tools", icon: "✦", quick: true },
  { cmd: "projects", desc: "Things I've built (with filters)", icon: "◉", quick: true },
  { cmd: "experience", desc: "Where I've worked", icon: "◆", quick: true },
  { cmd: "education", desc: "Academic background & BSc semester results", icon: "✎", quick: true },
  { cmd: "contact", desc: "Get in touch", icon: "◎", quick: true },
  { cmd: "theme", desc: "Switch ink / retro (try `theme retro`)", icon: "◐", quick: true },
  { cmd: "help", desc: "Show all commands", icon: "?" },
  { cmd: "ls", desc: "Alias for help", icon: "$" },
  { cmd: "clear", desc: "Clear the terminal", icon: "✕", quick: true },
  { cmd: "exit", desc: "Minimize the window", icon: "⏻" },
];

export const quickCommands = commands.filter((c) => c.quick);

export default commands;
