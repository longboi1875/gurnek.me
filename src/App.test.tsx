import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";

describe("terminal portfolio", () => {
  beforeEach(() => localStorage.clear());

  it("offers a clear entry point and opens the terminal", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole("link", { name: /résumé pdf/i })).toHaveAttribute("href", "/gurnek-sandhu-swe-resume-2026-12-27.pdf");
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    expect(screen.getByRole("log")).toBeInTheDocument();
    expect(screen.getByText("Product focus.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "`resume`" })).toBeInTheDocument();
    expect(screen.getByText("SYSTEM READY")).toBeInTheDocument();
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
    const projectWindow = screen.getByRole("complementary", { name: /calgary 3d dashboard project window/i });
    expect(projectWindow).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Calgary 3D Dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /source code/i })).toHaveAttribute("href", expect.stringContaining("Calgary_3D_Dashboard"));
    expect(screen.getByRole("log")).not.toHaveTextContent("An interactive 3D city explorer");
    await user.click(screen.getByRole("button", { name: /close project window/i }));
    await waitFor(() => expect(projectWindow).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: /reopen open calgary/i }));
    expect(screen.getByRole("complementary", { name: /calgary 3d dashboard project window/i })).toBeInTheDocument();
    expect(screen.getByText("GS-586 / CMD 002")).toBeInTheDocument();
  });

  it("opens résumé-based experience in a separate closable window", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "experience" }));
    const experienceWindow = screen.getByRole("complementary", { name: /experience window/i });
    expect(experienceWindow).toHaveTextContent("load-tested at 250 TPS");
    expect(experienceWindow).toHaveTextContent("increasing credentials created by 98%");
    expect(screen.getByRole("log")).not.toHaveTextContent("load-tested at 250 TPS");
    await user.click(screen.getByRole("button", { name: /close experience window/i }));
    await waitFor(() => expect(experienceWindow).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: /reopen experience/i }));
    expect(screen.getByRole("complementary", { name: /experience window/i })).toBeInTheDocument();
    expect(screen.getByText("GS-586 / CMD 002")).toBeInTheDocument();
  });

  it("changes themes from the cover without creating terminal history", async () => {
    const user = userEvent.setup();
    render(<App />);
    const themeButton = screen.getByRole("button", { name: /current theme: carbon. change theme/i });
    await user.click(themeButton);
    expect(localStorage.getItem("gurnek-theme")).toBe("blueprint");
    expect(document.querySelector(".theme-blueprint")).toBeInTheDocument();
    await user.keyboard("{Enter}");
    expect(localStorage.getItem("gurnek-theme")).toBe("blueprint");
    expect(document.querySelector(".theme-blueprint")).toBeInTheDocument();
    expect(screen.getByText("GS-586 / CMD 001")).toBeInTheDocument();
  });

  it("places the experience role before the company", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "experience" }));
    const role = screen.getByRole("heading", { name: "Software Engineer (Part-Time)" });
    const company = screen.getByText("MASIV · Calgary, AB (Remote)", { selector: ".work-company-line" });
    expect(role.compareDocumentPosition(company) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("opens the new robotics projects from the project register", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "projects" }));
    await user.click(screen.getByRole("button", { name: /SkyLink/i }));
    expect(screen.getByRole("complementary", { name: /SkyLink project window/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /source code/i })).toHaveAttribute("href", "https://github.com/longboi1875/Drone-Ground-Control-System-");
    await user.click(screen.getByRole("button", { name: /close project window/i }));
    await waitFor(() => expect(screen.queryByRole("complementary", { name: /SkyLink project window/i })).not.toBeInTheDocument());
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "open rover{Enter}");
    expect(screen.getByRole("complementary", { name: /ROS 2 Autonomous Rover project window/i })).toBeInTheDocument();
  });

  it("supports live-only and internal portfolio records", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "projects" }));
    await user.click(screen.getByRole("button", { name: /Sumer Singh Studio/i }));
    const liveWindow = screen.getByRole("complementary", { name: /Sumer Singh Studio project window/i });
    expect(liveWindow).toHaveTextContent("LIVE");
    expect(screen.getByRole("link", { name: /live project/i })).toHaveAttribute("href", "https://www.sumersingh.com");
    expect(screen.queryByRole("link", { name: /source code/i })).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /close project window/i }));
    await waitFor(() => expect(liveWindow).not.toBeInTheDocument());
    await user.type(screen.getByLabelText("Terminal command"), "open heimdall-athena{Enter}");
    expect(screen.getByRole("complementary", { name: /HEIMDALL & ATHENA project window/i })).toHaveTextContent("INTERNAL");
  });

  it("supports Tab completion and Ctrl+L clearing", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "abo");
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input).toHaveValue("about");
    await user.type(input, "{Enter}");
    expect(screen.getByText(/PROFILE/)).toBeInTheDocument();
    fireEvent.keyDown(input, { key: "l", ctrlKey: true });
    expect(screen.queryByText(/PROFILE/)).not.toBeInTheDocument();
  });

  it("ignores consecutive duplicate commands and clears the entry", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    const input = screen.getByLabelText("Terminal command");
    await user.type(input, "about{Enter}");
    expect(screen.getAllByText("PROFILE")).toHaveLength(1);
    await user.type(input, "ABOUT{Enter}");
    expect(input).toHaveValue("");
    expect(screen.getAllByText("PROFILE")).toHaveLength(1);
    expect(screen.getByText("GS-586 / CMD 002")).toBeInTheDocument();
  });

  it("closes the console from the visible exit control", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: /exit to close/i }));
    expect(screen.getByRole("button", { name: /enter console/i })).toBeInTheDocument();
  });

  it("renders résumé actions and clickable contact routes", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: /enter console/i }));
    await user.click(screen.getByRole("button", { name: "resume" }));
    expect(screen.getByRole("link", { name: /open document/i })).toHaveAttribute("href", "/gurnek-sandhu-swe-resume-2026-12-27.pdf");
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
