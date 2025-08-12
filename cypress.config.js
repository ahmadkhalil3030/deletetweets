const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://staging.tweetdelete.net/',
    specPattern: 'cypress/e2e/**/*.js',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    chromeWebSecurity: false, 
  },
});
