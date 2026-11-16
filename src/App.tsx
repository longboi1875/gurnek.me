import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolio } from "./content";
import { autocompleteCommand, commandDefinitions, parseCommand, suggestCommand, type CommandResult, type ThemeName } from "./terminal";

type TerminalEntry = { id: number; command?: string; result: CommandResult };
type Phase = "cover" | "opening" | "console";
type ActivePanel = { kind: "project"; slug: string } | { kind: "experience" };

const quickCommands = ["about", "experience", "projects", "skills", "resume", "contact"];
const themeOrder: ThemeName[] = ["ivory", "carbon", "blueprint"];
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

const pad3 = (value: number) => String(value).padStart(3, "0");
const pad2 = (value: number) => String(value).padStart(2, "0");
const projectStatus = (project: (typeof portfolio.projects)[number]) => project.live ? "LIVE" : project.repository ? "SOURCE" : "INTERNAL";

function loadTheme(): ThemeName {
  const stored = localStorage.getItem("gurnek-theme") as ThemeName | null;
  return stored && themeOrder.includes(stored) ? stored : "carbon";
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Engineering assembly: drafting guides draw, a construction outline appears,
   misregistered plate layers converge and lock, the solid fill resolves, one
   ink sheen passes. The press then stays live — see REGISTRATION DRIFT in
   globals.css — on plates that hide behind the finished letterforms. */
function RegistrationName() {
  return <h1 className="cover-name" id="cover-title" aria-label="Gurnek Sandhu">
    {["GURNEK", "SANDHU"].map((word, wordIndex) => <span className={`reg-word reg-word-${wordIndex + 1}`} key={word}>
      <span className="reg-guide reg-guide-top" aria-hidden="true" />
      <span className="reg-guide reg-guide-base" aria-hidden="true" />
      <span className="reg-outline" aria-hidden="true">{word}</span>
      <span className="reg-ghost reg-ghost-a" aria-hidden="true">{word}</span>
      <span className="reg-ghost reg-ghost-b" aria-hidden="true">{word}</span>
      <span className="reg-grid" aria-hidden="true">{word}</span>
      <span className="reg-plate reg-plate-fill" aria-hidden="true">{word}</span>
      <span className="reg-plate reg-plate-line" aria-hidden="true">{word}</span>
      <span className="reg-base">{word}</span>
      <span className="reg-sheen" aria-hidden="true">{word}</span>
      <span className="reg-cut" aria-hidden="true" />
    </span>)}
  </h1>;
}

function Prompt({ index, command, onReopen }: { index: number; command?: string; onReopen?: () => void }) {
  return <div className="prompt-line">
    <span className="prompt-index" aria-hidden="true">{pad3(index)}</span>
    <span className="prompt-mark" aria-hidden="true">&gt;</span>
    {command && (onReopen
      ? <button type="button" className="prompt-command prompt-command--reopen" onClick={(event) => { event.stopPropagation(); onReopen(); }} aria-label={`Reopen ${command}`}>{command}</button>
      : <span className="prompt-command">{command}</span>)}
  </div>;
}

function Record({ title, code, children }: { title: string; code: string; children: ReactNode }) {
  return <section className="record">
    <header className="record-head">
      <span className="record-title">{title}</span>
      <span className="record-code">{code}</span>
    </header>
    <div className="record-body">{children}</div>
  </section>;
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return <div className="spec-row"><dt>{label}</dt><dd>{children}</dd></div>;
}

function LinkRow({ href, download, children }: { href: string; download?: string; children: ReactNode }) {
  if (download) return <a className="doc-link" href={href} download={download}>{children}<ArrowDownToLine size={12} aria-hidden="true" /></a>;
  return <a className="doc-link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={12} aria-hidden="true" /></a>;
}

function ProjectPane({ slug, closing, onClose }: { slug: string; closing: boolean; onClose: () => void }) {
  const index = portfolio.projects.findIndex((item) => item.slug === slug);
  const project = portfolio.projects[index];
  if (!project) return null;

  return <aside className={`project-pane ${closing ? "project-pane--closing" : ""}`} aria-label={`${project.name} project window`} onClick={(event) => event.stopPropagation()}>
    <header className="project-pane-head">
      <span>PROJECT WINDOW / P{pad2(index + 1)}</span>
      <button type="button" onClick={onClose} aria-label="Close project window">× CLOSE</button>
    </header>
    <div className="project-pane-scroll">
      <p className="project-pane-code">GS-586.P{pad2(index + 1)}{project.date ? ` / ${project.date}` : ""}</p>
      <h2>{project.name}</h2>
      {project.recognition && <p className="recognition">★ {project.recognition.toUpperCase()}</p>}
      <p className="project-pane-summary">{project.summary}</p>
      <dl className="spec-grid">
        <SpecRow label="STACK">{project.stack.join(" / ")}</SpecRow>
        <SpecRow label="STATUS">{projectStatus(project)}</SpecRow>
        {project.date && <SpecRow label="DATE">{project.date}</SpecRow>}
      </dl>
      <p className="record-copy">{project.detail}</p>
      <p className="mono-label project-pane-label">SELECTED FUNCTIONS</p>
      <ul className="record-list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      {(project.repository || project.live) && <div className="link-row">{project.repository && <LinkRow href={project.repository}>source code</LinkRow>}{project.live && <LinkRow href={project.live}>live project</LinkRow>}</div>}
    </div>
  </aside>;
}

function ExperiencePane({ closing, onClose }: { closing: boolean; onClose: () => void }) {
  return <aside className={`project-pane experience-pane ${closing ? "project-pane--closing" : ""}`} aria-label="Experience window" onClick={(event) => event.stopPropagation()}>
    <header className="project-pane-head">
      <span>EXPERIENCE WINDOW / E01-E{pad2(portfolio.experience.length)}</span>
      <button type="button" onClick={onClose} aria-label="Close experience window">× CLOSE</button>
    </header>
    <div className="project-pane-scroll">
      <p className="project-pane-code">GS-586 / VERIFIED WORK RECORDS</p>
      <h2>Experience</h2>
      <div className="experience-pane-records">
        {portfolio.experience.map((role, index) => <article className="work-record" key={`${role.company}-${role.title}`}>
          <header className="work-head"><span className="mono-label">WORK RECORD / E{pad2(index + 1)}</span><time>{role.period.toUpperCase()}</time></header>
          <h3 className="work-role-title">{role.title}</h3>
          <p className="work-company-line">{role.company} · {role.location}</p>
          {role.previousTitle && <p className="work-progression"><span>{role.previousTitle}</span><time>{role.previousPeriod?.toUpperCase()}</time></p>}
          <p className="work-stack">{role.stack.join(" / ").toUpperCase()}</p>
          <dl className="work-metrics">{role.metrics.map((metric) => <div key={metric.label}><dt>{metric.value}</dt><dd>{metric.label}</dd></div>)}</dl>
          <p className="mono-label work-selected">RÉSUMÉ DETAILS</p>
          <ul className="record-list">{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </article>)}
      </div>
    </div>
  </aside>;
}

function ResultView({ result, history, onCommand }: { result: CommandResult; history: string[]; onCommand: (command: string) => void }) {
  switch (result.kind) {
    case "about":
      return <Record title="PROFILE" code="GS-586.001">
        <h2>Software Engineer</h2>
        <p className="profile-degree">Computer Science + Statistics<span>University of British Columbia</span></p>
        <p className="record-copy">{portfolio.intro}</p>
        <dl className="spec-grid spec-grid--open">
          <SpecRow label="CURRENTLY">SOFTWARE ENGINEER @ MASIV</SpecRow>
          <SpecRow label="PREVIOUSLY">PAYMENTS @ INTERAC</SpecRow>
          <SpecRow label="LOCATION">{portfolio.location.toUpperCase()}</SpecRow>
        </dl>
      </Record>;
    case "help":
      return <Record title="COMMAND INDEX" code={`${commandDefinitions.length} COMMANDS`}>
        <div className="help-grid">{commandDefinitions.map((command) => <button key={command.name} type="button" onClick={() => onCommand(command.name)}><code>{command.name}</code><span>{command.description}</span></button>)}</div>
        <p className="record-hint">TAB AUTOCOMPLETE · ↑/↓ HISTORY · CTRL+L CLEAR</p>
      </Record>;
    case "experience":
      return null;
    case "projects":
      return <Record title="PROJECT REGISTER" code={`${pad2(portfolio.projects.length)} ITEMS`}>
        <div className="register">{portfolio.projects.map((project, index) => <button key={project.slug} type="button" className="register-row" onClick={() => onCommand(`open ${project.slug}`)}>
          <span className="register-id">P{pad2(index + 1)}</span>
          <span className="register-main">
            <b>{project.name}</b>
            <em>{project.stack.slice(0, 3).join(" / ").toUpperCase()}</em>
            <small>{project.summary}</small>
          </span>
          <span className="register-side">
            <span className="register-status"><i className="mono-label">STATUS</i>{projectStatus(project)}</span>
            <span className="register-open">OPEN RECORD ↗</span>
          </span>
        </button>)}</div>
      </Record>;
    case "project":
      return null;
    case "skills":
      return <Record title="CAPABILITY INDEX" code="GS-586.S01">
        <div className="skills-list">{portfolio.skills.map((group) => <div key={group.label}><span>{group.label.toUpperCase()}</span><p>{group.items.join(" / ")}</p></div>)}</div>
      </Record>;
    case "resume":
      return <Record title="ATTACHED DOCUMENT" code="GS-586.R01">
        <h2>Résumé</h2>
        <p className="record-copy">Work history, projects, education, and contact, all on one page.</p>
        <dl className="spec-grid">
          <SpecRow label="FORMAT">PDF / 1 PAGE</SpecRow>
          <SpecRow label="REVISION">2026.11</SpecRow>
          <SpecRow label="STATUS">CURRENT</SpecRow>
        </dl>
        <div className="link-row"><LinkRow href={portfolio.resume}>open document</LinkRow><LinkRow href={portfolio.resume} download="Gurnek-Sandhu-Resume.pdf">download pdf</LinkRow></div>
      </Record>;
    case "contact":
      return <Record title="CONTACT" code="GS-586.C01">
        <p className="record-copy">Email is the fastest way to reach me. The code and the longer work history are below.</p>
        <div className="contact-links">
          <a href={`mailto:${portfolio.email}`}><Mail size={14} aria-hidden="true" /><span>{portfolio.email}</span><i className="mono-label">MAIL</i></a>
          <a href={portfolio.github} target="_blank" rel="noreferrer"><Github size={14} aria-hidden="true" /><span>github.com/longboi1875</span><i className="mono-label">CODE</i></a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} aria-hidden="true" /><span>linkedin.com/in/gurnek-sandhu</span><i className="mono-label">WORK</i></a>
        </div>
      </Record>;
    case "history":
      return <Record title="COMMAND LOG" code={`${history.length} ENTRIES`}>
        {history.length ? <ol className="history-list">{history.map((item, index) => <li key={`${item}-${index}`}><span>{pad3(index + 1)}</span>{item}</li>)}</ol> : <p className="record-copy">No history yet.</p>}
      </Record>;
    case "theme":
      return <p className="system-line">THEME SET: {result.argument?.toUpperCase()} / SAVED LOCALLY</p>;
    case "coffee":
      return <div className="system-line coffee"><pre>{"   ( (\n    ) )\n ........\n |      |]\n \\      /\n  `----'\n\nCOFFEE COMPILED SUCCESSFULLY."}</pre></div>;
    case "hire":
      return <p className="system-line">PERMISSION GRANTED. GREAT COMMAND. TRY <button type="button" className="sys-cmd" onClick={() => onCommand("contact")}>CONTACT</button> AND LET&apos;S TALK.</p>;
    case "error":
      return <div className="system-line error-line" role="alert">
        <p>{result.message}</p>
        {result.suggestion && <button type="button" className="err-suggestion" onClick={() => onCommand(result.suggestion!)}><span className="mono-label">SUGGESTED RECORD</span>{result.suggestion.toUpperCase()}</button>}
      </div>;
    default:
      return null;
  }
}

export default function App() {
  const [phase, setPhase] = useState<Phase>("cover");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [theme, setTheme] = useState<ThemeName>(loadTheme);
  const [secret, setSecret] = useState(false);
  const [promptDocked, setPromptDocked] = useState(false);
  const [activePanel, setActivePanel] = useState<ActivePanel | null>(null);
  const [panelClosing, setPanelClosing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const lastCommandRef = useRef<string | null>(null);
  const konamiRef = useRef<string[]>([]);
  const entered = phase === "console";

  const execute = useCallback((rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;
    const normalizedCommand = command.toLowerCase().replace(/\s+/g, " ");
    if (lastCommandRef.current === normalizedCommand) {
      setInput("");
      setHistoryIndex(-1);
      return;
    }
    lastCommandRef.current = normalizedCommand;
    const result = parseCommand(command);
    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);
    setInput("");
    if (result.kind === "clear") { setEntries([]); return; }
    if (result.kind === "exit") { lastCommandRef.current = null; setActivePanel(null); setPanelClosing(false); setPhase("cover"); setEntries([]); return; }
    if (result.kind === "theme") {
      const nextTheme = result.argument as ThemeName;
      setTheme(nextTheme);
      localStorage.setItem("gurnek-theme", nextTheme);
    }
    if (result.kind === "project" && result.argument) { setPanelClosing(false); setActivePanel({ kind: "project", slug: result.argument }); }
    if (result.kind === "experience") { setPanelClosing(false); setActivePanel({ kind: "experience" }); }
    idRef.current += 1;
    setEntries((current) => [...current, { id: idRef.current, command, result }]);
  }, []);

  const enterTerminal = useCallback(() => {
    if (phase !== "cover") return;
    if (prefersReducedMotion()) { setPhase("console"); return; }
    setPhase("opening");
    window.setTimeout(() => setPhase("console"), 640);
  }, [phase]);

  const closeConsole = useCallback(() => {
    lastCommandRef.current = null;
    setActivePanel(null);
    setPanelClosing(false);
    setPhase("cover");
    setEntries([]);
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (phase === "cover" && event.key === "Enter" && !event.defaultPrevented) enterTerminal();
      konamiRef.current = [...konamiRef.current, event.key].slice(-konami.length);
      if (konamiRef.current.join("|") === konami.join("|")) {
        setSecret(true);
        if (entered) execute("sudo hire gurnek");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enterTerminal, entered, execute, phase]);

  useEffect(() => { if (entered) window.setTimeout(() => inputRef.current?.focus(), 120); }, [entered]);
  useEffect(() => {
    const terminal = terminalRef.current;
    if (!terminal) return;
    terminal.scrollTop = terminal.scrollHeight;
    setPromptDocked(terminal.scrollHeight > terminal.clientHeight + 1);
  }, [activePanel, entries]);
  useEffect(() => {
    const terminal = terminalRef.current;
    if (!entered || !terminal) return;
    const measure = () => setPromptDocked(terminal.scrollHeight > terminal.clientHeight + 1);
    measure();
    window.addEventListener("resize", measure);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    if (observer) {
      observer.observe(terminal);
      const content = terminal.querySelector(".console-document");
      if (content) observer.observe(content);
    }
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [activePanel, entered]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = theme === "ivory" ? "#f1ede3" : theme === "blueprint" ? "#0f2d5f" : "#101113";
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", themeColor);
  }, [theme]);

  const closePanel = useCallback(() => {
    if (!activePanel || panelClosing) return;
    lastCommandRef.current = null;
    if (prefersReducedMotion()) { setActivePanel(null); return; }
    setPanelClosing(true);
    window.setTimeout(() => { setActivePanel(null); setPanelClosing(false); }, 360);
  }, [activePanel, panelClosing]);

  const reopenPanel = useCallback((result: CommandResult) => {
    setPanelClosing(false);
    if (result.kind === "project" && result.argument) setActivePanel({ kind: "project", slug: result.argument });
    if (result.kind === "experience") setActivePanel({ kind: "experience" });
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") { event.preventDefault(); execute(input); }
    if (event.key === "Tab") { event.preventDefault(); setInput(suggestCommand(input) ?? autocompleteCommand(input)); }
    if (event.key === "ArrowRight" && ghostRemainder && inputRef.current?.selectionStart === input.length) { event.preventDefault(); setInput(ghost!); }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      if (next >= 0) { setHistoryIndex(next); setInput(history[history.length - 1 - next]); }
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = historyIndex - 1;
      setHistoryIndex(next);
      setInput(next >= 0 ? history[history.length - 1 - next] : "");
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") { event.preventDefault(); lastCommandRef.current = null; setEntries([]); }
  };

  const currentTime = useMemo(() => new Intl.DateTimeFormat("en-CA", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()), []);
  const nextTheme = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
  const nextIndex = idRef.current + 1;
  const ghost = useMemo(() => suggestCommand(input), [input]);
  const ghostRemainder = ghost ? ghost.slice(input.trimStart().toLowerCase().length) : "";

  return <main className={`site-shell theme-${theme} ${secret ? "secret-mode" : ""}`}>
    {!entered ? <section className={`cover ${phase === "opening" ? "cover--opening" : ""}`} aria-labelledby="cover-title">
      <div className="cover-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="cover-meta">
        <span>GURNEK SANDHU / PORTFOLIO</span>
        <div className="cover-actions">
          <span>VANCOUVER, BC</span>
          <button
            type="button"
            onClick={() => { setTheme(nextTheme); localStorage.setItem("gurnek-theme", nextTheme); }}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              event.stopPropagation();
              enterTerminal();
            }}
            aria-label={`Current theme: ${theme}. Change theme.`}
          >◐ {theme}</button>
        </div>
      </header>
      <div className="cover-center">
        <p className="cover-kicker">software engineer</p>
        <RegistrationName />
        <div className="name-plate" aria-hidden="true"><span className="rule-ticks" /><span className="plate-code">GS · 586</span><span className="rule-ticks" /></div>
        <button className="cover-enter" type="button" onClick={enterTerminal}>enter console</button>
        <div className="enter-hint">
          <span>or press <kbd>Enter ↵</kbd></span>
          <a href={portfolio.resume} target="_blank" rel="noreferrer">résumé PDF <ArrowUpRight size={11} aria-hidden="true" /></a>
        </div>
      </div>
      <footer className="cover-meta"><span>49.2827° N / 123.1207° W</span><span>REV. 2026.09</span></footer>
    </section> : <section className="console" onClick={() => inputRef.current?.focus()}>
      <div className="console-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="console-head">
        <button type="button" className="head-id" onClick={(event) => { event.stopPropagation(); closeConsole(); }} aria-label="Close console and return to cover">
          <span className="brand-text console-brand">GURNEK SANDHU <em>/</em> CONSOLE</span>
          <span className="brand-close console-brand" aria-hidden="true">× CLOSE <em>/</em> COVER</span>
        </button>
        <div className="console-controls">
          <button type="button" onClick={(event) => { event.stopPropagation(); execute(`theme ${nextTheme}`); }} aria-label={`Current theme: ${theme}. Change theme.`}>◐ {theme}</button>
          <time>{currentTime}</time>
        </div>
      </header>
      <div className={`console-workspace ${activePanel ? "console-workspace--split" : ""} ${panelClosing ? "console-workspace--closing" : ""}`}>
        <div className="console-scroll" ref={terminalRef} role="log" aria-live="polite">
          <div className="console-inner console-document">
          <div className="console-intro">
            <p className="intro-name">{portfolio.name}</p>
            <p className="intro-id">{portfolio.role} · {portfolio.location}</p>
            <p className="intro-tag">Product focus.</p>
            <p className="intro-hint">Type a command, or press Tab to autocomplete.</p>
            <p className="intro-hint intro-hint--dim">New here? Start with <button type="button" onClick={() => execute("about")}>`about`</button>, then <button type="button" onClick={() => execute("experience")}>`experience`</button>, <button type="button" onClick={() => execute("projects")}>`projects`</button>, or <button type="button" onClick={() => execute("resume")}>`resume`</button>.</p>
          </div>
          {entries.map((entry) => <div className="terminal-entry" key={entry.id}>
            {entry.command && <Prompt
              index={entry.id}
              command={entry.command}
              onReopen={entry.result.kind === "project" || entry.result.kind === "experience" ? () => reopenPanel(entry.result) : undefined}
            />}
            <ResultView result={entry.result} history={history} onCommand={execute} />
          </div>)}
          <footer className={`console-foot ${promptDocked ? "console-foot--docked" : ""}`}>
          <div className="rail-meta"><span aria-hidden="true">GS-586 / CMD {pad3(nextIndex)}</span><span className="rail-hint" aria-hidden="true">TAB AUTOCOMPLETE · ↑ HISTORY · </span><button type="button" className="rail-exit" onClick={(event) => { event.stopPropagation(); closeConsole(); }}><span>EXIT</span> TO CLOSE</button></div>
          <form className="console-form" onSubmit={(event) => { event.preventDefault(); execute(input); }}>
            <label htmlFor="terminal-input" className="sr-only">Terminal command</label>
            <span className="rail-index" aria-hidden="true">{pad3(nextIndex)}</span>
            <span className="rail-mark" aria-hidden="true">&gt;</span>
            <div className="rail-input">
              <input id="terminal-input" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} autoComplete="off" autoCapitalize="none" spellCheck={false} aria-describedby="terminal-hint" />
              {ghostRemainder && <span className="rail-ghost" aria-hidden="true"><i>{input}</i>{ghostRemainder}</span>}
            </div>
            {ghostRemainder && <span className="rail-tab" aria-hidden="true">TAB ⇥</span>}
          </form>
          <p className="sr-only" id="terminal-hint">Type help for available commands. Press Tab to autocomplete.</p>
          <nav className="rail-nav" aria-label="Command shortcuts">{quickCommands.map((command, index) => <button type="button" key={command} aria-label={command} onClick={(event) => { event.stopPropagation(); execute(command); }}><span>{pad2(index + 1)}</span>{command}</button>)}</nav>
          </footer>
          </div>
        </div>
        {activePanel?.kind === "project" && <ProjectPane slug={activePanel.slug} closing={panelClosing} onClose={closePanel} />}
        {activePanel?.kind === "experience" && <ExperiencePane closing={panelClosing} onClose={closePanel} />}
      </div>
      <footer className="console-status" aria-hidden="true">
        <span>GS-586 / ACTIVE DOCUMENT</span>
        <span className="console-ready"><i /> SYSTEM READY</span>
        <span>49.2827° N / 123.1207° W · REV 2026.09</span>
      </footer>
    </section>}
  </main>;
}
