import { portfolio } from "./content";

export type ThemeName = "phosphor" | "amber" | "ice";
export type CommandKind =
  | "help"
  | "about"
  | "experience"
  | "projects"
  | "project"
  | "skills"
  | "resume"
  | "contact"
  | "history"
  | "clear"
  | "theme"
  | "coffee"
  | "hire"
  | "exit"
  | "error";

export type CommandResult = {
  kind: CommandKind;
  argument?: string;
  message?: string;
};

export type CommandDefinition = {
  name: string;
  aliases: string[];
  description: string;
};

export const commandDefinitions: CommandDefinition[] = [
  { name: "about", aliases: ["whoami"], description: "a quick introduction" },
  { name: "experience", aliases: ["work"], description: "where I've worked and what shipped" },
  { name: "projects", aliases: ["ls", "portfolio"], description: "list selected projects" },
  { name: "open", aliases: [], description: "open <project> for the full case study" },
  { name: "skills", aliases: ["stack"], description: "languages, systems, tools, and product skills" },
  { name: "resume", aliases: ["cv"], description: "open or download my résumé" },
  { name: "contact", aliases: ["email"], description: "ways to reach me" },
  { name: "history", aliases: [], description: "show command history" },
  { name: "theme", aliases: [], description: "theme <phosphor|amber|ice>" },
  { name: "clear", aliases: ["cls"], description: "clear the terminal" },
  { name: "exit", aliases: ["logout"], description: "return to the entry screen" },
  { name: "help", aliases: ["?"], description: "show available commands" },
];

const aliases = new Map(
  commandDefinitions.flatMap((command) => [
    [command.name, command.name] as [string, string],
    ...command.aliases.map((alias) => [alias, command.name] as [string, string]),
  ]),
);

const projectAliases = new Map<string, string>([
  ["calgary", "calgary"],
  ["dashboard", "calgary"],
  ["wildcan", "wildcan"],
  ["wildfire", "wildcan"],
  ["dungeon", "dungeon"],
  ["dungeonscholar", "dungeon"],
  ["wallet", "wallet"],
  ["wallet-service", "wallet"],
]);

export function parseCommand(rawInput: string): CommandResult {
  const input = rawInput.trim().toLowerCase().replace(/\s+/g, " ");
  if (!input) return { kind: "error", message: "Enter a command, or type `help`." };
  if (input === "sudo hire gurnek" || input === "hire gurnek") return { kind: "hire" };
  if (input === "coffee" || input === "brew coffee") return { kind: "coffee" };

  const [rawCommand, ...rest] = input.split(" ");
  const command = aliases.get(rawCommand);
  if (!command) return { kind: "error", message: unknownCommandMessage(rawCommand) };

  if (command === "open") {
    const slug = projectAliases.get(rest.join(" "));
    if (!slug) {
      return { kind: "error", message: "Usage: open <calgary|wildcan|dungeon|wallet>" };
    }
    return { kind: "project", argument: slug };
  }

  if (command === "theme") {
    const theme = rest[0] as ThemeName | undefined;
    if (!theme || !["phosphor", "amber", "ice"].includes(theme)) {
      return { kind: "error", message: "Usage: theme <phosphor|amber|ice>" };
    }
    return { kind: "theme", argument: theme };
  }

  return { kind: command as CommandKind };
}

export function autocompleteCommand(value: string): string {
  const normalized = value.trimStart().toLowerCase();
  const candidates = [
    ...commandDefinitions.flatMap((command) => [command.name, ...command.aliases]),
    ...portfolio.projects.map((project) => `open ${project.slug}`),
    "theme phosphor",
    "theme amber",
    "theme ice",
    "sudo hire gurnek",
    "coffee",
  ];
  const matches = candidates.filter((candidate) => candidate.startsWith(normalized));
  return matches.length === 1 ? matches[0] : value;
}

function unknownCommandMessage(input: string): string {
  const commands = commandDefinitions.flatMap((command) => [command.name, ...command.aliases]);
  const scored = commands
    .map((command) => ({ command, distance: levenshtein(input, command) }))
    .sort((a, b) => a.distance - b.distance);
  const suggestion = scored[0];
  return suggestion && suggestion.distance <= 3
    ? `Command not found: ${input}. Did you mean \`${suggestion.command}\`?`
    : `Command not found: ${input}. Type \`help\` for the command list.`;
}

function levenshtein(a: string, b: string): number {
  const matrix = Array.from({ length: b.length + 1 }, (_, row) => [row]);
  for (let column = 0; column <= a.length; column += 1) matrix[0][column] = column;
  for (let row = 1; row <= b.length; row += 1) {
    for (let column = 1; column <= a.length; column += 1) {
      matrix[row][column] = b[row - 1] === a[column - 1]
        ? matrix[row - 1][column - 1]
        : Math.min(matrix[row - 1][column - 1], matrix[row][column - 1], matrix[row - 1][column]) + 1;
    }
  }
  return matrix[b.length][a.length];
}
