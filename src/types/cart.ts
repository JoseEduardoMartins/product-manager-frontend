import { Product } from './product';

export type CartItem = {
  id: number;
  product_id: number;
  quantity: number;
  /** Preço quando o item entrou (ou mudou) no carrinho. */
  unit_price: number;
  product: Product & { is_deleted?: boolean | null };
};

export type Cart = {
  items: CartItem[];
  total: number;
};

export const MAX_CART_QUANTITY = 99;

export const isCartItemAvailable = ({ product }: CartItem) =>
  !!product && product.is_active && !product.is_deleted;
