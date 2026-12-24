import { CartContext } from '@/contexts/CartContext';
import { FavoritesContext } from '@/contexts/FavoritesContext';
import { getApiErrorMessage } from '@/services/api-error';
import { addCartItem } from '@/services/cart';
import { findFavorites, removeFavorite } from '@/services/favorite';
import { Favorite } from '@/types/favorite';
import { useContext, useEffect, useState } from 'react';

export const useWishlist = () => {
  const { refreshCartCount } = useContext(CartContext);
  const { forgetFavorite } = useContext(FavoritesContext);

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [addedId, setAddedId] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    findFavorites()
      .then(setFavorites)
      .catch((err) =>
        setError(
          getApiErrorMessage(err, 'Não foi possível carregar os favoritos.')
        )
      )
      .finally(() => setIsLoading(false));
  }, []);

  const run = async (productId: number, action: () => Promise<void>) => {
    setBusyId(productId);
    setAddedId(null);
    setError('');
    try {
      await action();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const remove = (productId: number) =>
    run(productId, async () => {
      await removeFavorite(productId);
      setFavorites((list) => list.filter((f) => f.product_id !== productId));
      forgetFavorite(productId);
    });

  const addToCart = (productId: number) =>
    run(productId, async () => {
      await addCartItem(productId, 1);
      setAddedId(productId);
      refreshCartCount();
    });

  return { favorites, isLoading, busyId, addedId, error, remove, addToCart };
};
