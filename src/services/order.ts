import http from '../config/http';
import { Order } from '@/types/order';

export const findOrders = async (): Promise<Order[]> => {
  const { data } = await http.get('/orders');
  return data;
};

/** Cancela um pedido que ainda está aguardando pagamento. */
export const cancelOrder = async (id: number): Promise<void> => {
  await http.patch(`/orders/${id}/cancel`);
};

/** Finaliza o carrinho do usuário logado. */
export const createOrder = async (): Promise<{ id: number }> => {
  const { data } = await http.post('/orders');
  return data;
};
