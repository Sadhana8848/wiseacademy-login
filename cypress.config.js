const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.wiseadmit.io",   //base URL
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});