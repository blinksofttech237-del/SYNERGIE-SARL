import type {
  Category,
  Product,
  Promotion,
  BusinessSetting,
  BusinessHour,
  GalleryImage,
  FAQ,
} from "@/types";

/**
 * DONNÉES DE DÉMONSTRATION UNIQUEMENT.
 * Ces données ne sont PAS des données réelles de SYNERGIE SARL.
 * Elles servent à faire fonctionner le site avant configuration de Supabase.
 * À remplacer par de vraies données via l'administration ou Supabase.
 */
export const DEMO_MODE = true;

export const DEMO_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Alimentation", slug: "alimentation", type: "supermarche", is_active: true, sort_order: 1 },
  { id: "cat-2", name: "Boissons", slug: "boissons", type: "supermarche", is_active: true, sort_order: 2 },
  { id: "cat-3", name: "Épicerie", slug: "epicerie", type: "supermarche", is_active: true, sort_order: 3 },
  { id: "cat-4", name: "Produits laitiers", slug: "produits-laitiers", type: "supermarche", is_active: true, sort_order: 4 },
  { id: "cat-5", name: "Produits frais", slug: "produits-frais", type: "supermarche", is_active: true, sort_order: 5 },
  { id: "cat-6", name: "Hygiène et beauté", slug: "hygiene-beaute", type: "supermarche", is_active: true, sort_order: 6 },
  { id: "cat-7", name: "Entretien ménager", slug: "entretien-menager", type: "supermarche", is_active: true, sort_order: 7 },
  { id: "cat-8", name: "Pains", slug: "pains", type: "boulangerie", is_active: true, sort_order: 8 },
  { id: "cat-9", name: "Viennoiseries", slug: "viennoiseries", type: "boulangerie", is_active: true, sort_order: 9 },
  { id: "cat-10", name: "Pâtisseries", slug: "patisseries", type: "boulangerie", is_active: true, sort_order: 10 },
  { id: "cat-11", name: "Autres produits", slug: "autres-produits", type: "supermarche", is_active: true, sort_order: 11 },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Riz parfumé 5 kg",
    description: "Riz de qualité, emballage 5 kg.",
    price_cents: 450000,
    currency: "XAF",
    unit: "sac de 5 kg",
    category_id: "cat-1",
    is_featured: true,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
  {
    id: "prod-2",
    name: "Huile végétale 2 L",
    description: "Bouteille d'huile végétale 2 litres.",
    price_cents: 220000,
    currency: "XAF",
    unit: "bouteille de 2 L",
    category_id: "cat-3",
    is_featured: true,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
  {
    id: "prod-3",
    name: "Sachet d'eau (x24)",
    description: "Carton de 24 sachets d'eau 50 cl.",
    price_cents: 250000,
    currency: "XAF",
    unit: "carton de 24",
    category_id: "cat-2",
    is_featured: false,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
  {
    id: "prod-4",
    name: "Savon de Marseille",
    description: "Pain de savon 200 g.",
    price_cents: 8000,
    currency: "XAF",
    unit: "unité",
    category_id: "cat-6",
    is_featured: false,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
  {
    id: "prod-5",
    name: "Baguette traditionnelle",
    description: "Baguette fraîche de la boulangerie.",
    price_cents: 15000,
    currency: "XAF",
    unit: "pièce",
    category_id: "cat-8",
    is_featured: true,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
  {
    id: "prod-6",
    name: "Pain au chocolat",
    description: "Viennoiserie pur beurre.",
    price_cents: 25000,
    currency: "XAF",
    unit: "pièce",
    category_id: "cat-9",
    is_featured: false,
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [],
  },
];

export const DEMO_PROMOTIONS: Promotion[] = [
  {
    id: "promo-1",
    title: "Promotion lancement",
    description: "Offre de bienvenue sur les produits de première nécessité.",
    start_date: new Date().toISOString(),
    end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    conditions: "Dans la limite des stocks disponibles.",
    status: "active",
    product_id: null,
    discount_type: null,
    discount_value: null,
    image: null,
  },
];

export const DEMO_BUSINESS_SETTINGS: BusinessSetting[] = [
  { key: "phone", value: "" },
  { key: "whatsapp", value: "" },
  { key: "email", value: "contact@synergie.cm" },
  { key: "address", value: "Dschang, Ouest, Cameroun" },
  { key: "name", value: "SYNERGIE SARL" },
  { key: "tagline", value: "Tout ce dont vous avez besoin, au même endroit." },
];

export const DEMO_BUSINESS_HOURS: BusinessHour[] = [
  { day: 1, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 2, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 3, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 4, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 5, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 6, open_time: "08:00", close_time: "20:00", is_closed: false },
  { day: 0, open_time: null, close_time: null, is_closed: true },
];

export const DEMO_GALLERY: GalleryImage[] = [];

export const DEMO_FAQS: FAQ[] = [
  {
    id: "faq-1",
    question: "Où se trouve le supermarché ?",
    answer: "À Dschang, dans l'Ouest du Cameroun. L'adresse complète est disponible sur la page Contact.",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "faq-2",
    question: "Quels sont vos horaires ?",
    answer: "Ouvert du lundi au samedi de 8h à 20h. Fermé le dimanche.",
    sort_order: 2,
    is_published: true,
  },
  {
    id: "faq-3",
    question: "Pouvez-vous confirmer la disponibilité d'un produit ?",
    answer: "Oui, contactez-nous par WhatsApp ou téléphone depuis la fiche produit.",
    sort_order: 3,
    is_published: true,
  },
];
