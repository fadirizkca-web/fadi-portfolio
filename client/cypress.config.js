
import { defineConfig } from "cypress";

export default defineConfig({
  video: true,
  screenshotOnRunFailure: true,
  videosFolder: "cypress/videos",
  screenshotsFolder: "cypress/screenshots",

  e2e: {
    specPattern: "cypress/e2e/**/*.cy.js",

    setupNodeEvents(on, config) {
      return config;
    },
  },
});
