'use client';

import { isFavoriteAvailable } from '@/types/favorite';
import { formatMoney } from '@/utils/formatters/number-formatter';
import Link from 'next/link';
import { useWishlist } from './useWishlist';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1" fill="%23e4e4e7"/></svg>';

const Wishlist = () => {
  const { favorites, isLoading, busyId, addedId, error, remove, addToCart } =
    useWishlist();

  return (
    <div className="flex flex-col gap-y-4 p-8 text-[#212B36]">
      <h4 className="font-body text-xl font-bold">Favoritos</h4>
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-red-700" role="alert">
          {error}
        </div>
      )}
      {isLoading && <p className="text-gray-600">Carregando favoritos...</p>}
      {!isLoading && !error && !favorites.length && (
        <p className="text-gray-600">
          Você ainda não tem favoritos. Toque no coração de um produto para
          guardar aqui.{' '}
          <Link
            className="font-bold text-lime-600 hover:underline"
            href="/products"
          >
            Ver produtos
          </Link>
        </p>
      )}
      <ul className="flex flex-col gap-3">
        {favorites.map((favorite) => {
          const { product } = favorite;
          const available = isFavoriteAvailable(favorite);
          const busy = busyId === product.id;

          return (
            <li
              key={favorite.id}
              aria-label={product.name}
              className="flex flex-row items-center gap-4 rounded-lg border border-gray-200 p-3"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="size-16 rounded object-cover bg-zinc-200"
                src={product.image_url || PLACEHOLDER}
                alt=""
              />
              <div className="flex flex-1 flex-col">
                {available ? (
                  <Link
                    className="font-semibold hover:underline"
                    href={`/products/${product.id}`}
                  >
                    {product.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-gray-500">
                    {product.name}
                  </span>
                )}
                {available ? (
                  <span className="font-bold">
                    {formatMoney(product.price)}
                  </span>
                ) : (
                  <span className="text-sm text-red-700">Indisponível</span>
                )}
                {addedId === product.id && (
                  <span className="text-sm text-lime-800" role="status">
                    Adicionado ao carrinho.{' '}
                    <Link className="font-bold hover:underline" href="/cart">
                      Ver carrinho
                    </Link>
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                {available && (
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    disabled={busy}
                    className="rounded-lg bg-lime-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-lime-500 disabled:opacity-60"
                  >
                    Adicionar ao carrinho
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(product.id)}
                  disabled={busy}
                  aria-label={`Remover ${product.name} dos favoritos`}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold transition hover:bg-zinc-100 disabled:opacity-60"
                >
                  Remover
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Wishlist;
