'use client';

import { AuthContext } from '@/contexts/AuthContext';
import { countCart } from '@/services/cart';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';

type CartContextType = {
  /** Soma das quantidades do carrinho (0 sem sessão). */
  count: number;
  /** Rebusca a contagem: chame depois de mexer no carrinho. */
  refreshCartCount: () => Promise<void>;
};

export const CartContext = createContext<CartContextType>({
  count: 0,
  refreshCartCount: async () => undefined
});

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useContext(AuthContext);
  const [count, setCount] = useState(0);

  const refreshCartCount = useCallback(async () => {
    if (!isAuthenticated) {
      setCount(0);
      return;
    }
    try {
      setCount(await countCart());
    } catch {
      // O número do ícone é só um atalho: falhar aqui não deve travar a página.
    }
  }, [isAuthenticated]);

  // Entrou, saiu ou recarregou a página: atualiza o número.
  useEffect(() => {
    refreshCartCount();
  }, [refreshCartCount]);

  return (
    <CartContext.Provider value={{ count, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
}
