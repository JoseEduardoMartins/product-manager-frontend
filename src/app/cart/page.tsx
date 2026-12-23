'use client';

import { MAX_CART_QUANTITY, isCartItemAvailable } from '@/types/cart';
import { formatMoney } from '@/utils/formatters/number-formatter';
import Link from 'next/link';
import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import { useCart } from './useCart';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1" fill="%23e4e4e7"/></svg>';

const iconButton =
  'flex size-8 items-center justify-center rounded-lg border border-gray-300 hover:bg-zinc-100 disabled:opacity-40';

const Cart = () => {
  const {
    cart,
    isLoading,
    busyItemId,
    isCheckingOut,
    error,
    needsAddress,
    hasUnavailable,
    canCheckout,
    changeQuantity,
    remove,
    checkout
  } = useCart();

  if (isLoading)
    return (
      <main className="w-full min-h-screen bg-zinc-200 p-8">
        <p className="text-center text-gray-600">Carregando carrinho...</p>
      </main>
    );

  if (!cart.items.length)
    return (
      <main className="w-full min-h-screen bg-zinc-200 p-8">
        <section className="mx-auto max-w-3xl rounded-lg bg-white p-8 text-center">
          <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
          {error && (
            <p className="mt-2 text-red-700" role="alert">
              {error}
            </p>
          )}
          <Link
            className="mt-6 inline-block font-bold text-lime-600 hover:underline"
            href="/products"
          >
            Ver produtos
          </Link>
        </section>
      </main>
    );

  return (
    <main className="w-full min-h-screen bg-zinc-200 p-8">
      <section className="mx-auto flex max-w-4xl flex-col gap-6 rounded-lg bg-white p-8">
        <h1 className="text-2xl font-bold">Carrinho</h1>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-red-700" role="alert">
            {error}{' '}
            {needsAddress && (
              <Link className="font-bold underline" href="/customer/profile">
                Cadastrar endereço
              </Link>
            )}
          </div>
        )}

        <ul className="flex flex-col divide-y">
          {cart.items.map((item) => {
            const available = isCartItemAvailable(item);
            const busy = busyItemId === item.id;

            return (
              <li
                key={item.id}
                className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center"
                aria-label={item.product.name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="size-20 rounded object-cover bg-zinc-200"
                  src={item.product.image_url || PLACEHOLDER}
                  alt={item.product.name}
                />
                <div className="flex flex-1 flex-col">
                  <Link
                    className="font-bold hover:underline"
                    href={`/products/${item.product_id}`}
                  >
                    {item.product.name}
                  </Link>
                  <span className="text-sm text-gray-600">
                    {formatMoney(item.unit_price)} cada
                  </span>
                  {!available && (
                    <span className="text-sm font-bold text-red-700">
                      Indisponível: remova para finalizar
                    </span>
                  )}
                </div>
                <div className="flex flex-row items-center gap-2">
                  <button
                    type="button"
                    className={iconButton}
                    aria-label="Diminuir quantidade"
                    disabled={busy || !available || item.quantity <= 1}
                    onClick={() => changeQuantity(item, item.quantity - 1)}
                  >
                    <FaMinus className="size-3" />
                  </button>
                  <span className="w-8 text-center" aria-label="Quantidade">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    className={iconButton}
                    aria-label="Aumentar quantidade"
                    disabled={
                      busy || !available || item.quantity >= MAX_CART_QUANTITY
                    }
                    onClick={() => changeQuantity(item, item.quantity + 1)}
                  >
                    <FaPlus className="size-3" />
                  </button>
                </div>
                <span className="w-28 text-right font-bold">
                  {formatMoney(item.unit_price * item.quantity)}
                </span>
                <button
                  type="button"
                  className={iconButton}
                  aria-label={`Remover ${item.product.name}`}
                  disabled={busy}
                  onClick={() => remove(item)}
                >
                  <FaTrash className="size-3 text-red-700" />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col items-end gap-3 border-t pt-4">
          <p className="text-xl">
            Total: <strong>{formatMoney(cart.total)}</strong>
          </p>
          {hasUnavailable && (
            <p className="text-sm text-red-700">
              Remova os produtos indisponíveis para finalizar.
            </p>
          )}
          <button
            type="button"
            onClick={checkout}
            disabled={!canCheckout}
            className="rounded-lg bg-lime-600 px-5 py-3 font-bold text-white shadow-md transition hover:bg-lime-500 disabled:opacity-60"
          >
            {isCheckingOut ? 'Finalizando...' : 'Finalizar pedido'}
          </button>
        </div>
      </section>
    </main>
  );
};

export default Cart;
