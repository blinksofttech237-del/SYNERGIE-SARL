# PROJECT_PLAN — SYNERGIE SARL

**Entreprise :** SYNERGIE SARL — Dschang, Ouest du Cameroun  
**Activité :** Supermarché généraliste + boulangerie intégrée  
**Objectif v1 :** Attirer les clients vers le point de vente, faciliter les contacts (WhatsApp/téléphone), présenter catalogue, promotions, horaires, localisation. Pas de panier ni paiement en ligne au lancement.  
**Cible :** Smartphones Android, WhatsApp, connexions mobiles parfois instables.

---

## 1. Audit initial

Le dépôt `/Users/benjo/SYNERGIE SARL` est vide. Aucun fichier, aucun dépôt git, aucune dépendance, aucune configuration existante. Tout est à construire de zéro.

## 2. Stack technique retenue

| Couche | Choix | Justification |
|--------|-------|---------------|
| Framework | Next.js 15 (App Router), React 19, TypeScript strict | Stable, performant, SEO, server components |
| Styling | Tailwind CSS + shadcn/ui + Lucide React | Cohérent, accessible, maintenable |
| Validation | Zod | Sécurité des formulaires |
| Base de données | Supabase PostgreSQL (Auth, Storage, RLS) | Hébergé, RLS native, storage d'images, auth intégré |
| Versioning | GitHub | Dépôt source |
| Hébergement | Vercel | Next.js natif, edge, déploiement simple |
| Tests | Vitest + Testing Library (unit/intégration), Playwright (E2E) | Couverture fonctionnelle |
| Icônes | Lucide React | Légère, cohérente |
| Images | next/image (optimisation) | Performance mobile |
| Langues | FR (défaut) | Marché camerounais francophone |

