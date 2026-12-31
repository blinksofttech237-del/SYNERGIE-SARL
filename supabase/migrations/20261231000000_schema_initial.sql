-- SYNERGIE SARL : schéma initial (tables, droits, règles d'accès, stockage).
-- Montants en centimes FCFA (bigint).

-- ───────────── Tables ─────────────

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  full_name text,
  phone text,
  role text not null default 'CUSTOMER' check (role in ('CUSTOMER', 'EDITOR', 'MANAGER', 'ADMIN')),
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type text not null default 'supermarche' check (type in ('supermarche', 'boulangerie')),
  parent_id uuid references public.categories on delete set null,
  image text,
  is_active boolean not null default true,
  sort_order integer not null default 0
);

create table public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price_cents bigint check (price_cents >= 0),
  compare_at_price_cents bigint check (compare_at_price_cents >= 0),
  currency text not null default 'XAF',
  unit text,
  category_id uuid not null references public.categories on delete restrict,
  brand_id uuid references public.brands on delete set null,
  stock_quantity integer check (stock_quantity >= 0), -- null : stock non suivi
  is_featured boolean not null default false,
  is_available boolean not null default true,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products on delete cascade,
  storage_path text not null,
  alt_text text,
  sort_order integer not null default 0,
  is_primary boolean not null default false
);

create table public.promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  start_date timestamptz not null,
  end_date timestamptz not null,
  conditions text,
  status text not null default 'scheduled' check (status in ('active', 'scheduled', 'expired', 'archived')),
  product_id uuid references public.products on delete set null,
  discount_type text check (discount_type in ('percentage', 'fixed')),
  discount_value numeric check (discount_value >= 0),
  image text,
  check (end_date > start_date)
);

create table public.business_settings (
  key text primary key,
  value text not null
);

create table public.business_hours (
  day integer primary key check (day between 0 and 6),
  open_time time,
  close_time time,
  is_closed boolean not null default false
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text,
  storage_path text not null,
  alt_text text,
  is_published boolean not null default false,
  sort_order integer not null default 0
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 30),
  message text not null check (char_length(message) between 5 and 4000),
  created_at timestamptz not null default now(),
  is_read boolean not null default false
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer not null default 0,
  is_published boolean not null default false
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles on delete set null,
  action text not null,
  entity text not null,
  entity_id uuid,
  details text,
  created_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  district text not null,
  landmark text not null,
  phone text not null,
  is_default boolean not null default false
);

