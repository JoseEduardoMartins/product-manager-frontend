import http from '../config/http';
import { Cart } from '@/types/cart';

export const findCart = async (): Promise<Cart> => {
  const { data } = await http.get('/cart');
  return data;
};

/** Soma das quantidades do carrinho, para o ícone do header. */
export const countCart = async (): Promise<number> => {
  const { data } = await http.get('/cart/count');
  return data.count;
};

export const addCartItem = async (
  product_id: number,
  quantity = 1
): Promise<{ id: number }> => {
  const { data } = await http.post('/cart/items', { product_id, quantity });
  return data;
};

export const updateCartItem = async (
  id: number,
  quantity: number
): Promise<void> => {
  await http.patch(`/cart/items/${id}`, { quantity });
};

export const removeCartItem = async (id: number): Promise<void> => {
  await http.delete(`/cart/items/${id}`);
};
