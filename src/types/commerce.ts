export type LocalizedProduct = {
  product_id: string;
  sku: string;
  product_slug: string;
  name_en: string;
  name_kn?: string;
  name_hi?: string;
  name?: string;
  description_en?: string;
  description_kn?: string;
  description_hi?: string;
  description?: string;
  category_ids: string[];
  brand?: string;
  product_images?: string[];
  origin?: string;
  ingredients?: string;
  storage_instructions?: string;
  shelf_life?: string;
  search_aliases?: string[];
  status?: string;
  is_featured?: boolean;
  is_best_seller?: boolean;
  variants?: ProductVariant[];
  locale?: string;
};

export type ProductVariant = {
  variant_id: string;
  product_id: string;
  sku: string;
  weight: number;
  unit: string;
  selling_price: number;
  original_price: number;
  stock_quantity: number;
  minimum_order_quantity?: number;
  status?: string;
};

export type Category = {
  category_id: string;
  parent_category_id?: string | null;
  category_slug: string;
  name_en: string;
  name_kn?: string;
  name_hi?: string;
  name?: string;
  description_en?: string;
  description_kn?: string;
  description_hi?: string;
  description?: string;
  image?: string;
  display_order?: number;
  status?: string;
  children?: Category[];
};

export type CartItem = {
  product_id: string;
  variant_id: string;
  product_slug: string;
  name: string;
  image?: string;
  unit_label: string;
  selling_price: number;
  quantity: number;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  count?: number;
  hasNext?: boolean;
  hasPrev?: boolean;
};
