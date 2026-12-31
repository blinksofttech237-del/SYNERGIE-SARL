export type ProductCategoryType = "supermarche" | "boulangerie";

export interface Category {
  id: string;
  name: string;
  slug: string;
  type: ProductCategoryType;
  is_active: boolean;
  sort_order: number;
  product_count?: number;
  parent_id?: string | null;
  image?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price_cents: number | null; // stocké en centimes FCFA, null = prix sur demande
  currency: string;
  brand?: string | null;
  compare_at_price_cents?: number | null; // ancien prix si promotion
  unit: string | null;
  category_id: string;
  is_featured: boolean;
  is_available: boolean;
  updated_at: string;
  images?: ProductImage[];
  category?: Category;
}

export interface ProductImage {
  id: string;
  product_id: string;
  storage_path: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface Promotion {
  id: string;
  title: string;
  description: string | null;
  start_date: string;
  end_date: string;
  conditions: string | null;
  status: "active" | "scheduled" | "expired" | "archived";
  product_id: string | null;
  discount_type: "percentage" | "fixed" | null;
  discount_value: number | null;
  image: string | null;
  product?: Product;
}

export interface BusinessSetting {
  key: string;
  value: string;
}

export interface BusinessHour {
  day: number; // 0 = dimanche ... 6 = samedi
  open_time: string | null;
  close_time: string | null;
  is_closed: boolean;
}

export interface GalleryImage {
  id: string;
  title: string | null;
  storage_path: string;
  alt_text: string | null;
  is_published: boolean;
  sort_order: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  is_published: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  created_at: string;
  is_read: boolean;
}

export interface AuditLog {
  id: string;
  user_id: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
  details: string | null;
  created_at: string;
}

export interface UserRole {
  id: string;
  name: "ADMIN" | "MANAGER" | "EDITOR";
  description: string | null;
}

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: string;
  created_at: string;
}
