'use client';

import { AuthContext } from '@/contexts/AuthContext';
import {
  addFavorite,
  findFavoriteIds,
  removeFavorite
} from '@/services/favorite';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';

type FavoritesContextType = {
  isFavorite: (productId: number) => boolean;
  /** Liga/desliga o favorito. Muda na hora e desfaz se a API recusar. */
  toggleFavorite: (productId: number) => Promise<void>;
  /** Tira da lista local (ex.: removido na página de favoritos). */
  forgetFavorite: (productId: number) => void;
};

export const FavoritesContext = createContext<FavoritesContextType>({
  isFavorite: () => false,
  toggleFavorite: async () => undefined,
  forgetFavorite: () => undefined
});

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [ids, setIds] = useState<Set<number>>(new Set());
  // Estado mais recente, para dois cliques seguidos não lerem um render antigo.
  const idsRef = useRef(ids);
  idsRef.current = ids;

  // Entrou, saiu ou recarregou: busca os ids uma vez (não um pedido por card).
  useEffect(() => {
    if (!isAuthenticated) {
      setIds(new Set());
      return;
    }
    findFavoriteIds()
      .then((productIds) => setIds(new Set(productIds)))
      .catch(() => undefined);
  }, [isAuthenticated]);

  const setOne = (productId: number, on: boolean) => {
    const next = new Set(idsRef.current);
    if (on) next.add(productId);
    else next.delete(productId);
    idsRef.current = next;
    setIds(next);
  };

  const isFavorite = useCallback(
    (productId: number) => ids.has(productId),
    [ids]
  );

  const toggleFavorite = async (productId: number) => {
    const wasFavorite = idsRef.current.has(productId);
    setOne(productId, !wasFavorite);
    try {
      if (wasFavorite) await removeFavorite(productId);
      else await addFavorite(productId);
    } catch (error) {
      setOne(productId, wasFavorite);
      throw error;
    }
  };

  const forgetFavorite = (productId: number) => setOne(productId, false);

  return (
    <FavoritesContext.Provider
      value={{ isFavorite, toggleFavorite, forgetFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
