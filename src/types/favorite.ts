import { Product } from './product';

export type Favorite = {
  id: number;
  product_id: number;
  created_at: string;
  product: Product & { is_deleted?: boolean | null };
};

export const isFavoriteAvailable = ({ product }: Favorite) =>
  !!product && product.is_active && !product.is_deleted;
