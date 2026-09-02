import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolio } from "./content";
import { autocompleteCommand, commandDefinitions, parseCommand, suggestCommand, type CommandResult, type ThemeName } from "./terminal";

type TerminalEntry = { id: number; command?: string; result: CommandResult };
type Phase = "cover" | "opening" | "console";

const quickCommands = ["about", "experience", "projects", "skills", "resume", "contact"];
const themeOrder: ThemeName[] = ["ivory", "carbon", "blueprint"];
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

const pad3 = (value: number) => String(value).padStart(3, "0");
const pad2 = (value: number) => String(value).padStart(2, "0");

function loadTheme(): ThemeName {
  const stored = localStorage.getItem("gurnek-theme") as ThemeName | null;
  return stored && themeOrder.includes(stored) ? stored : "ivory";
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* One-shot engineering assembly: drafting guides draw, a construction
   outline appears, misregistered plate layers converge and lock, the solid
   fill resolves, one ink sheen passes. Then fully static. */
function RegistrationName() {
  return <h1 className="cover-name" id="cover-title" aria-label="Gurnek Sandhu">
    {["GURNEK", "SANDHU"].map((word, wordIndex) => <span className={`reg-word reg-word-${wordIndex + 1}`} key={word}>
      <span className="reg-guide reg-guide-top" aria-hidden="true" />
      <span className="reg-guide reg-guide-base" aria-hidden="true" />
      <span className="reg-outline" aria-hidden="true">{word}</span>
      <span className="reg-ghost reg-ghost-a" aria-hidden="true">{word}</span>
      <span className="reg-ghost reg-ghost-b" aria-hidden="true">{word}</span>
      <span className="reg-base">{word}</span>
      <span className="reg-sheen" aria-hidden="true">{word}</span>
      <span className="reg-cut" aria-hidden="true" />
    </span>)}
  </h1>;
}

function Prompt({ index, command }: { index: number; command?: string }) {
  return <div className="prompt-line">
    <span className="prompt-index" aria-hidden="true">{pad3(index)}</span>
    <span className="prompt-mark" aria-hidden="true">&gt;</span>
    {command && <span className="prompt-command">{command}</span>}
  </div>;
}

function Record({ index, title, code, foot = true, children }: { index: number; title: string; code: string; foot?: boolean; children: ReactNode }) {
  return <section className="record">
    <header className="record-head">
      <span className="record-title">{title}</span>
      <span className="record-code">{code}</span>
    </header>
    <div className="record-body">{children}</div>
    {foot && <footer className="record-foot"><span>RECORD {pad3(index)}</span></footer>}
  </section>;
}

function SpecRow({ label, children }: { label: string; children: ReactNode }) {
  return <div className="spec-row"><dt>{label}</dt><dd>{children}</dd></div>;
}

function LinkRow({ href, download, children }: { href: string; download?: string; children: ReactNode }) {
  if (download) return <a className="doc-link" href={href} download={download}>{children}<ArrowDownToLine size={12} aria-hidden="true" /></a>;
  return <a className="doc-link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={12} aria-hidden="true" /></a>;
}

function ResultView({ entryId, result, history, onCommand }: { entryId: number; result: CommandResult; history: string[]; onCommand: (command: string) => void }) {
  switch (result.kind) {
    case "about":
      return <Record index={entryId} title="PROFILE" code="GS-586.001">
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
      return <Record index={entryId} title="COMMAND INDEX" code={`${commandDefinitions.length} COMMANDS`} foot={false}>
        <div className="help-grid">{commandDefinitions.map((command) => <button key={command.name} type="button" onClick={() => onCommand(command.name)}><code>{command.name}</code><span>{command.description}</span></button>)}</div>
        <p className="record-hint">TAB AUTOCOMPLETE · ↑/↓ HISTORY · CTRL+L CLEAR</p>
      </Record>;
    case "experience":
      return <Record index={entryId} title="WORK RECORDS" code={`GS-586.E01-E${pad2(portfolio.experience.length)}`}>
        {portfolio.experience.map((role, index) => <article className="work-record" key={`${role.company}-${role.title}`}>
          <header className="work-head"><span className="mono-label">WORK RECORD / E{pad2(index + 1)}</span><time>{role.period.toUpperCase()}</time></header>
          <h3 className="work-company">{role.company}</h3>
          <p className="work-role">{role.title} · {role.location}</p>
          <p className="work-stack">{role.stack.join(" / ").toUpperCase()}</p>
          <dl className="work-metrics">{role.metrics.map((metric) => <div key={metric.label}><dt>{metric.value}</dt><dd>{metric.label}</dd></div>)}</dl>
          <p className="mono-label work-selected">SELECTED WORK</p>
          <ul className="record-list">{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          <p className="work-code">GS-586.E{pad2(index + 1)}</p>
        </article>)}
        <p className="mono-label section-label">EDUCATION</p>
        {portfolio.education.map((item) => <div className="education-row" key={item.school}><span><b>{item.school}</b><small>{item.program}</small></span><time>{item.period.toUpperCase()}</time></div>)}
      </Record>;
    case "projects":
      return <Record index={entryId} title="PROJECT REGISTER" code={`${pad2(portfolio.projects.length)} ITEMS`}>
        <div className="register">{portfolio.projects.map((project, index) => <button key={project.slug} type="button" className="register-row" onClick={() => onCommand(`open ${project.slug}`)}>
          <span className="register-id">P{pad2(index + 1)}</span>
          <span className="register-main">
            <b>{project.name}</b>
            <em>{project.stack.slice(0, 3).join(" / ").toUpperCase()}</em>
            <small>{project.summary}</small>
          </span>
          <span className="register-side">
            <span className="register-status"><i className="mono-label">STATUS</i>{project.live ? "LIVE" : "SOURCE"}</span>
            <span className="register-open">OPEN RECORD ↗</span>
          </span>
        </button>)}</div>
      </Record>;
    case "project": {
      const index = portfolio.projects.findIndex((item) => item.slug === result.argument);
      const project = portfolio.projects[index];
      if (!project) return null;
      return <Record index={entryId} title={`PROJECT RECORD / P${pad2(index + 1)}`} code={`GS-586.P${pad2(index + 1)}`}>
        <h2>{project.name}</h2>
        {project.recognition && <p className="recognition">★ {project.recognition.toUpperCase()}</p>}
        <dl className="spec-grid">
          <SpecRow label="STACK">{project.stack.join(" / ")}</SpecRow>
          <SpecRow label="STATUS">{project.live ? "LIVE" : "SOURCE"}</SpecRow>
          <SpecRow label="YEAR">{project.date}</SpecRow>
        </dl>
        <p className="record-copy">{project.detail}</p>
        <ul className="record-list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        <div className="link-row"><LinkRow href={project.repository}>source code</LinkRow>{project.live && <LinkRow href={project.live}>live project</LinkRow>}</div>
      </Record>;
    }
    case "skills":
      return <Record index={entryId} title="CAPABILITY INDEX" code="GS-586.S01">
        <div className="skills-list">{portfolio.skills.map((group) => <div key={group.label}><span>{group.label.toUpperCase()}</span><p>{group.items.join(" / ")}</p></div>)}</div>
      </Record>;
    case "resume":
      return <Record index={entryId} title="ATTACHED DOCUMENT" code="GS-586.R01">
        <h2>Résumé</h2>
        <p className="record-copy">Work history, projects, education, and contact, all on one page.</p>
        <dl className="spec-grid">
          <SpecRow label="FORMAT">PDF / 1 PAGE</SpecRow>
          <SpecRow label="REVISION">2026.09</SpecRow>
          <SpecRow label="STATUS">CURRENT</SpecRow>
        </dl>
        <div className="link-row"><LinkRow href={portfolio.resume}>open document</LinkRow><LinkRow href={portfolio.resume} download="Gurnek-Sandhu-Resume.pdf">download pdf</LinkRow></div>
      </Record>;
    case "contact":
      return <Record index={entryId} title="CONTACT" code="GS-586.C01">
        <p className="record-copy">Email is the fastest way to reach me. The code and the longer work history are below.</p>
        <div className="contact-links">
          <a href={`mailto:${portfolio.email}`}><Mail size={14} aria-hidden="true" /><span>{portfolio.email}</span><i className="mono-label">MAIL</i></a>
          <a href={portfolio.github} target="_blank" rel="noreferrer"><Github size={14} aria-hidden="true" /><span>github.com/longboi1875</span><i className="mono-label">CODE</i></a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} aria-hidden="true" /><span>linkedin.com/in/gurnek-sandhu</span><i className="mono-label">WORK</i></a>
        </div>
      </Record>;
    case "history":
      return <Record index={entryId} title="COMMAND LOG" code={`${history.length} ENTRIES`} foot={false}>
        {history.length ? <ol className="history-list">{history.map((item, index) => <li key={`${item}-${index}`}><span>{pad3(index + 1)}</span>{item}</li>)}</ol> : <p className="record-copy">No history yet.</p>}
      </Record>;
    case "theme":
      return <p className="system-line"><span className="sys-tag">SYS / {pad3(entryId)}</span>THEME SET: {result.argument?.toUpperCase()} / SAVED LOCALLY</p>;
    case "coffee":
      return <div className="system-line coffee"><span className="sys-tag">SYS / {pad3(entryId)}</span><pre>{"   ( (\n    ) )\n ........\n |      |]\n \\      /\n  `----'\n\nCOFFEE COMPILED SUCCESSFULLY."}</pre></div>;
    case "hire":
      return <p className="system-line"><span className="sys-tag">SYS / {pad3(entryId)}</span>PERMISSION GRANTED. GREAT COMMAND. TRY <button type="button" className="sys-cmd" onClick={() => onCommand("contact")}>CONTACT</button> AND LET&apos;S TALK.</p>;
    case "error":
      return <div className="system-line error-line" role="alert">
        <p><span className="sys-tag err">ERR / {pad3(entryId)}</span>{result.message}</p>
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
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const konamiRef = useRef<string[]>([]);
  const entered = phase === "console";

  const execute = useCallback((rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;
    const result = parseCommand(command);
    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);
    setInput("");
    if (result.kind === "clear") { setEntries([]); return; }
    if (result.kind === "exit") { setPhase("cover"); setEntries([]); return; }
    if (result.kind === "theme") {
      const nextTheme = result.argument as ThemeName;
      setTheme(nextTheme);
      localStorage.setItem("gurnek-theme", nextTheme);
    }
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
  }, [entries]);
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
  }, [entered]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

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
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") { event.preventDefault(); setEntries([]); }
  };

  const currentTime = useMemo(() => new Intl.DateTimeFormat("en-CA", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date()), []);
  const nextTheme = themeOrder[(themeOrder.indexOf(theme) + 1) % themeOrder.length];
  const nextIndex = idRef.current + 1;
  const ghost = useMemo(() => suggestCommand(input), [input]);
  const ghostRemainder = ghost ? ghost.slice(input.trimStart().toLowerCase().length) : "";

  return <main className={`site-shell theme-${theme} ${secret ? "secret-mode" : ""}`}>
    {!entered ? <section className={`cover ${phase === "opening" ? "cover--opening" : ""}`} aria-labelledby="cover-title">
      <div className="cover-frame" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="cover-meta"><span>GURNEK SANDHU / PORTFOLIO</span><span>VANCOUVER, BC</span></header>
      <div className="cover-center">
        <p className="cover-kicker">software engineer</p>
        <RegistrationName />
        <div className="name-plate" aria-hidden="true"><span className="rule-ticks" /><span className="plate-code">GS · 586</span><span className="rule-ticks" /></div>
        <button className="cover-enter" type="button" onClick={enterTerminal}>enter console</button>
        <p className="enter-hint">or press <kbd>Enter ↵</kbd></p>
      </div>
      <footer className="cover-meta"><span>49.2827° N / 123.1207° W</span><span>REV. 2026.09</span></footer>
    </section> : <section className="console" onClick={() => inputRef.current?.focus()}>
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
      <div className="console-scroll" ref={terminalRef} role="log" aria-live="polite">
        <div className="console-inner console-document">
          <div className="console-intro">
            <p className="intro-name">{portfolio.name}</p>
            <p className="intro-id">{portfolio.role} · {portfolio.location}</p>
            <p className="intro-hint">Type a command, or press Tab to autocomplete.</p>
            <p className="intro-hint intro-hint--dim">New here? Start with <button type="button" onClick={() => execute("about")}>`about`</button>, then <button type="button" onClick={() => execute("experience")}>`experience`</button> or <button type="button" onClick={() => execute("projects")}>`projects`</button>.</p>
          </div>
          {entries.map((entry) => <div className="terminal-entry" key={entry.id}>
            {entry.command && <Prompt index={entry.id} command={entry.command} />}
            <ResultView entryId={entry.id} result={entry.result} history={history} onCommand={execute} />
          </div>)}
          <footer className={`console-foot ${promptDocked ? "console-foot--docked" : ""}`}>
          <div className="rail-meta" aria-hidden="true"><span>GS-586 / CMD {pad3(nextIndex)}</span><span className="rail-hint">TAB AUTOCOMPLETE · ↑ HISTORY · <code>EXIT</code> TO CLOSE</span></div>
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
    </section>}
  </main>;
}
