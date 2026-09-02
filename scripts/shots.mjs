import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = new URL("../.shots/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new",
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 860, deviceScaleFactor: 2 });
await page.goto(process.env.SHOTS_URL || "http://localhost:5173/", { waitUntil: "load", timeout: 20000 });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: "load", timeout: 20000 });
await new Promise((r) => setTimeout(r, 900));
await page.screenshot({ path: `${OUT}1-cover.png` });

const clickByText = async (text) => {
  await page.evaluate((t) => {
    const el = [...document.querySelectorAll("button")].find((b) => b.textContent.trim().toLowerCase().includes(t));
    el?.click();
  }, text);
};

await clickByText("enter console");
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: `${OUT}2-console-about.png` });

const type = async (cmd) => {
  await page.click("#terminal-input");
  await page.type("#terminal-input", cmd, { delay: 8 });
  await page.keyboard.press("Enter");
  await new Promise((r) => setTimeout(r, 450));
};

await type("projects");
await page.screenshot({ path: `${OUT}3-console-projects.png` });
await type("open calgary");
await page.screenshot({ path: `${OUT}4-console-project.png` });
await type("experience");
await page.screenshot({ path: `${OUT}10-experience.png` });
await type("skills");
await page.screenshot({ path: `${OUT}11-skills.png` });
await type("resume");
await page.screenshot({ path: `${OUT}12-resume.png` });
await type("projct");
await page.screenshot({ path: `${OUT}13-error.png` });
await type("theme carbon");
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: `${OUT}5-carbon.png` });
await type("theme blueprint");
await new Promise((r) => setTimeout(r, 400));
await page.screenshot({ path: `${OUT}6-blueprint.png` });
await type("theme carbon");
await type("exit");
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: `${OUT}7-cover-carbon.png` });

// mobile cover + console
await page.evaluate(() => localStorage.clear());
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.reload({ waitUntil: "load", timeout: 20000 });
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: `${OUT}8-mobile-cover.png` });
await clickByText("enter console");
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: `${OUT}9-mobile-console.png` });

await browser.close();
console.log("done", OUT);
