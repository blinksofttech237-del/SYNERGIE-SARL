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
  { id: "cat-3", name: "Épicerie", slug: "epicerie", type: "supermarche", is_active: true, sort_order: 1, image: "/images/photos/rayon-epicerie.jpg" },
  { id: "cat-2", name: "Boissons", slug: "boissons", type: "supermarche", is_active: true, sort_order: 2, image: "/images/photos/rayon-boissons.jpg" },
  { id: "cat-5", name: "Produits frais", slug: "produits-frais", type: "supermarche", is_active: true, sort_order: 3, image: "/images/photos/rayon-produits-frais.jpg" },
  { id: "cat-4", name: "Produits laitiers", slug: "produits-laitiers", type: "supermarche", is_active: true, sort_order: 4, parent_id: "cat-5" },
  { id: "cat-6", name: "Hygiène", slug: "hygiene", type: "supermarche", is_active: true, sort_order: 5 },
  { id: "cat-12", name: "Beauté et cosmétiques", slug: "beaute-cosmetiques", type: "supermarche", is_active: true, sort_order: 6, image: "/images/photos/rayon-beaute-cosmetiques.jpg" },
  { id: "cat-7", name: "Entretien", slug: "entretien", type: "supermarche", is_active: true, sort_order: 7, image: "/images/photos/rayon-entretien.jpg" },
  { id: "cat-13", name: "Maison", slug: "maison", type: "supermarche", is_active: true, sort_order: 8 },
  { id: "cat-8", name: "Pains", slug: "pains", type: "boulangerie", is_active: true, sort_order: 9 },
  { id: "cat-9", name: "Viennoiseries", slug: "viennoiseries", type: "boulangerie", is_active: true, sort_order: 10, image: "/images/photos/rayon-viennoiseries.jpg" },
  { id: "cat-10", name: "Pâtisseries", slug: "patisseries", type: "boulangerie", is_active: true, sort_order: 11 },
];

/** Produits photographiés (voir /credits). Aucun prix inventé : « Prix sur demande ». */
function photoProduct(
  id: string, name: string, brand: string | null, unit: string,
  category_id: string, is_featured: boolean, path: string,
): Product {
  return {
    id, name, brand, unit, category_id, is_featured,
    description: null,
    price_cents: null,
    currency: "XAF",
    is_available: true,
    updated_at: new Date().toISOString(),
    images: [{ id: `${id}-img`, product_id: id, storage_path: path, alt_text: name, sort_order: 0, is_primary: true }],
  };
}

export const DEMO_PRODUCTS: Product[] = [
  photoProduct("off-0853148003002", "Eau minérale Supermont 1,5 L", "Supermont", "bouteille de 1,5 L", "cat-2", true, "/images/packs/0853148003002.jpg"),
  photoProduct("off-6176000001096", "Eau minérale Madiba 1,5 L", "Madiba", "bouteille de 1,5 L", "cat-2", false, "/images/packs/6176000001096.jpg"),
  photoProduct("off-6174000001573", "Boisson Top Ananas 1 L", "Top", "bouteille de 1 L", "cat-2", true, "/images/packs/6174000001573.jpg"),
  photoProduct("off-6174000001566", "Boisson Top Pamplemousse 1 L", "Top", "bouteille de 1 L", "cat-2", false, "/images/packs/6174000001566.jpg"),
  photoProduct("off-9501100001931", "D'jino cocktail de fruits 1 L", "D'jino", "bouteille de 1 L", "cat-2", false, "/images/packs/9501100001931.jpg"),
  photoProduct("off-5449000054227", "Coca-Cola 1 L", "Coca-Cola", "bouteille de 1 L", "cat-2", false, "/images/packs/5449000054227.jpg"),
  photoProduct("off-6171100000017", "Huile Mayor 1 L", "Mayor", "bouteille de 1 L", "cat-3", true, "/images/packs/6171100000017.jpg"),
  photoProduct("off-6171100130028", "Huile Oléo 1 L", "Novia", "bouteille de 1 L", "cat-3", false, "/images/packs/6171100130028.jpg"),
  photoProduct("off-6171100014526", "Pâte à tartiner Tartina", "Chococam", "pot", "cat-3", true, "/images/packs/6171100014526.jpg"),
  photoProduct("off-6171100014410", "Cacao en poudre Matinal 400 g", "Matinal", "pot de 400 g", "cat-3", true, "/images/packs/6171100014410.jpg"),
  photoProduct("off-6033000382498", "Riz Bijou fortifié", "Bijou", "sac", "cat-3", false, "/images/packs/6033000382498.jpg"),
  photoProduct("off-6181001998061", "Mayonnaise Calvé 450 ml", "Calvé", "bocal de 450 ml", "cat-3", false, "/images/packs/6181001998061.jpg"),
  photoProduct("off-8901035054087", "Thé Victoria 50 g", "Victoria", "boîte de 50 g", "cat-3", false, "/images/packs/8901035054087.jpg"),
  photoProduct("off-8901719101014", "Biscuits Parle-G", "Parle", "paquet", "cat-3", false, "/images/packs/8901719101014.jpg"),
  photoProduct("off-6194000802123", "Margarine Jadida 900 g", "Jadida", "pot de 900 g", "cat-4", false, "/images/packs/6194000802123.jpg"),
  photoProduct("off-0735745796115", "Lait de toilette Aloe vera 500 ml", "Frank LeBlond", "flacon de 500 ml", "cat-12", true, "/images/packs/0735745796115.jpg"),
  photoProduct("off-0735745796122", "Lait de toilette Jojoba 500 ml", "Frank LeBlond", "flacon de 500 ml", "cat-12", false, "/images/packs/0735745796122.jpg"),
  photoProduct("off-6181100380040", "Dentifrice enfant Tutti-Frutti 50 ml", "Hello Kitty", "tube de 50 ml", "cat-6", false, "/images/packs/6181100380040.jpg"),
  photoProduct("off-0617600011041", "Savon à l'huile rouge et curcuma 200 g", "Kopacre", "pain de 200 g", "cat-6", false, "/images/packs/0617600011041.jpg"),
  photoProduct("off-6177000012846", "Antiseptique liquide Dellidel 100 ml", "Dellidel", "flacon de 100 ml", "cat-6", false, "/images/packs/6177000012846.jpg"),
  photoProduct("frais-tomates", "Tomates fraîches", null, "au kilo", "cat-5", true, "/images/photos/tomates.jpg"),
  photoProduct("frais-avocats", "Avocats", null, "à la pièce", "cat-5", true, "/images/photos/avocats.jpg"),
  photoProduct("frais-ananas", "Ananas", null, "à la pièce", "cat-5", false, "/images/photos/ananas.jpg"),
  photoProduct("frais-croissant", "Croissant", null, "à la pièce", "cat-9", false, "/images/photos/croissant.jpg"),
  {
    id: "prod-1",
    name: "Riz parfumé 5 kg",
    description: "Riz de qualité, emballage 5 kg.",
    price_cents: 450000,
    currency: "XAF",
    unit: "sac de 5 kg",
    category_id: "cat-3",
    is_featured: false,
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
    is_featured: false,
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
  { key: "email", value: "" },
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
