const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        baseUrl: "http://localhost:3001",
        video: true,
        videosFolder: 'cypress/videos',
        videoCompression: 30,
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
        
    },
});  