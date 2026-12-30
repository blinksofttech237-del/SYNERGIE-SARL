# TÂCHES RESTANTES — SYNERGIE SARL

Ce fichier recense les actions à effectuer avant mise en production.
À transformer en [issue GitHub](https://github.com/blinksofttech237-del/SYNERGIE-SARL/issues) pour suivi.

---

## 1. Informations réelles à fournir (indispensable — ne pas inventer)

| Élément | Où configurer | Statut |
|---------|---------------|--------|
| Numéro de téléphone | `business_settings` / `.env.local` | ⏳ À fournir |
| Numéro WhatsApp | `business_settings` / `.env.local` | ⏳ À fournir |
| Adresse complète à Dschang | `business_settings` / `.env.local` | ⏳ À fournir |
| Horaires d'ouverture réels | `business_settings` / `.env.local` | ⏳ À fournir |
| Email de contact | `business_settings` / `.env.local` | ⏳ À fournir |
| Clés Supabase (URL + ANON_KEY) | `.env.local` + Vercel | ⏳ À créer |
| Logo officiel (si disponible) | `public/images/` | ⏳ À fournir |

---

## 2. Photos réelles à prendre (voir PHOTOS_GUIDE.md)

- [ ] Façade extérieure + enseigne SYNERGIE
- [ ] Intérieur supermarché (rayons alimentation, boissons, épicerie, frais, laitiers, hygiène, entretien)
- [ ] Boulangerie (vitrine, baguettes, viennoiseries, pâtisseries)
- [ ] Produits vedettes (riz 5 kg, huile 2 L, eau, savon, baguette)
- [ ] Caisse / comptoir + équipe (avec autorisation)
- [ ] Compresser chaque image < 200 Ko
- [ ] Uploader dans `public/images/` puis configurer dans l'admin

---

## 3. Déploiement

- [ ] Créer le projet sur [Vercel](https://vercel.com) et connecter ce dépôt GitHub
- [ ] Ajouter les variables d'environnement depuis `.env.example`
- [ ] Créer le projet [Supabase](https://supabase.com) (si base de données réelle souhaitée)
- [ ] Exécuter les migrations SQL (voir `DATABASE_SCHEMA.md`)
- [ ] Activer RLS et politiques de stockage sur Supabase
- [ ] Déployer en production
- [ ] Vérifier le site sur mobile Android et ordinateur

---

## 4. Paiements (version 2 — pas encore activés)

- [ ] Étudier Notch Pay et Flutterwave (disponibilité au Cameroun, frais, conditions)
- [ ] Ouvrir un compte marchand MTN Mobile Money / Orange Money
- [ ] Configurer les clés API et webhooks authentifiés
- [ ] Activer le panier et les commandes (idempotence, vérification serveur, remboursements)

---

## 5. SEO et visibilité locale

- [ ] Créer le [Google Business Profile](https://www.google.com/business/) de SYNERGIE à Dschang
- [ ] Configurer la [Google Search Console](https://search.google.com/search-console/)
- [ ] Vérifier les métadonnées et données structurées Schema.org avec les infos réelles
- [ ] Aucun faux avis à publier

---

## 6. Sécurité

- [ ] Ne jamais committer de secrets (`.env` doit rester local)
- [ ] Vérifier les routes `/admin/*` protégées (middleware + RLS)
- [ ] Tester les connexions mobiles lentes (connexions Cameroun)
- [ ] Prévoir sauvegardes et restauration de la base de données Supabase

---

## Comment créer l'issue sur GitHub

1. Allez sur https://github.com/blinksofttech237-del/SYNERGIE-SARL/issues
2. Cliquez sur "New issue"
3. Titre : `Tâches restantes avant déploiement production — SYNERGIE SARL`
4. Copiez-collez le contenu de ce fichier (`TASKS_RESTANTES.md`)
5. Ajoutez les labels appropriés (ex: `production`, `deploiement`, `photos`, `coordonnees`)
6. Assignez les personnes concernées

---

*Mis à jour le : à compléter lors de la création de l'issue*