create table public.favorites (
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  product_id uuid not null references public.products on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.delivery_zones (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  fee_cents bigint not null check (fee_cents >= 0),
  is_active boolean not null default true
);

create table public.promo_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  discount_value numeric not null check (discount_value > 0),
  start_date timestamptz not null,
  end_date timestamptz not null,
  max_uses integer check (max_uses > 0),
  used_count integer not null default 0,
  is_active boolean not null default true,
  check (discount_type <> 'percentage' or discount_value <= 100),
  check (end_date > start_date)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique default 'SY-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  idempotency_key uuid not null unique,
  user_id uuid references public.profiles on delete set null,
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  phone text not null check (phone ~ '^\+237[26][0-9]{8}$'),
  delivery_method text not null check (delivery_method in ('retrait', 'livraison')),
  district text,
  landmark text,
  delivery_zone_id uuid references public.delivery_zones on delete set null,
  payment_method text not null check (payment_method in ('especes', 'mtn', 'orange', 'carte')),
  subtotal_cents bigint not null check (subtotal_cents >= 0),
  discount_cents bigint not null default 0 check (discount_cents >= 0),
  delivery_fee_cents bigint check (delivery_fee_cents >= 0), -- null : à confirmer
  status text not null default 'nouvelle'
    check (status in ('nouvelle', 'confirmee', 'preparation', 'en_livraison', 'prete', 'terminee', 'annulee')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (delivery_method = 'retrait' or (district is not null and landmark is not null))
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete cascade,
  product_id uuid references public.products on delete set null,
  product_name text not null,
  unit_price_cents bigint not null check (unit_price_cents >= 0),
  quantity integer not null check (quantity between 1 and 99),
  stock_reserved boolean not null default false
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders on delete restrict,
  provider text not null,
  provider_ref text,
  amount_cents bigint not null check (amount_cents >= 0),
  status text not null default 'en_attente' check (status in ('en_attente', 'reussi', 'echoue', 'rembourse')),
  created_at timestamptz not null default now(),
  unique (provider, provider_ref)
);

-- ───────────── Index ─────────────

create index idx_products_category on public.products (category_id);
create index idx_products_brand on public.products (brand_id);
create index idx_products_available on public.products (is_available);
create index idx_products_featured on public.products (is_featured);
create index idx_product_images_product on public.product_images (product_id);
create index idx_promotions_dates on public.promotions (start_date, end_date);
create index idx_promotions_status on public.promotions (status);
create index idx_gallery_published on public.gallery_images (is_published);
create index idx_audit_logs_created on public.audit_logs (created_at desc);
create index idx_audit_logs_user on public.audit_logs (user_id);
create index idx_orders_user on public.orders (user_id, created_at desc);
create index idx_orders_status on public.orders (status, created_at desc);
create index idx_order_items_order on public.order_items (order_id);
create index idx_payments_order on public.payments (order_id);
create index idx_addresses_user on public.addresses (user_id);

-- ───────────── Fonctions et déclencheurs ─────────────

create function public.has_role(variadic roles text[]) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = any (roles));
$$;

-- Tout nouveau compte est un client : les droits du personnel sont attribués par un administrateur.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name', new.phone)
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

insert into public.profiles (id, email, phone)
  select id, email, phone from auth.users on conflict (id) do nothing;

create function public.protect_role() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- auth.uid() est nul depuis l'éditeur SQL et la clé de service (création du premier administrateur).
  if new.role is distinct from old.role and auth.uid() is not null and not public.has_role('ADMIN') then
    raise exception 'Seul un administrateur peut modifier un rôle.';
  end if;
  return new;
end $$;

create trigger protect_profile_role before update on public.profiles
  for each row execute function public.protect_role();

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger touch_products before update on public.products for each row execute function public.touch_updated_at();
create trigger touch_orders before update on public.orders for each row execute function public.touch_updated_at();

-- Une commande annulée remet les articles réservés en stock ; elle ne peut pas être réactivée.
create function public.handle_order_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.status = 'annulee' and new.status <> 'annulee' then
    raise exception 'Une commande annulée ne peut pas être réactivée.';
  end if;
  if new.status = 'annulee' and old.status <> 'annulee' then
    update public.products p set stock_quantity = p.stock_quantity + i.quantity
      from public.order_items i
      where i.order_id = new.id and i.product_id = p.id and i.stock_reserved and p.stock_quantity is not null;
  end if;
  return new;
end $$;

create trigger order_status before update of status on public.orders
  for each row execute function public.handle_order_status();

