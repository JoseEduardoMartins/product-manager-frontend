export type Product = {
  id: number;
  name: string;
  description?: string | null;
  brand?: string | null;
  price: number;
  image_url?: string | null;
  is_active: boolean;
  category_id: number;
  company_id: number;
};
