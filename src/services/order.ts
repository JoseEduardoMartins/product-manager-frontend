import http from '../config/http';
import { Order } from '@/types/order';

export const findOrders = async (): Promise<Order[]> => {
  const { data } = await http.get('/orders');
  return data;
};

/** Finaliza o carrinho do usuário logado. */
export const createOrder = async (): Promise<{ id: number }> => {
  const { data } = await http.post('/orders');
  return data;
};
