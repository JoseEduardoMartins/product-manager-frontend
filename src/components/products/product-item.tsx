import Link from 'next/link';
import { FavoriteButton } from '@/components/favorites/favorite-button';
import { Product } from '@/types/product';
import { formatMoney } from '@/utils/formatters/number-formatter';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect width="1" height="1" fill="%23e4e4e7"/></svg>';

export const ProductItem = ({ product }: { product: Product }) => (
  <div className="relative w-full sm:w-1/2 lg:w-1/4">
    <Link
      href={`/products/${product.id}`}
      className="block py-5 px-7 border border-transparent hover:border-inherit"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="w-full aspect-square object-cover bg-zinc-200"
        src={product.image_url || PLACEHOLDER}
        alt={product.name}
        loading="lazy"
      />
      <div className="flex flex-col items-center pt-3 text-center">
        {product.brand && (
          <span className="text-xs uppercase text-gray-500">
            {product.brand}
          </span>
        )}
        <span>{product.name}</span>
        <span className="font-bold">{formatMoney(product.price)}</span>
      </div>
    </Link>
    {/* Fora do link: botão dentro de <a> não é HTML válido. */}
    <FavoriteButton productId={product.id} className="absolute right-9 top-7" />
  </div>
);

export default ProductItem;
