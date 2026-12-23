import { getApiErrorMessage } from '@/services/api-error';
import { findOrders } from '@/services/order';
import { Order } from '@/types/order';
import { useEffect, useState } from 'react';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    findOrders()
      .then(setOrders)
      .catch((err) =>
        setError(
          getApiErrorMessage(err, 'Não foi possível carregar os pedidos.')
        )
      )
      .finally(() => setIsLoading(false));
  }, []);

  return { orders, isLoading, error };
};
