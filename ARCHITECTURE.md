# ARCHITECTURE — SYNERGIE SARL

## 1. Vue d’ensemble

Application Next.js 16 (App Router), React 19, TypeScript strict, Tailwind 4.
Hébergement cible : Vercel. Base de données cible : Supabase (PostgreSQL, Auth,
Storage, RLS). Versioning : GitHub.

La v1 est un site vitrine + back-office d’administration. Le panier et le
paiement en ligne sont **préparés pour la v2**, non activés.

## 2. Couches techniques

```
┌─────────────────────────────────────────────────────────┐
│  Navigateur (Android, iPhone, tablette, ordinateur)     │
└──────────────────┬──────────────────────────────────────┘
                   │ HTTPS
┌──────────────────▼──────────────────────────────────────┐
│  Vercel Edge / Node — Next.js App Router (SSR + SSG)    │
│  ├─ Pages publiques (Server Components)                 │
│  ├─ Pages admin (protégées par middleware)              │
│  ├─ Route Handlers (API auth démo)                      │
│  └─ Server Actions (contact, future CRUD)               │
└──────────────────┬──────────────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
┌───────▼───────┐   ┌────────▼────────┐
│  Supabase     │   │  Supabase       │
│  PostgreSQL   │   │  Auth / Storage │
│  (données v1) │   │  (v2 : comptes) │
└───────────────┘   └─────────────────┘
```

## 3. Routes (App Router)

### Publiques
| Route | Composant | Type | Description |
|-------|-----------|------|-------------|
| `/` | `page.tsx` | Server | Accueil : hero, valeur, catégories, produits vedettes, promotions, galerie, infos pratiques |
| `/supermarche` | `page.tsx` | Server | Catalogue, filtres catégories |
| `/supermarche/[id]` | `page.tsx` | Server (force-dynamic) | Fiche produit + WhatsApp prérempli |
| `/boulangerie` | `page.tsx` | Server | Présentation boulangerie, produits boulangerie |
| `/promotions` | `page.tsx` | Server | Offres actives (filtrage date côté client) |
| `/a-propos` | `page.tsx` | Server | Présentation, engagements |
| `/galerie` | `page.tsx` | Server | Galerie photos |
| `/faq` | `page.tsx` | Server | FAQ accordéon |
| `/contact` | `contact-client.tsx` | Client | Formulaire contact (Zod, honeypot) + carte OSM |
| `/connexion` | `page.tsx` | Client | Connexion démo (API route) |
| `/404` | `not-found.tsx` | — | Page introuvable |
| `/500` | `error.tsx` | Client | Erreur non gérée |

### Admin (protégées, middleware)
| Route | Description |
|-------|-------------|
| `/admin` | Dashboard, indicateurs |
| `/admin/produits` | Liste + création + édition produits |
| `/admin/categories` | Liste catégories |
| `/admin/promotions` | Liste promotions |
| `/admin/contenus` | FAQ, galerie, coordonnées, horaires |
| `/admin/utilisateurs` | Utilisateurs et rôles |
| `/admin/journal` | Journal des actions sensibles |

### API
| Route | Méthode | Description |
|-------|---------|-------------|
| `/api/auth/demo-login` | POST | Ouvre une session démo (cookie httpOnly) |
| `/api/auth/demo-logout` | POST | Ferme la session démo |

## 4. Couche données

- Mode démo activé si `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` absents.
- Données de démo dans `src/lib/demo-data.ts`, clairement identifiées.
- `src/lib/data.ts` : lectures publiques (Server Components).
- `src/lib/supabase/server.ts` : client Supabase serveur (cookies asynchrones Next.js 16).
- `src/lib/supabase.ts` : client Supabase navigateur.

## 5. Sécurité

- Routes `/admin/*` protégées par `src/middleware.ts` (vérifie cookie de session).
- Rôles : ADMIN, MANAGER, EDITOR.
- Validation d’entrée avec Zod (formulaire contact).
- Protection spam : honeypot (`_hp`) sur le formulaire contact.
- Secrets uniquement en variables d’environnement, jamais commitées.
- `.env.example` sans valeurs secrètes.
- RLS à activer sur Supabase (voir DATABASE_SCHEMA.md).
- Montants en `bigint` (centimes FCFA).

## 6. WhatsApp

- Boutons WhatsApp/téléphone visibles (header mobile, footer, fiche produit).
- Sur fiche produit : message prérempli (produit, quantité, disponibilité).
- Numéro configurable via `business_settings` (ou env par défaut).
- Aucun numéro inventé : si non configuré, le bouton n’est pas affiché.

## 7. Paiements (v2 — préparés, non activés)

- MTN Mobile Money, Orange Money, espèces au retrait, carte bancaire (si prestataire).
- Étude Notch Pay / Flutterwave au moment de l’intégration.
- Désactivé sans compte marchand / clés API.
- Aucune transaction simulée. Confirmation serveur obligatoire (webhooks authentifiés, idempotence).

## 8. Performance & accessibilité

- Mobile First, images optimisées (`next/image`), lazy loading.
- Placeholders clairement identifiés (jamais présentés comme des photos réelles).
- Polices Manrope (titres) + Inter (corps) via Google Fonts (display=swap).
- Contrastes palette SYNERGIE (vert profond #145C42, orange #F29A38, crème #FFF8ED, anthracite #252A28).
- Focus clavier visible, labels, textes alternatifs.
- `prefers-reduced-motion` respecté.
- États de chargement, erreurs explicites, pages 404/500.

## 9. Tests

- Unitaires / intégration : Vitest + Testing Library (8 tests passent).
- E2E : Playwright (configuré ; navigateur non supporté sur cette macOS, à exécuter en CI / environnement compatible).
- Lint : ESLint (Next.js).
- TypeScript strict : `tsc --noEmit` propre.

## 10. Dépendances principales

`next`, `react`, `react-dom`, `lucide-react`, `zod`, `clsx`, `tailwind-merge`,
`class-variance-authority`, `@supabase/supabase-js`, `@supabase/ssr`,
`@radix-ui/react-label`, `@radix-ui/react-slot`.
