import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Dossier ou se trouvent les tests
  testDir: './tests',

  // Les tests d'un meme fichier peuvent etre repartis entre plusieurs workers
  fullyParallel: true,

  // Site de demo partage : un seul test a la fois pour eviter les echecs en parallele
  workers: 1,

  // Rapport HTML (npx playwright show-report)
  reporter: 'html',

  use: {
    // Debut de l'adresse : page.goto('/auth/login') -> https://practicesoftwaretesting.com/auth/login
    baseURL: 'https://practicesoftwaretesting.com',

    // getByTestId('email') cherche l'attribut data-test="email"
    testIdAttribute: 'data-test',

    // Preuves gardees seulement en cas d'echec
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  // Navigateurs : chaque test est lance une fois par project
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' } },
  ],
});