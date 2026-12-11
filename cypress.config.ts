import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: 'g6d28m',
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL ?? 'https://practice.expandtesting.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 8_000,
    pageLoadTimeout: 60_000,
    requestTimeout: 15_000,
    video: false,
    screenshotOnRunFailure: true,
    retries: { runMode: 2, openMode: 0 },
    blockHosts: [
      '*.googlesyndication.com',
      '*.doubleclick.net',
      '*.googletagmanager.com',
      '*.google-analytics.com',
      '*.buymeacoffee.com',
    ],
  },
  expose: {
    notesApiPath: '/notes/api',
  },
});
