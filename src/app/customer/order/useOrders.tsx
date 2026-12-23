import { getApiErrorMessage } from '@/services/api-error';
import { cancelOrder, findOrders } from '@/services/order';
import { Order } from '@/types/order';
import { useCallback, useEffect, useState } from 'react';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelingId, setCancelingId] = useState<number | null>(null);
  const [canceledId, setCanceledId] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setOrders(await findOrders());
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Não foi possível carregar os pedidos.')
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const cancel = async (order: Order) => {
    if (!window.confirm(`Cancelar o pedido #${order.id}?`)) return;

    setCancelingId(order.id);
    setCanceledId(null);
    setError('');
    try {
      await cancelOrder(order.id);
      setCanceledId(order.id);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      // Também depois de erro: o status pode ter mudado no servidor.
      await load();
      setCancelingId(null);
    }
  };

  return { orders, isLoading, error, cancelingId, canceledId, cancel };
};