-- Création d'une commande : prix, disponibilité et stock sont vérifiés ici, jamais côté navigateur.
-- p_lines : [{"id": "<uuid produit>", "qty": 2}]
create function public.create_order(
  p_idempotency_key uuid,
  p_lines jsonb,
  p_name text,
  p_phone text,
  p_delivery text,
  p_payment text default 'especes',
  p_district text default null,
  p_landmark text default null,
  p_user_id uuid default null
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_order_id uuid;
  v_ref text;
  v_subtotal bigint := 0;
  v_line record;
  v_product public.products;
begin
  select ref into v_ref from public.orders where idempotency_key = p_idempotency_key;
  if found then return v_ref; end if;

  if p_lines is null or jsonb_typeof(p_lines) <> 'array' or jsonb_array_length(p_lines) not between 1 and 50 then
    raise exception 'Panier invalide.';
  end if;
  if p_payment <> 'especes' then
    raise exception 'Ce mode de paiement n''est pas encore disponible.';
  end if;

  insert into public.orders (idempotency_key, user_id, customer_name, phone, delivery_method, payment_method, district, landmark, subtotal_cents)
  values (p_idempotency_key, p_user_id, trim(p_name), p_phone, p_delivery, p_payment,
          nullif(trim(p_district), ''), nullif(trim(p_landmark), ''), 0)
  returning id, ref into v_order_id, v_ref;

  -- Tri par produit : évite les interblocages entre commandes simultanées.
  for v_line in
    select (l ->> 'id')::uuid as product_id, sum((l ->> 'qty')::integer)::integer as qty
    from jsonb_array_elements(p_lines) l group by 1 order by 1
  loop
    select * into v_product from public.products where id = v_line.product_id for update;
    if not found or not v_product.is_published or not v_product.is_available or v_product.price_cents is null then
      raise exception 'Produit indisponible : %', v_line.product_id;
    end if;
    if v_line.qty is null or v_line.qty not between 1 and 99 then
      raise exception 'Quantité invalide.';
    end if;
    if v_product.stock_quantity is not null then
      if v_product.stock_quantity < v_line.qty then
        raise exception 'Stock insuffisant : %', v_product.name;
      end if;
      update public.products set stock_quantity = stock_quantity - v_line.qty where id = v_product.id;
    end if;
    insert into public.order_items (order_id, product_id, product_name, unit_price_cents, quantity, stock_reserved)
    values (v_order_id, v_product.id, v_product.name, v_product.price_cents, v_line.qty, v_product.stock_quantity is not null);
    v_subtotal := v_subtotal + v_product.price_cents * v_line.qty;
  end loop;

  update public.orders set subtotal_cents = v_subtotal where id = v_order_id;
  return v_ref;
end $$;

-- Réservée au serveur (clé de service), qui devra limiter la fréquence des appels.
revoke execute on function public.create_order from public, anon, authenticated;
grant execute on function public.create_order to service_role;

-- ───────────── Droits ─────────────

revoke all on all tables in schema public from anon, authenticated;
grant all on all tables in schema public to service_role;

grant select on public.categories, public.brands, public.products, public.product_images, public.promotions,
  public.business_settings, public.business_hours, public.gallery_images, public.faqs, public.delivery_zones
  to anon, authenticated;
grant insert (name, email, phone, message) on public.contact_messages to anon, authenticated;

grant insert, update, delete on public.categories, public.brands, public.products, public.product_images,
  public.promotions, public.business_settings, public.business_hours, public.gallery_images, public.faqs,
  public.delivery_zones to authenticated;
grant select, insert, update, delete on public.addresses, public.favorites, public.promo_codes to authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert on public.audit_logs to authenticated;
grant select on public.orders, public.order_items, public.payments to authenticated;
grant update (status, delivery_fee_cents, delivery_zone_id) on public.orders to authenticated;

-- ───────────── Règles d'accès (RLS) ─────────────

do $$
declare t text;
begin
  foreach t in array array['profiles','categories','brands','products','product_images','promotions','business_settings',
    'business_hours','gallery_images','contact_messages','faqs','audit_logs','addresses','favorites','delivery_zones',
    'promo_codes','orders','order_items','payments']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;

  -- Contenus gérés par le personnel.
  foreach t in array array['categories','brands','products','product_images','promotions','gallery_images','faqs']
  loop
    execute format($p$create policy "personnel" on public.%I for all to authenticated
      using (public.has_role('ADMIN','MANAGER','EDITOR')) with check (public.has_role('ADMIN','MANAGER','EDITOR'))$p$, t);
  end loop;

  -- Paramètres commerciaux : responsables uniquement.
  foreach t in array array['business_settings','business_hours','delivery_zones','promo_codes']
  loop
    execute format($p$create policy "responsables" on public.%I for all to authenticated
      using (public.has_role('ADMIN','MANAGER')) with check (public.has_role('ADMIN','MANAGER'))$p$, t);
  end loop;
end $$;

create policy "lecture publique" on public.categories for select using (is_active);
create policy "lecture publique" on public.brands for select using (true);
create policy "lecture publique" on public.products for select using (is_published);
create policy "lecture publique" on public.product_images for select
  using (exists (select 1 from public.products p where p.id = product_id and p.is_published));
create policy "lecture publique" on public.promotions for select
  using (status in ('active', 'scheduled') and now() between start_date and end_date);
create policy "lecture publique" on public.business_settings for select using (true); -- coordonnées publiques : aucun secret ici
create policy "lecture publique" on public.business_hours for select using (true);
create policy "lecture publique" on public.gallery_images for select using (is_published);
create policy "lecture publique" on public.faqs for select using (is_published);
create policy "lecture publique" on public.delivery_zones for select using (is_active);

create policy "envoi public" on public.contact_messages for insert with check (not is_read);
create policy "lecture responsables" on public.contact_messages for select to authenticated using (public.has_role('ADMIN','MANAGER'));
create policy "traitement responsables" on public.contact_messages for update to authenticated
  using (public.has_role('ADMIN','MANAGER')) with check (public.has_role('ADMIN','MANAGER'));
create policy "suppression responsables" on public.contact_messages for delete to authenticated using (public.has_role('ADMIN','MANAGER'));

create policy "lecture de son profil" on public.profiles for select to authenticated
  using (id = auth.uid() or public.has_role('ADMIN','MANAGER'));
create policy "modification de son profil" on public.profiles for update to authenticated
  using (id = auth.uid() or public.has_role('ADMIN')) with check (id = auth.uid() or public.has_role('ADMIN'));

create policy "ses adresses" on public.addresses for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "ses favoris" on public.favorites for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "lecture commandes" on public.orders for select to authenticated
  using (user_id = auth.uid() or public.has_role('ADMIN','MANAGER'));
create policy "suivi par les responsables" on public.orders for update to authenticated
  using (public.has_role('ADMIN','MANAGER')) with check (public.has_role('ADMIN','MANAGER'));
create policy "lecture des articles" on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id)); -- hérite des règles de orders
create policy "lecture des paiements" on public.payments for select to authenticated using (public.has_role('ADMIN','MANAGER'));

