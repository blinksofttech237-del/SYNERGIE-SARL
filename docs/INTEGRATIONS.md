# Intégrations à réaliser

La boutique fonctionne sans serveur de commandes : panier, favoris, profil et historique sont
stockés dans le navigateur (`src/lib/store.ts`). Aucun paiement ni envoi n'est simulé.

## Base de données et comptes (Supabase)
- Schéma : `supabase/migrations/20261231000000_schema_initial.sql` (il complète `DATABASE_SCHEMA.md` et fait foi).
- Fonction `create_order` : prête, réservée à la clé de service ; l'API ci-dessous devra l'appeler.
- Premier administrateur : créer le compte dans Authentication, puis dans l'éditeur SQL
  `update public.profiles set role = 'ADMIN' where email = '…';`
- Brancher `src/lib/data.ts` (voir `DATABASE_SCHEMA.md`), ajouter `brand` et `compare_at_price_cents` aux produits, `parent_id` et `image` aux catégories.
- Auth clients (téléphone +237 par OTP) : inscription, connexion, profil, historique synchronisé.

## Commandes (API à créer)
- `POST /api/orders` : `{ lines:[{id,qty}], delivery, address, phone, payment }`, clé d'idempotence.
  Le serveur recalcule les prix, vérifie et réserve le stock. Ne jamais faire confiance au total du navigateur.
- `GET /api/orders/:ref` : statut pour le suivi de livraison (accès limité au propriétaire).

## Paiements
- MTN MoMo Collections, Orange Money Web Payment, ou agrégateur (Notch Pay, Flutterwave).
- `POST /api/payments/init` et webhook `POST /api/payments/callback` : signature vérifiée, montant revérifié, idempotent.
- Activer ensuite les modes dans `PAYMENT_METHODS` (`src/lib/checkout.ts`).

## Plus tard (nécessite les points ci-dessus)
Codes promo, fidélité, recommandations, « achetés ensemble », relance de panier (avec consentement),
administration des stocks, commandes, clients, livraisons, paiements et statistiques.
