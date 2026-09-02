import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, Volume2, VolumeX } from "lucide-react";
import { portfolio } from "./content";
import { autocompleteCommand, commandDefinitions, parseCommand, type CommandResult, type ThemeName } from "./terminal";

type TerminalEntry = { id: number; command?: string; result: CommandResult };
const quickCommands = ["about", "experience", "projects", "skills", "resume", "contact"];
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function Prompt({ command }: { command?: string }) {
  return <div className="prompt-line" aria-hidden="true"><span className="prompt-user">gurnek@portfolio</span><span className="prompt-path">:~$</span>{command && <span className="prompt-command">{command}</span>}</div>;
}

function LinkRow({ href, children }: { href: string; children: ReactNode }) {
  return <a className="terminal-link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={14} aria-hidden="true" /></a>;
}

function ResultView({ result, history, onCommand }: { result: CommandResult; history: string[]; onCommand: (command: string) => void }) {
  switch (result.kind) {
    case "about":
      return <section className="output-block about-output"><div className="ascii-mark" aria-hidden="true">[ GS / 586 ]</div><h2>{portfolio.name}</h2><p className="output-lead">{portfolio.role}</p><p>{portfolio.intro}</p><div className="facts"><span>location</span><b>{portfolio.location}</b><span>status</span><b>building @ MASIV</b><span>education</span><b>UBC CS + Statistics</b></div></section>;
    case "help":
      return <section className="output-block"><p className="output-label">AVAILABLE COMMANDS</p><div className="help-grid">{commandDefinitions.map((command) => <button key={command.name} type="button" onClick={() => onCommand(command.name)}><code>{command.name}</code><span>{command.description}</span></button>)}</div><p className="hint">Tip: ↑/↓ for history · Tab to autocomplete · Ctrl+L to clear</p></section>;
    case "experience":
      return <section className="output-block"><p className="output-label">WORK HISTORY / {portfolio.experience.length} ENTRIES</p><div className="timeline">{portfolio.experience.map((role, index) => <article key={`${role.company}-${role.title}`}><div className="timeline-index">0{index + 1}</div><div className="timeline-body"><div className="role-head"><div><h3>{role.title}</h3><p>{role.company} · {role.location}</p></div><time>{role.period}</time></div><ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></article>)}</div><p className="output-label education-label">EDUCATION</p>{portfolio.education.map((item) => <div className="education-row" key={item.school}><span><b>{item.school}</b><small>{item.program}</small></span><time>{item.period}</time></div>)}</section>;
    case "projects":
      return <section className="output-block"><p className="output-label">SELECTED PROJECTS / TYPE `open &lt;name&gt;`</p><div className="project-list">{portfolio.projects.map((project, index) => <button key={project.slug} type="button" onClick={() => onCommand(`open ${project.slug}`)}><span className="project-number">0{index + 1}</span><span className="project-copy"><b>{project.name}</b><small>{project.summary}</small><em>{project.stack.slice(0, 3).join(" · ")}</em></span><span className="project-open">OPEN ↗</span></button>)}</div></section>;
    case "project": {
      const project = portfolio.projects.find((item) => item.slug === result.argument);
      if (!project) return null;
      return <section className="output-block project-detail"><p className="output-label">PROJECT / {project.slug.toUpperCase()} / {project.date}</p><h2>{project.name}</h2>{project.recognition && <p className="recognition">★ {project.recognition}</p>}<p>{project.detail}</p><ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="stack-line"><span>stack</span><b>{project.stack.join(" / ")}</b></div><div className="link-row"><LinkRow href={project.repository}>source code</LinkRow>{project.live && <LinkRow href={project.live}>live project</LinkRow>}</div></section>;
    }
    case "skills":
      return <section className="output-block"><p className="output-label">CAPABILITIES / LOADED</p><div className="skills-list">{portfolio.skills.map((group) => <div key={group.label}><span>{group.label}</span><p>{group.items.join(" · ")}</p></div>)}</div></section>;
    case "resume":
      return <section className="output-block resume-output"><p className="output-label">DOCUMENT / GURNEK_SANDHU_SWE_RESUME.PDF</p><h2>One page. High signal.</h2><p>Software engineering, technical product work, projects, education, and the systems I know how to build.</p><div className="link-row"><a className="terminal-link" href={portfolio.resume} target="_blank" rel="noreferrer">open résumé<ArrowUpRight size={14} /></a><a className="terminal-link" href={portfolio.resume} download="Gurnek-Sandhu-Resume.pdf">download PDF<ArrowDownToLine size={14} /></a></div></section>;
    case "contact":
      return <section className="output-block contact-output"><p className="output-label">OPEN CHANNELS</p><h2>Let&apos;s build something useful.</h2><p>The fastest route is email. You can also find the code and the longer professional history below.</p><div className="contact-links"><a href={`mailto:${portfolio.email}`}><Mail size={16} />{portfolio.email}</a><a href={portfolio.github} target="_blank" rel="noreferrer"><Github size={16} />github.com/longboi1875</a><a href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />linkedin.com/in/gurnek-sandhu</a></div></section>;
    case "history":
      return <section className="output-block"><p className="output-label">COMMAND HISTORY</p>{history.length ? <ol className="history-list">{history.map((item, index) => <li key={`${item}-${index}`}><span>{index + 1}</span>{item}</li>)}</ol> : <p>No history yet.</p>}</section>;
    case "theme":
      return <section className="output-block system-message success">Theme set to {result.argument}. Preference saved locally.</section>;
    case "coffee":
      return <section className="output-block system-message coffee"><pre>{"      ( (\n       ) )\n    ........\n    |      |]\n    \\      /\n     `----'\n\nCoffee compiled successfully. ☕"}</pre></section>;
    case "hire":
      return <section className="output-block system-message success">Permission granted. Great command. Try `contact` and let&apos;s talk.</section>;
    case "error":
      return <section className="output-block system-message error">{result.message}</section>;
    default:
      return null;
  }
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [theme, setTheme] = useState<ThemeName>(() => (localStorage.getItem("gurnek-theme") as ThemeName) || "phosphor");
  const [sound, setSound] = useState(false);
  const [secret, setSecret] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);
  const konamiRef = useRef<string[]>([]);

  const beep = useCallback(() => {
    if (!sound) return;
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = 610;
    gain.gain.setValueAtTime(0.025, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.045);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.045);
  }, [sound]);

  const execute = useCallback((rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;
    const result = parseCommand(command);
    beep();
    setHistory((current) => [...current, command]);
    setHistoryIndex(-1);
    setInput("");
    if (result.kind === "clear") { setEntries([]); return; }
    if (result.kind === "exit") { setEntered(false); setEntries([]); return; }
    if (result.kind === "theme") {
      const nextTheme = result.argument as ThemeName;
      setTheme(nextTheme);
      localStorage.setItem("gurnek-theme", nextTheme);
    }
    idRef.current += 1;
    setEntries((current) => [...current, { id: idRef.current, command, result }]);
  }, [beep]);

  const enterTerminal = useCallback(() => {
    setEntered(true);
    if (!entries.length) {
      idRef.current += 1;
      setEntries([{ id: idRef.current, result: { kind: "about" } }]);
    }
  }, [entries.length]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (!entered && event.key === "Enter") enterTerminal();
      konamiRef.current = [...konamiRef.current, event.key].slice(-konami.length);
      if (konamiRef.current.join("|") === konami.join("|")) {
        setSecret(true);
        if (entered) execute("sudo hire gurnek");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enterTerminal, entered, execute]);

  useEffect(() => { if (entered) window.setTimeout(() => inputRef.current?.focus(), 120); }, [entered]);
  useEffect(() => {
    if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
  }, [entries]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") { event.preventDefault(); execute(input); }
    if (event.key === "Tab") { event.preventDefault(); setInput(autocompleteCommand(input)); }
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

  return <main className={`site-shell theme-${theme} ${secret ? "secret-mode" : ""}`}>
    {!entered ? <section className="entry-screen" aria-labelledby="entry-title">
      <div className="entry-grain" />
      <div className="entry-content">
        <p className="entry-command">gurnek@portfolio:~$ <span>./launch</span></p>
        <div className="entry-name" id="entry-title"><span>GURNEK</span><span>SANDHU</span></div>
        <p className="entry-role">software engineer <i>/</i> technical product builder</p>
        <p className="entry-note">I build reliable systems and useful products.</p>
        <button className="enter-button" type="button" onClick={enterTerminal}><span>[</span> enter portfolio <span>]</span></button>
        <p className="enter-hint">or press <kbd>Enter ↵</kbd></p>
      </div>
      <div className="entry-meta"><span>VANCOUVER, BC</span><span>SESSION 586</span></div>
    </section> : <section className="terminal-stage" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-window">
        <header className="terminal-titlebar"><div className="traffic-lights" aria-hidden="true"><span /><span /><span /></div><div>gurnek@portfolio — zsh — {entries.length} {entries.length === 1 ? "entry" : "entries"}</div><time>{currentTime}</time></header>
        <div className="terminal-scroll" ref={terminalRef} role="log" aria-live="polite">
          <div className="terminal-intro"><p><strong>{portfolio.name}</strong></p><p>{portfolio.role} · {portfolio.location}</p><p className="intro-statement">I build.</p><p>Type a command, or press <kbd>Tab</kbd> to autocomplete.</p><p className="dim">New here? Start with <button onClick={() => execute("about")}>`about`</button>, then <button onClick={() => execute("experience")}>`experience`</button> or <button onClick={() => execute("projects")}>`projects`</button>.</p></div>
          {entries.map((entry) => <div className="terminal-entry" key={entry.id}>{entry.command && <Prompt command={entry.command} />}<ResultView result={entry.result} history={history} onCommand={execute} /></div>)}
          <form className="terminal-form" onSubmit={(event) => { event.preventDefault(); execute(input); }}><label htmlFor="terminal-input" className="sr-only">Terminal command</label><Prompt /><input id="terminal-input" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} autoComplete="off" autoCapitalize="none" spellCheck={false} aria-describedby="terminal-hint" /></form>
          <p className="sr-only" id="terminal-hint">Type help for available commands. Press Tab to autocomplete.</p>
        </div>
        <footer className="terminal-toolbar"><nav aria-label="Command shortcuts">{quickCommands.map((command) => <button type="button" key={command} onClick={(event) => { event.stopPropagation(); execute(command); }}>{command}</button>)}</nav><div className="toolbar-controls"><button type="button" onClick={(event) => { event.stopPropagation(); execute(`theme ${theme === "phosphor" ? "amber" : theme === "amber" ? "ice" : "phosphor"}`); }} aria-label={`Current theme: ${theme}. Change theme.`}>◐ {theme}</button><button type="button" onClick={(event) => { event.stopPropagation(); setSound((value) => !value); }} aria-label={sound ? "Mute interface sounds" : "Enable interface sounds"}>{sound ? <Volume2 size={13} /> : <VolumeX size={13} />} {sound ? "on" : "off"}</button></div></footer>
      </div>
      <p className="stage-hint">type <code>exit</code> to return home</p>
    </section>}
  </main>;
}
