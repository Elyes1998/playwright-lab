import { Page, Locator } from '@playwright/test';

export class LoginPage {
  // 1. LES ELEMENTS de la page (les locators sont ecrits UNE seule fois)
  readonly page: Page;
  readonly champEmail: Locator;
  readonly motDePasse: Locator;
  readonly boutonConnexion: Locator;
  readonly messageErreur: Locator;
  readonly erreurEmail: Locator;
  readonly erreurMotDePasse: Locator;

  // 2. LE CONSTRUCTEUR : range l'onglet et les locators dans les tiroirs
  constructor(page: Page) {
    this.page = page;
    this.champEmail = page.getByTestId('email');
    this.motDePasse = page.getByTestId('password');
    this.boutonConnexion = page.getByTestId('login-submit');
    this.messageErreur = page.getByTestId('login-error');
    this.erreurEmail = page.getByTestId('email-error');
    this.erreurMotDePasse = page.getByTestId('password-error');
  }

  // 3. LES ACTIONS possibles sur cette page
  async ouvrir() {
    await this.page.goto('/auth/login');
  }

  async seConnecter(email: string, motDePasse: string) {
    await this.champEmail.fill(email);
    await this.motDePasse.fill(motDePasse);
    await this.boutonConnexion.click();
  }
}