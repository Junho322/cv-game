const { test, expect } = require("@playwright/test");
const path = require("path");
const { pathToFileURL } = require("url");

const GAME = pathToFileURL(path.join(__dirname, "..", "index.html")).href;

// Each place button, and the title its page should show.
// If you add or rename a place in index.html, change this list too.
const PLACES = {
  about: "About me",
  education: "Education",
  experience: "Work experience",
  skills: "Skills",
  projects: "Projects",
  activities: "Extracurricular activities",
  contact: "Contact",
};

// The map square [across, down] of each star, copied from "const stars" in index.html.
const STARS = [[27, 13], [12, 16], [36, 15], [18, 27], [24, 31]];

let errors;

// Before each test: start a list of errors, then open the game.
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", e => errors.push(e.message)); // the code crashed
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); }); // the browser reported an error
  // Skip the online fonts, so the tests also work without internet.
  await page.route("https://fonts.googleapis.com/**", r => r.fulfill({ contentType: "text/css", body: "" }));
  await page.goto(GAME);
});

// After each test: the list of errors must still be empty.
test.afterEach(() => {
  expect(errors, "errors in the game").toEqual([]);
});

test("all places open", async ({ page }) => {
  await expect(page.locator("#nav button")).toHaveCount(Object.keys(PLACES).length);

  for (const [id, title] of Object.entries(PLACES)) {
    await page.click("#go-" + id); // the character walks there, then the page opens
    await expect(page.locator("#page h2")).toHaveText(title, { timeout: 20_000 });
    await page.click("#close");
    await expect(page.locator("#box")).toBeHidden();
  }

  await expect(page.locator("#tip")).toContainText("You found the whole CV");
});

test("all stars can be collected", async ({ page }) => {
  // A huge window shows the whole map at once, so we know where each star is.
  // At this size, one map square is 96 screen pixels wide.
  const SQUARE = 96;
  await page.setViewportSize({ width: 48 * SQUARE, height: 38 * SQUARE });
  await page.reload(); // start again, so the game draws itself at the new size
  await expect(page.locator("#count")).toHaveText("Stars: 0/" + STARS.length);

  const facts = new Set();
  for (const [i, [x, y]] of STARS.entries()) {
    // Click the star's square to walk there, then press E to pick it up.
    await page.mouse.click((x + 0.5) * SQUARE, (y + 0.5) * SQUARE);
    await expect(page.locator("#prompt")).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("#prompt")).toHaveText("Pick up star (E)");
    await page.keyboard.press("e");

    await expect(page.locator("#page h2")).toHaveText("Fun fact");
    await expect(page.locator("#count")).toHaveText(`Stars: ${i + 1}/${STARS.length}`);
    facts.add(await page.locator("#page p").textContent());
    await page.click("#close");
    await expect(page.locator("#prompt")).toBeHidden(); // wait until this star is gone
  }

  expect(facts.size, "every star shows a different fact").toBe(STARS.length);
});
