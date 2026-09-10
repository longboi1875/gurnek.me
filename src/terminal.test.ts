import { describe, expect, it } from "vitest";
import { autocompleteCommand, parseCommand } from "./terminal";

describe("terminal command parser", () => {
  it("resolves commands and aliases", () => {
    expect(parseCommand("whoami")).toEqual({ kind: "about" });
    expect(parseCommand("ls")).toEqual({ kind: "projects" });
    expect(parseCommand("cv")).toEqual({ kind: "resume" });
  });

  it("opens projects through stable aliases", () => {
    expect(parseCommand("open skylink")).toEqual({ kind: "project", argument: "skylink" });
    expect(parseCommand("open drone")).toEqual({ kind: "project", argument: "skylink" });
    expect(parseCommand("open ros 2")).toEqual({ kind: "project", argument: "rover" });
    expect(parseCommand("open sumer-singh")).toEqual({ kind: "project", argument: "sumer-singh" });
    expect(parseCommand("open home")).toEqual({ kind: "project", argument: "home-ai" });
    expect(parseCommand("open climate-prediction")).toEqual({ kind: "project", argument: "climate" });
    expect(parseCommand("open deadwave")).toEqual({ kind: "project", argument: "deadwave" });
    expect(parseCommand("open dashboard")).toEqual({ kind: "project", argument: "calgary" });
    expect(parseCommand("open wallet")).toEqual({ kind: "project", argument: "wallet" });
  });

  it("validates themes without evaluating input", () => {
    expect(parseCommand("theme carbon")).toEqual({ kind: "theme", argument: "carbon" });
    expect(parseCommand("theme ultraviolet").kind).toBe("error");
    expect(parseCommand("<script>alert(1)</script>").kind).toBe("error");
  });

  it("suggests close command matches", () => {
    expect(parseCommand("projecs").suggestion).toBe("projects");
  });

  it("autocompletes unambiguous commands", () => {
    expect(autocompleteCommand("exp")).toBe("experience");
    expect(autocompleteCommand("open sky")).toBe("open skylink");
    expect(autocompleteCommand("open wildc")).toBe("open wildcan");
  });
});