create policy "lecture administrateur" on public.audit_logs for select to authenticated using (public.has_role('ADMIN'));
create policy "écriture personnel" on public.audit_logs for insert to authenticated
  with check (user_id = auth.uid() and public.has_role('ADMIN','MANAGER','EDITOR'));

-- ───────────── Stockage des images ─────────────

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('products', 'products', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('gallery', 'gallery', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "images gérées par le personnel" on storage.objects for all to authenticated
  using (bucket_id in ('products', 'gallery') and public.has_role('ADMIN','MANAGER','EDITOR'))
  with check (bucket_id in ('products', 'gallery') and public.has_role('ADMIN','MANAGER','EDITOR'));

-- ───────────── Rayons de départ (aucun produit ni prix) ─────────────

insert into public.categories (name, slug, type, sort_order) values
  ('Épicerie', 'epicerie', 'supermarche', 1),
  ('Boissons', 'boissons', 'supermarche', 2),
  ('Produits frais', 'produits-frais', 'supermarche', 3),
  ('Hygiène', 'hygiene', 'supermarche', 5),
  ('Beauté et cosmétiques', 'beaute-cosmetiques', 'supermarche', 6),
  ('Entretien', 'entretien', 'supermarche', 7),
  ('Maison', 'maison', 'supermarche', 8),
  ('Pains', 'pains', 'boulangerie', 9),
  ('Viennoiseries', 'viennoiseries', 'boulangerie', 10),
  ('Pâtisseries', 'patisseries', 'boulangerie', 11);

insert into public.categories (name, slug, type, sort_order, parent_id)
  select 'Produits laitiers', 'produits-laitiers', 'supermarche', 4, id from public.categories where slug = 'produits-frais';
