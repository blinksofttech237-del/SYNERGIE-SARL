# DATABASE_SCHEMA — SYNERGIE SARL

Schéma PostgreSQL (Supabase) pour la version 1 de la plateforme SYNERGIE SARL.
Les montants sont stockés en **centimes FCFA** (type `bigint`), jamais en virgule flottante.

> ⚠️ Aucune donnée réelle n’est inventée. Ce schéma est à déployer sur votre propre
> projet Supabase. Les tables ci-dessous sont celles nécessaires à la v1.

---

## 1. Tables

### profiles
Identité et rôle de chaque utilisateur du back-office.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK, références auth.users | Identifiant utilisateur |
| email | text | | Email |
| full_name | text | | Nom complet |
| role | text | default 'EDITOR' | ADMIN, MANAGER, EDITOR |
| created_at | timestamptz | default now() | |

### categories
Catégories de produits (supermarché et boulangerie).

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| name | text | not null | Ex: "Alimentation", "Pains" |
| slug | text | not null, unique | Ex: "alimentation", "pains" |
| type | text | 'supermarche' \| 'boulangerie' | |
| is_active | boolean | default true | |
| sort_order | integer | default 0 | Ordre d’affichage |

### products
Catalogue produits.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| name | text | not null | |
| description | text | | |
| price_cents | bigint | | Prix en centimes FCFA (null = sur demande) |
| currency | text | default 'XAF' | |
| unit | text | | Ex: "sac de 5 kg", "pièce" |
| category_id | uuid | FK → categories.id | |
| is_featured | boolean | default false | Produit vedette |
| is_available | boolean | default true | Disponible à la vente |
| updated_at | timestamptz | default now() | |

### product_images
Images associées aux produits (Supabase Storage).

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| product_id | uuid | FK → products.id | |
| storage_path | text | not null | Chemin dans le bucket Storage |
| alt_text | text | | Texte alternatif (accessibilité) |
| sort_order | integer | default 0 | |
| is_primary | boolean | default false | Image principale |

### promotions
Offres promotionnelles programmables.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| title | text | not null | |
| description | text | | |
| start_date | timestamptz | not null | Début de validité |
| end_date | timestamptz | not null | Fin de validité |
| conditions | text | | Conditions d’application |
| status | text | 'active'\|'scheduled'\|'expired'\|'archived' | |
| product_id | uuid | FK → products.id (optionnel) | |
| discount_type | text | 'percentage'\|'fixed'\|null | |
| discount_value | numeric | | Valeur de la réduction |
| image | text | | Chemin image Storage |

### business_settings
Coordonnées et informations clés/valeur (téléphone, WhatsApp, adresse, email…).

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| key | text | PK | Ex: "whatsapp", "phone", "address" |
| value | text | not null | Valeur configurée |

### business_hours
Horaires d’ouverture par jour de la semaine.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| day | integer | 0=dimanche … 6=samedi | |
| open_time | time | | Heure d’ouverture |
| close_time | time | | Heure de fermeture |
| is_closed | boolean | default false | |

### gallery_images
Photos de la galerie administrable.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| title | text | | |
| storage_path | text | not null | |
| alt_text | text | | |
| is_published | boolean | default false | |
| sort_order | integer | default 0 | |

### contact_messages
Messages du formulaire de contact.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| name | text | not null | |
| email | text | | |
| phone | text | | |
| message | text | not null | |
| created_at | timestamptz | default now() | |
| is_read | boolean | default false | |

### faqs
Questions / réponses publiées.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| question | text | not null | |
| answer | text | not null | |
| sort_order | integer | default 0 | |
| is_published | boolean | default false | |

### audit_logs
Journal des actions administratives sensibles.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| id | uuid | PK | |
| user_id | uuid | FK → profiles.id | |
| action | text | not null | Ex: "product.create" |
| entity | text | not null | Ex: "products" |
| entity_id | uuid | | |
| details | text | | |
| created_at | timestamptz | default now() | |

---

## 2. Index recommandés

```sql
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_available ON products(is_available);
CREATE INDEX idx_products_featured ON products(is_featured);
CREATE INDEX idx_promotions_dates ON promotions(start_date, end_date);
CREATE INDEX idx_promotions_status ON promotions(status);
CREATE INDEX idx_gallery_published ON gallery_images(is_published);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
```

---

## 3. Row Level Security (RLS)

Toutes les tables sensibles doivent avoir RLS activé. Exemples de politiques :

```sql
-- Lecture publique (site)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lecture publique catégories" ON categories
  FOR SELECT USING (is_active = true);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lecture publique produits" ON products
  FOR SELECT USING (is_available = true);

ALTER TABLE promotions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lecture publique promotions actives" ON promotions
  FOR SELECT USING (status = 'active' AND now() BETWEEN start_date AND end_date);

-- Écriture réservée aux rôles back-office (à affiner selon ADMIN / MANAGER / EDITOR)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Gestion produits back-office" ON products
  FOR ALL USING (auth.uid() IS NOT NULL); -- à restreindre par rôle dans la fonction/trigger

-- contact_messages : insertion publique, lecture admin uniquement
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Insertion publique contact" ON contact_messages
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Lecture admin contact" ON contact_messages
  FOR SELECT USING (auth.uid() IS NOT NULL);
```

> ⚠️ Les permissions doivent être appliquées **côté serveur** et dans **RLS**,
> jamais uniquement par masquage de boutons dans l’interface.

---

## 4. Stockage (Supabase Storage)

Bucket `products` et `gallery` avec politiques de lecture publique et d’écriture
réservée aux utilisateurs authentifiés du back-office.

---

## 5. Migrations

Les migrations doivent être versionnées (fichiers SQL dans `supabase/migrations/`),
exécutées dans l’ordre, et testées sur une base de staging avant production.

Exemple de nommage : `001_initial_schema.sql`, `002_add_audit_logs.sql`.

---

## 6. Sauvegarde et restauration

- Activer les sauvegardes automatiques Supabase (point-in-time recovery si disponible).
- Tester la restauration régulièrement.
- Exporter le schéma (`pg_dump --schema-only`) et les données de référence.