**Versions cibles (stables, à confirmer à l'initialisation) :** Next.js 15, React 19, TypeScript 5, Tailwind 4, Supabase JS @supabase/supabase-js @supabase/ssr.

## 3. Architecture des routes (App Router)

### Public
- `/` — Accueil (hero, valeur, supermarché/boulangerie, catégories, produits vedettes, promotions, nouveautés, galerie, infos pratiques, localisation, footer)
- `/supermarche` — Catalogue, catégories, recherche, filtres
- `/supermarche/[slug]` — Fiche produit (bouton WhatsApp prérempli)
- `/boulangerie` — Présentation boulangerie, pains, viennoiseries, pâtisseries (si confirmés)
- `/promotions` — Offres actives, dates, conditions
- `/a-propos` — Présentation, engagements (sans inventer l'histoire)
- `/galerie` — Photos optimisées, administrables
- `/contact` — Téléphone, WhatsApp, adresse, horaires, carte, formulaire
- `/faq` — Questions/réponses administrables
- `/connexion`, `/inscription` — Auth (Supabase)
- `/404`, `/500` — Pages d'erreur

### Back-office (protégé, rôles serveur)
- `/admin` — Dashboard, indicateurs mesurés
- `/admin/produits` — CRUD produits, images, prix, catégories, disponibilité
- `/admin/categories` — CRUD catégories
- `/admin/promotions` — CRUD promotions, calendrier
- `/admin/contenus` — Bannières, galerie, FAQ, coordonnées, horaires
- `/admin/utilisateurs` — Gestion utilisateurs et rôles
- `/admin/journal` — Journal des actions sensibles

## 4. Modèle de données (tables v1)

- `profiles` (id, email, full_name, role, created_at)
- `categories` (id, name, slug, type: 'supermarche'|'boulangerie', is_active, sort_order)
- `products` (id, name, description, price_cents (bigint), currency 'XAF', unit, category_id, is_featured, is_available, updated_at)
- `product_images` (id, product_id, storage_path, alt_text, sort_order, is_primary)
- `promotions` (id, title, description, start_date, end_date, conditions, status, product_id, discount_type, discount_value, image)
- `business_settings` (key, value) — téléphone, whatsapp, adresse, email, horaires, etc.
- `business_hours` (day, open_time, close_time, is_closed)
- `gallery_images` (id, title, storage_path, alt_text, is_published, order)
- `contact_messages` (id, name, email, phone, message, created_at, is_read)
- `faqs` (id, question, answer, order, is_published)
- `audit_logs` (id, user_id, action, entity, entity_id, details, created_at)

**Montants stockés en `bigint` (centimes FCFA), jamais en float.**

## 5. Sécurité

- Routes `/admin/*` protégées côté serveur (middleware + vérification rôle)
- RLS Supabase sur toutes les tables sensibles
- Validation Zod sur tous les formulaires
- Protection spam (honeypot + rate limiting simple) sur le formulaire contact
- Secrets uniquement en variables d'environnement, jamais commitées
- `.env.example` sans valeurs secrètes

## 6. WhatsApp

- Boutons WhatsApp/téléphone visibles sur toutes les pages (footer/header mobile)
- Sur fiche produit : message prérempli (produit, quantité, demande de disponibilité)
- Numéro configurable depuis l'administration (pas de numéro inventé)

## 7. SEO / Visibilité locale

- Métadonnées dynamiques, Open Graph, sitemap, robots.txt, URLs propres, canoniques
- Données structurées Schema.org (LocalBusiness, Supermarket, Bakery) avec infos vérifiées uniquement
- Préparation Google Search Console et Google Business Profile (documentation)
- Aucun faux avis

## 8. Paiements (préparation v2 uniquement)

- Intégration future MTN Mobile Money, Orange Money, espèces au retrait
- Étude Notch Pay / Flutterwave au moment de l'intégration
- Désactivé tant qu'aucun compte marchand / clés API
- Aucun simulateur de transaction

## 9. Rôles et permissions

- ADMIN : contrôle complet
- MANAGER : gestion commerciale (produits, promotions, stocks)
- EDITOR : contenus (bannières, galerie, FAQ, coordonnées, horaires)
- Permissions appliquées côté serveur + RLS, jamais uniquement masquage UI

## 10. Livrables

- Site public responsive (mobile + desktop)
- Catalogue supermarché + espace boulangerie
- Promotions (CRUD, programmation, statut)
- Contact WhatsApp + téléphone + localisation
- Back-office sécurisé (dashboard, CRUD, utilisateurs, journal)
- Architecture documentée (ARCHITECTURE.md, DATABASE_SCHEMA.md)
- README.md, DEPLOYMENT.md, ADMIN_GUIDE.md, .env.example
- Tests unitaires, d'intégration et E2E
- Préparation GitHub + Vercel (déploiement non prétendu tant qu'effectué)

## 11. Risques et atténuation

| Risque | Atténuation |
|--------|-------------|
| Pas de logo officiel | Proposition provisoire clairement identifiée, facilement remplaçable |
| Pas de numéro WhatsApp réel | Champ configurable en admin, placeholder documenté |
| Pas de clés Supabase | Intégration préparée, variables documentées, pas de valeurs inventées |
| Connexions mobiles instables | Images optimisées, next/image, lazy loading, poids minimal |
| Données de démo confondues avec réelles | Marquage explicite "DONNÉES DE DÉMONSTRATION" |

## 12. Planning indicatif — État d’avancement

1. Audit + plan ✅ TERMINÉ (dépôt vide, projet créé de zéro)
2. Initialisation Next.js 16 + Tailwind 4 + design system ✅ TERMINÉ
3. Modèle de données + migrations Supabase ✅ PRÉPARÉ (DATABASE_SCHEMA.md, mode démo si non configuré)
4. Composants UI partagés ✅ TERMINÉ (button, card, input, label, image-placeholder, whatsapp-button, icône WhatsApp)
5. Pages publiques ✅ TERMINÉ (accueil, supermarché, catalogue, fiche produit, boulangerie, promotions, à propos, galerie, contact, FAQ, 404, 500)
6. Auth + back-office ✅ TERMINÉ (connexion démo, middleware protection, dashboard, CRUD produits/catégories/promotions, contenus, utilisateurs, journal)
7. Tests ✅ TERMINÉ (8 tests unitaires Vitest passent ; E2E Playwright écrit, navigateur non supporté sur cette macOS)
8. Documentation ✅ TERMINÉ (README, ARCHITECTURE, DATABASE_SCHEMA, DEPLOYMENT, ADMIN_GUIDE, .env.example)

## 13. Déploiement

Non effectué à ce jour. Préparé (DEPLOYMENT.md, .env.example, build Next.js réussi).
À réaliser sur GitHub + Vercel lorsque les coordonnées réelles et le projet Supabase seront disponibles.

---

*Document mis à jour au fur et à mesure de l'avancement.*