# SYNERGIE SARL — Plateforme digitale

Site public et back-office d’administration pour **SYNERGIE SARL**, supermarché
généraliste et boulangerie intégrée à **Dschang, Ouest du Cameroun**.

> Boutique en ligne : catalogue, recherche, panier, favoris et demande de commande
> transmise par le client (WhatsApp). Pas de paiement en ligne ni de comptes pour
> l’instant : voir `docs/INTEGRATIONS.md`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind 4, shadcn/ui-like composants, Lucide React
- Zod (validation)
- Supabase (PostgreSQL, Auth, Storage, RLS) — préparé, mode démo si non configuré
- Vitest (unitaires/intégration), Playwright (E2E)
- Hébergement cible : Vercel · Versioning : GitHub

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Copier les variables d’environnement
cp .env.example .env.local
# Éditez .env.local avec vos vraies valeurs (aucun secret à inventer)

# 3. Lancer en développement
npm run dev

# 4. Ouvrir http://localhost:3000
```

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | Lint ESLint |
| `npx tsc --noEmit` | Vérification TypeScript |
| `npm run test` | Tests unitaires (Vitest) |
| `npx playwright test` | Tests E2E (Playwright) |

## Structure principale

```
src/
  app/              # Routes Next.js App Router (pages publiques + admin)
  components/       # Composants UI réutilisables (button, card, input, label…)
  components/ui/    # Primitifs d’interface
  components/icons/ # Icônes personnalisées (WhatsApp…)
  components/layout/# Header, Footer
  components/promotions/ # Liste promotions (côté client)
  lib/              # data.ts (accès données), supabase, auth, demo-data, actions
  types/            # Types TypeScript partagés
  test/             # Setup des tests
tests/
  e2e/              # Tests Playwright
public/
  images/           # Placeholders (à remplacer par des vraies photos)
```

## Données de démonstration

En l’absence de configuration Supabase, le site fonctionne avec des **données de
démo** clairement identifiées (`src/lib/demo-data.ts`). Elles ne sont pas des données
réelles de SYNERGIE SARL et ne doivent pas être publiées comme telles.

Les images sont des **placeholders** à remplacer par de vraies photographies du point
de vente SYNERGIE.

## Paiements

Désactivés en v1. Aucun simulateur de transaction. Préparés pour la v2
(MTN Mobile Money, Orange Money, espèces au retrait, carte bancaire si le prestataire
le permet). Étude Notch Pay / Flutterwave à l’intégration.

## Documentation

- `PROJECT_PLAN.md` — plan de réalisation, routes, données, permissions, risques
- `ARCHITECTURE.md` — architecture technique, routes, sécurité, dépendances
- `DATABASE_SCHEMA.md` — schéma PostgreSQL, index, RLS, migrations, stockage
- `DEPLOYMENT.md` — déploiement GitHub + Vercel, variables d’environnement
- `ADMIN_GUIDE.md` — guide d’utilisation du back-office
- `.env.example` — variables d’environnement requises

## Règles absolues

- Aucun numéro de téléphone, prix, disponibilité ou avis inventé.
- Aucun paiement simulé.
- Aucun secret committé.
- Aucun bouton décoratif sans action.
- Les placeholders sont clairement identifiés.

## Licence

Usage interne SYNERGIE SARL.
