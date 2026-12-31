# Audit du projet et corrections (décembre 2026)

## Problèmes constatés avant la refonte
| Priorité | Problème | État |
|---|---|---|
| Critique | Toutes les fiches produits renvoyaient une erreur 404 (`params` non attendu) | Corrigé |
| Critique | Connexion administrateur sans mot de passe, ouverte en production | Fermée par défaut |
| Critique | Le formulaire de contact annonçait un envoi qui n'avait pas lieu | Corrigé (message honnête) |
| Haute | Recherche et filtres par catégorie sans effet | Corrigé |
| Haute | Liens produits de l'accueil vers une route inexistante | Corrigé |
| Haute | Liens WhatsApp sans numéro | Corrigé |
| Haute | Aucun panier ni parcours de commande | Ajouté (sans paiement) |
| Moyenne | Horaires contradictoires (« sur rendez-vous » / « fermé ») | Source unique |
| Moyenne | Mode sombre rendant le texte peu lisible ; polices chargées deux fois | Corrigé |
| Moyenne | Navigation mobile limitée, menu chargé | Barre inférieure, menu par rayons |

## Restant à faire
- Contenus : photos réelles, logo officiel, marques, prix et stocks réels, numéros, zones et frais de livraison, textes légaux.
- Serveur : comptes clients, réception des commandes, paiements, suivi, administration persistante (voir `INTEGRATIONS.md`).
- Qualité : 8 erreurs ESLint antérieures (`card`, `input`, `tabs`, `error`),
  mesure des performances, vérification sur tablette et sur un téléphone Android réel.
