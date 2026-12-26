import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// 1. La liste de mes fixtures, avec leur type
type MesFixtures = {
  pageConnexion: LoginPage;
};

// 2. Mon propre "test", qui sait fabriquer pageConnexion
export const test = base.extend<MesFixtures>({
  pageConnexion: async ({ page }, use) => {
    const pageConnexion = new LoginPage(page);   // AVANT le test : fabriquer la boîte
    await use(pageConnexion);                    // PENDANT : la donner au test
  },
});

// 3. On ré-exporte expect, pour tout importer depuis ce fichier
export { expect } from '@playwright/test';