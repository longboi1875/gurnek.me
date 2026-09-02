import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

describe("terminal portfolio", () => {
  beforeEach(() => localStorage.clear());

  it("offers a clear entry point and opens the terminal", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    expect(screen.getByRole("log")).toBeInTheDocument();
    expect(screen.queryByText("Product Focus.")).not.toBeInTheDocument();
    expect(screen.getByText("GS-586 / CMD 001")).toBeInTheDocument();
    expect(screen.getByLabelText("Terminal command").closest("footer")).toHaveClass("console-foot");
    expect(screen.getByLabelText("Terminal command").closest("footer")).not.toHaveClass("console-foot--docked");
    expect(screen.getByLabelText("Terminal command")).toBeInTheDocument();
    expect(screen.queryByText(/001 \/ PROFILE/)).not.toBeInTheDocument();
  });

  it("runs typed commands and opens project details", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "open calgary{Enter}");
    expect(screen.getByRole("heading", { name: "Calgary 3D Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /source code/i })).toHaveAttribute("href", expect.stringContaining("Calgary_3D_Dashboard"));
  });

  it("supports Tab completion and Ctrl+L clearing", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "exp");
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input).toHaveValue("experience");
    await user.type(input, "{Enter}");
    expect(screen.getByText(/WORK RECORDS/)).toBeInTheDocument();
    fireEvent.keyDown(input, { key: "l", ctrlKey: true });
    expect(screen.queryByText(/WORK RECORDS/)).not.toBeInTheDocument();
  });

  it("renders résumé actions and clickable contact routes", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "resume" }));
    expect(screen.getByRole("link", { name: /open document/i })).toHaveAttribute("href", "/gurnek-sandhu-resume.pdf");
    await user.click(screen.getByRole("button", { name: "contact" }));
    expect(screen.getByRole("link", { name: /gurneksandhu586@gmail.com/i })).toHaveAttribute("href", "mailto:gurneksandhu586@gmail.com");
  });

  it("persists theme changes locally", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "theme carbon{Enter}");
    expect(localStorage.getItem("gurnek-theme")).toBe("carbon");
    expect(document.querySelector(".theme-carbon")).toBeInTheDocument();
  });
});
