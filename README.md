# Playwright Lab

Projet d'entrainement a l'automatisation de tests avec **Playwright** et **TypeScript**,
sur le site de demonstration [Toolshop](https://practicesoftwaretesting.com).

## Ce qui est teste

| Scenario | Type de test |
|---|---|
| Connexion reussie | Cas passant |
| Mot de passe incorrect | Cas d'erreur : message affiche, utilisateur non connecte |
| Formulaire vide | Cas d'erreur : messages sous chaque champ |
| Emails invalides (`abc`, `abc@`, `@mail.fr`) | Tests parametres avec une boucle |
| Deconnexion | Parcours decoupe en etapes avec `test.step` |

## Bonnes pratiques mises en oeuvre

- **Page Object Model** : les locators et les actions de la page de connexion sont centralises dans `pages/LoginPage.ts`
- **Fixture personnalisee** : `tests/fixtures.ts` fournit `pageConnexion` a chaque test, deja prete
- **Locators stables** : `getByTestId` sur les attributs `data-test`
- **Assertions web-first** : `toBeVisible`, `toHaveURL`, `toContainText` (attente automatique, aucun `waitForTimeout`)
- **Structure lisible** : Preparer / Agir / Verifier dans chaque test
- **Preuves en cas d'echec** : capture d'ecran, video et trace conservees automatiquement

## Organisation du projet

```
playwright-lab/
├── pages/
│   └── LoginPage.ts          # POM de la page de connexion
├── tests/
│   ├── fixtures.ts           # fixture personnalisee pageConnexion
│   └── connexion.spec.ts     # tests de connexion
├── playwright.config.ts      # configuration (baseURL, navigateurs, traces)
└── package.json
```

## Installation

Prerequis : [Node.js](https://nodejs.org) (version LTS)

```bash
npm install
npx playwright install
```

## Lancer les tests

```bash
# Tous les tests, sur Chromium
npx playwright test --project=chromium

# Un seul test, en voyant le navigateur
npx playwright test -g "deconnecter" --project=chromium --headed

# Ouvrir le rapport HTML
npx playwright show-report
```

## Outils

Playwright - TypeScript - Node.js - Git / GitHub

## Prochaines etapes

- Tests API avec la fixture `request`
- Nouveaux POM : recherche et panier
- Authentification partagee avec `storageState`
- Integration continue avec GitHub Actions