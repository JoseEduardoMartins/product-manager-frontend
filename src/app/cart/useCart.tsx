import { CartContext } from '@/contexts/CartContext';
import { getApiErrorMessage } from '@/services/api-error';
import { findCart, removeCartItem, updateCartItem } from '@/services/cart';
import { createOrder } from '@/services/order';
import {
  Cart,
  CartItem,
  MAX_CART_QUANTITY,
  isCartItemAvailable
} from '@/types/cart';
import { isAxiosError } from 'axios';
import { useRouter } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';

const EMPTY_CART: Cart = { items: [], total: 0 };

export const useCart = () => {
  const router = useRouter();
  const { refreshCartCount } = useContext(CartContext);

  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [isLoading, setIsLoading] = useState(true);
  const [busyItemId, setBusyItemId] = useState<number | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [error, setError] = useState('');
  const [needsAddress, setNeedsAddress] = useState(false);

  const load = useCallback(async () => {
    try {
      setCart(await findCart());
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Não foi possível carregar o carrinho.')
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const runOnItem = async (item: CartItem, action: () => Promise<void>) => {
    setBusyItemId(item.id);
    setError('');
    try {
      await action();
      await load();
      refreshCartCount();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyItemId(null);
    }
  };

  const changeQuantity = (item: CartItem, quantity: number) => {
    if (quantity < 1 || quantity > MAX_CART_QUANTITY) return;
    return runOnItem(item, () => updateCartItem(item.id, quantity));
  };

  const remove = (item: CartItem) =>
    runOnItem(item, () => removeCartItem(item.id));

  const checkout = async () => {
    setIsCheckingOut(true);
    setError('');
    setNeedsAddress(false);
    try {
      const { id } = await createOrder();
      refreshCartCount();
      router.push(`/customer/order?created=${id}`);
    } catch (err) {
      setError(getApiErrorMessage(err));
      setNeedsAddress(
        isAxiosError(err) &&
          err.response?.data?.message === 'Delivery address is required'
      );
      // Preço alterado ou produto indisponível: mostra o carrinho atualizado.
      await load();
      setIsCheckingOut(false);
    }
  };

  const hasUnavailable = cart.items.some((item) => !isCartItemAvailable(item));

  return {
    cart,
    isLoading,
    busyItemId,
    isCheckingOut,
    error,
    needsAddress,
    hasUnavailable,
    canCheckout:
      cart.items.length > 0 && !hasUnavailable && !isCheckingOut && !busyItemId,
    changeQuantity,
    remove,
    checkout
  };
};
