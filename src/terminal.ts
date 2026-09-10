import { portfolio } from "./content";

export type ThemeName = "ivory" | "carbon" | "blueprint";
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
  suggestion?: string;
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
  { name: "skills", aliases: ["stack"], description: "languages, systems, and tools" },
  { name: "resume", aliases: ["cv"], description: "open or download my résumé" },
  { name: "contact", aliases: ["email"], description: "ways to reach me" },
  { name: "history", aliases: [], description: "show command history" },
  { name: "theme", aliases: [], description: "theme <ivory|carbon|blueprint>" },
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
  ...portfolio.projects.map((project) => [project.slug, project.slug] as [string, string]),
  ["drone", "skylink"],
  ["ground-control", "skylink"],
  ["ros2", "rover"],
  ["ros 2", "rover"],
  ["dashboard", "calgary"],
  ["wildfire", "wildcan"],
  ["dungeonscholar", "dungeon"],
  ["wallet-service", "wallet"],
  ["home", "home-ai"],
  ["h-o-m-e", "home-ai"],
  ["sumer", "sumer-singh"],
  ["mercedes", "mercedes-singh"],
  ["heimdall", "heimdall-athena"],
  ["athena", "heimdall-athena"],
  ["climate-prediction", "climate"],
  ["sentiment-analysis", "sentiment"],
  ["plagiarism-detector", "plagiarism"],
  ["deadwave-defense", "deadwave"],
]);

export function parseCommand(rawInput: string): CommandResult {
  const input = rawInput.trim().toLowerCase().replace(/\s+/g, " ");
  if (!input) return { kind: "error", message: "EMPTY COMMAND", suggestion: "help" };
  if (input === "sudo hire gurnek" || input === "hire gurnek") return { kind: "hire" };
  if (input === "coffee" || input === "brew coffee") return { kind: "coffee" };

  const [rawCommand, ...rest] = input.split(" ");
  const command = aliases.get(rawCommand);
  if (!command) return unknownCommand(rawCommand);

  if (command === "open") {
    const slug = projectAliases.get(rest.join(" "));
    if (!slug) {
      return { kind: "error", message: "USAGE: OPEN <PROJECT>. RUN `PROJECTS` TO VIEW THE REGISTER." };
    }
    return { kind: "project", argument: slug };
  }

  if (command === "theme") {
    const theme = rest[0] as ThemeName | undefined;
    if (!theme || !["ivory", "carbon", "blueprint"].includes(theme)) {
      return { kind: "error", message: "USAGE: THEME <IVORY | CARBON | BLUEPRINT>" };
    }
    return { kind: "theme", argument: theme };
  }

  return { kind: command as CommandKind };
}

const completionCandidates = () => [
  ...commandDefinitions.flatMap((command) => [command.name, ...command.aliases]),
  ...portfolio.projects.map((project) => `open ${project.slug}`),
  "theme ivory",
  "theme carbon",
  "theme blueprint",
  "sudo hire gurnek",
  "coffee",
];

export function autocompleteCommand(value: string): string {
  const normalized = value.trimStart().toLowerCase();
  const matches = completionCandidates().filter((candidate) => candidate.startsWith(normalized));
  return matches.length === 1 ? matches[0] : value;
}

/* Best inline (ghost) completion for the current input, Cursor-style. */
export function suggestCommand(value: string): string | null {
  const normalized = value.trimStart().toLowerCase();
  if (!normalized) return null;
  const match = completionCandidates().find((candidate) => candidate.startsWith(normalized) && candidate !== normalized);
  return match ?? null;
}

function unknownCommand(input: string): CommandResult {
  const commands = commandDefinitions.flatMap((command) => [command.name, ...command.aliases]);
  const scored = commands
    .map((command) => ({ command, distance: levenshtein(input, command) }))
    .sort((a, b) => a.distance - b.distance);
  const closest = scored[0];
  return closest && closest.distance <= 3
    ? { kind: "error", message: `UNKNOWN COMMAND "${input.toUpperCase()}"`, suggestion: closest.command }
    : { kind: "error", message: `UNKNOWN COMMAND "${input.toUpperCase()}". TYPE \`HELP\` FOR THE COMMAND INDEX.` };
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
