// Settings for the automated tests. Run them with: npm test
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "tests",
  timeout: 90_000, // the character needs time to walk around
  use: { channel: "chrome" }, // use the Google Chrome already on this computer
});
