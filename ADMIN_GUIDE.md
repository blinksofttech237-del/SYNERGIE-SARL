# ADMIN_GUIDE — SYNERGIE SARL

Guide d’utilisation du back-office d’administration de SYNERGIE SARL.

## 1. Accès

URL : `/admin` (après connexion sur `/connexion`).

En mode démonstration, connectez-vous avec n’importe quel identifiant : un compte
administrateur démo est créé automatiquement. Aucune donnée réelle n’est transmise.

> En production (Supabase configuré), la connexion déléguée à Supabase Auth remplacera
> ce mode démo.

## 2. Rôles

| Rôle | Permissions |
|------|-------------|
| ADMIN | Contrôle complet du back-office. |
| MANAGER | Gestion commerciale : produits, promotions, stocks. |
| EDITOR | Gestion des contenus autorisés : bannières, galerie, FAQ, coordonnées, horaires. |

Les permissions sont appliquées côté serveur et (avec Supabase) dans RLS, jamais
uniquement par masquage de boutons.

## 3. Tableau de bord

Vue d’ensemble : nombre de produits, catégories, promotions actives, dernière mise à jour.
Indicateurs réellement mesurés depuis les données configurées.

## 4. Gestion des produits

- `/admin/produits` : liste du catalogue (nom, catégorie, prix FCFA, unité, disponibilité, vedette).
- Nouveau produit : `/admin/produits/nouveau`.
- Modifier : cliquez sur "Voir" depuis la liste.

Champs : nom, description, image, catégorie, prix en FCFA, unité/format, disponibilité, mise en avant.

⚠️ En mode démo, les modifications ne sont pas persistées. Connectez Supabase pour activer le CRUD réel.

## 5. Gestion des catégories

- `/admin/categories` : liste des catégories supermarché et boulangerie.
- Distinction : `supermarche` (alimentation, boissons, épicerie, produits laitiers, produits frais, hygiène et beauté, entretien ménager, autres) et `boulangerie` (pains, viennoiseries, pâtisseries — à confirmer).

## 6. Gestion des promotions

- `/admin/promotions` : liste avec dates de début/fin et statut.
- Statuts : active, programmée, expirée, archivée.
- Une offre expirée n’est jamais présentée comme active sur le site public.
- Champs : titre, description, dates de validité, conditions, produit lié, type et valeur de réduction, image.

## 7. Gestion des contenus

- `/admin/contenus` :
  - **FAQ** : questions et réponses administrables, ordre d’affichage.
  - **Galerie** : photos optimisées, texte alternatif, publication.
  - **Coordonnées & horaires** : téléphone, WhatsApp, adresse, email, horaires d’ouverture.

## 8. Gestion des utilisateurs et rôles

- `/admin/utilisateurs` : liste des utilisateurs, attribution des rôles (ADMIN / MANAGER / EDITOR).

## 9. Journal des actions

- `/admin/journal` : journalisation des actions administratives sensibles (connexion, création/modification/suppression de produit, promotion, coordonnées, rôles).

## 10. WhatsApp et téléphone

- Le numéro WhatsApp et le téléphone s’affichent sur le site public (header, footer, contact, fiche produit).
- Ils sont configurables dans l’administration (table `business_settings`).
- Sur une fiche produit, le message WhatsApp est prérempli avec le produit, la quantité et une demande de disponibilité.

## 11. Paiements

Désactivés en v1. Aucune fonction de panier ou de paiement en ligne n’est activée.
Préparés pour la v2 (MTN Mobile Money, Orange Money, espèces au retrait, carte bancaire si le prestataire le permet).

## 12. Sécurité

- Ne partagez pas vos identifiants de connexion.
- Les routes `/admin/*` sont protégées.
- Aucune donnée secrète n’est stockée dans le code.

## 13. Support

Pour toute question sur l’administration, contactez le responsable technique de SYNERGIE SARL.
