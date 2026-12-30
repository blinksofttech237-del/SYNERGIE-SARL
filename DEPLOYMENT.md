# DEPLOYMENT — SYNERGIE SARL

## 1. Prérequis

- Compte GitHub (dépôt privé ou public).
- Compte Vercel.
- (Optionnel v1, requis pour la base de données réelle) Compte Supabase.
- Variables d’environnement définies (voir `.env.example`).

## 2. Déploiement sur Vercel (recommandé)

1. Poussez le code sur GitHub :

```bash
git init
git add .
git commit -m "chore: initial commit SYNERGIE SARL"
git branch -M main
git remote add origin https://github.com/VOTRE_ORG/synergie-sarl.git
git push -u origin main
```

2. Connectez le dépôt à Vercel :
   - https://vercel.com → "Add New Project" → importez le dépôt GitHub.
   - Framework preset : Next.js (détecté automatiquement).
   - Ajoutez les variables d’environnement depuis `.env.example` (remplissez les vraies valeurs).

3. Déployez. Vercel build automatiquement à chaque push sur `main`.

> ⚠️ Ce projet n’a **pas encore été déployé**. Cette documentation prépare le déploiement.
> Ne prétendez pas avoir déployé tant que l’opération n’est pas réellement effectuée.

## 3. Variables d’environnement nécessaires

| Variable | Exemple | Obligatoire v1 | Commentaire |
|----------|---------|----------------|-------------|
| NEXT_PUBLIC_SITE_URL | https://synergie-sarl.cm | Oui | Métadonnées / Open Graph |
| NEXT_PUBLIC_SUPABASE_URL | https://xxx.supabase.co | Non (démo si absent) | Base de données |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | ... | Non (démo si absent) | Clé anonyme publique |
| NEXT_PUBLIC_DEFAULT_PHONE | +237 6xx xxx xxx | Non | À remplacer par le vrai numéro |
| NEXT_PUBLIC_DEFAULT_WHATSAPP | 2376xxxxxxxx | Non | À remplacer par le vrai numéro |
| NEXT_PUBLIC_DEFAULT_EMAIL | contact@synergie.cm | Non | |
| NEXT_PUBLIC_DEFAULT_ADDRESS | Dschang, Ouest, Cameroun | Non | |
| NODE_ENV | production | Oui | |

Aucune clé de paiement n’est requise en v1 (paiement désactivé).

## 4. Supabase (base de données réelle)

1. Créez un projet sur https://supabase.com.
2. Exécutez les migrations du schéma (voir DATABASE_SCHEMA.md).
3. Activez RLS sur les tables sensibles et définissez les politiques.
4. Créez les buckets Storage `products` et `gallery`.
5. Renseignez les variables `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` dans Vercel.

## 5. Commandes utiles

```bash
# Installation
npm install

# Développement local
npm run dev

# Build de production
npm run build

# Lint
npm run lint

# TypeScript
npx tsc --noEmit

# Tests unitaires
npm run test

# E2E Playwright (nécessite un navigateur compatible)
npx playwright test
```

## 6. Intégration continue (optionnelle)

Ajoutez un fichier `.github/workflows/deploy.yml` pour :
- installer les dépendances,
- lancer `npm run build`, `npm run lint`, `npm run test`,
- déployer sur Vercel via l’CLI Vercel.

## 7. Rollback

Sur Vercel : "Deployments" → sélectionnez le déploiement précédent → "Promote to Production".
