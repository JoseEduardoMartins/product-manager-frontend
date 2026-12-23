'use client';

import { AuthContext } from '@/contexts/AuthContext';
import { CartContext } from '@/contexts/CartContext';
import { getApiErrorMessage } from '@/services/api-error';
import { addCartItem } from '@/services/cart';
import { MAX_CART_QUANTITY } from '@/types/cart';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';

type AddToCartProps = { productId: number };

const clamp = (value: number) =>
  Math.min(MAX_CART_QUANTITY, Math.max(1, Math.trunc(value) || 1));

export const AddToCart = ({ productId }: AddToCartProps) => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useContext(AuthContext);
  const { refreshCartCount } = useContext(CartContext);

  // Texto livre para dar para apagar e digitar; o valor enviado é limitado.
  const [quantityInput, setQuantityInput] = useState('1');
  const quantity = clamp(Number(quantityInput));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  const handleAdd = async () => {
    // Carrinho é por usuário: sem sessão, entra e volta para o produto.
    if (!isAuthenticated) {
      router.push(
        `/sign-in?redirect=${encodeURIComponent(`/products/${productId}`)}`
      );
      return;
    }

    setIsSubmitting(true);
    setAdded(false);
    setError('');
    try {
      await addCartItem(productId, quantity);
      setAdded(true);
      refreshCartCount();
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-row items-end gap-3">
        <label className="flex flex-col text-sm text-gray-600">
          Quantidade
          <input
            className="mt-1 w-20 rounded-lg border border-gray-300 px-3 py-2 text-black"
            type="number"
            min={1}
            max={MAX_CART_QUANTITY}
            value={quantityInput}
            onChange={(event) => setQuantityInput(event.target.value)}
            onBlur={() => setQuantityInput(String(quantity))}
          />
        </label>
        <button
          type="button"
          onClick={handleAdd}
          disabled={isSubmitting || isLoading}
          className="rounded-lg bg-lime-600 px-5 py-3 font-bold text-white shadow-md transition hover:bg-lime-500 disabled:opacity-60"
        >
          {isSubmitting ? 'Aguarde...' : 'Adicionar ao carrinho'}
        </button>
      </div>
      {added && (
        <div className="rounded-lg bg-lime-50 p-3 text-lime-800" role="status">
          Produto adicionado ao carrinho.{' '}
          <Link className="font-bold hover:underline" href="/cart">
            Ver carrinho
          </Link>
        </div>
      )}
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-red-700" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default AddToCart;
