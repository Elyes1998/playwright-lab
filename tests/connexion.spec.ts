import { test, expect } from './fixtures';

// Donnees de test, rangees en haut du fichier (const : elles ne changent pas)
const emailClient = 'customer@practicesoftwaretesting.com';
const motDePasseClient = 'welcome01';

test.describe('Connexion', () => {

  // -------------------------------------------------------------------
  // EXEMPLE 1 : un client peut se connecter
  // -------------------------------------------------------------------
  test('un client peut se connecter', async ({ page, pageConnexion }) => {
    // 1. PREPARER : la boite est deja fabriquee par la fixture
    await pageConnexion.ouvrir();

    // 2. AGIR
    await pageConnexion.seConnecter(emailClient, motDePasseClient);

    // 3. VERIFIER : on arrive sur l'espace client
    await expect(page).toHaveURL(/account/);
    await expect(page.getByTestId('page-title')).toBeVisible();
  });

  // -------------------------------------------------------------------
  // EXERCICE 2 : un mot de passe incorrect affiche un message d'erreur
  // -------------------------------------------------------------------
  test('un mot de passe incorrect affiche une erreur', async ({ page, pageConnexion }) => {
    // 1. PREPARER
    await pageConnexion.ouvrir();

    // 2. AGIR : bon email, mauvais mot de passe
    await pageConnexion.seConnecter(emailClient, 'mauvais123');

    // 3. VERIFIER
    await expect(pageConnexion.messageErreur).toBeVisible();
    await expect(pageConnexion.messageErreur).toContainText('Invalid email or password');
    await expect(page).toHaveURL(/login/);
  });

  // -------------------------------------------------------------------
  // EXERCICE 3 : se connecter sans rien remplir
  // -------------------------------------------------------------------
  test('le formulaire vide affiche des messages d erreur', async ({ page, pageConnexion }) => {
    // 1. PREPARER
    await pageConnexion.ouvrir();

    // 2. AGIR : rien a remplir, donc on clique directement sur le bouton de la boite
    await pageConnexion.boutonConnexion.click();

    // 3. VERIFIER
    await expect(pageConnexion.erreurEmail).toBeVisible();
    await expect(pageConnexion.erreurMotDePasse).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });

  // -------------------------------------------------------------------
  // EXERCICE 4 : plusieurs emails invalides
  // -------------------------------------------------------------------
  const emailsInvalides = ['abc', 'abc@', '@mail.fr'];

  for (const email of emailsInvalides) {
    test(`refuse l email invalide : ${email}`, async ({ page, pageConnexion }) => {
      await pageConnexion.ouvrir();

      await pageConnexion.seConnecter(email, motDePasseClient);

      await expect(pageConnexion.erreurEmail).toBeVisible();
      await expect(page).not.toHaveURL(/account/);
    });
  }

  // -------------------------------------------------------------------
  // EXERCICE 5 : se deconnecter
  // Le menu du compte n'est pas sur la page de connexion :
  // ses locators restent ici (plus tard, ils iront dans un POM du menu)
  // -------------------------------------------------------------------
  test('un client connecte peut se deconnecter', async ({ page, pageConnexion }) => {
    await test.step('Se connecter', async () => {
      await pageConnexion.ouvrir();
      await pageConnexion.seConnecter(emailClient, motDePasseClient);
      await expect(page).toHaveURL(/account/);
    });

    await test.step('Se deconnecter', async () => {
      await page.getByTestId('nav-menu').click();
      await page.getByTestId('nav-sign-out').click();
      await expect(page).toHaveURL(/login/);
    });

    await test.step('Verifier', async () => {
      await expect(page.getByTestId('nav-sign-in')).toBeVisible();
    });
  });

});
