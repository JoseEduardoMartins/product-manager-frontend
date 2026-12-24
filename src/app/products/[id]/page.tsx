import { notFound } from 'next/navigation';
import { AddToCart } from '@/components/cart/add-to-cart';
import { FavoriteButton } from '@/components/favorites/favorite-button';
import { findProduct } from '@/services/product';
import { formatMoney } from '@/utils/formatters/number-formatter';

export const dynamic = 'force-dynamic';

type ProductPageProps = { params: { id: string } };

const ProductPage = async ({ params }: ProductPageProps) => {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const product = await findProduct(id).catch(() => null);
  if (!product || !product.is_active) notFound();

  return (
    <main className="w-full min-h-screen bg-zinc-200 p-8">
      <section className="mx-auto flex max-w-5xl flex-col gap-8 rounded-lg bg-white p-8 md:flex-row">
        {product.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="w-full md:w-1/2 aspect-square object-cover"
            src={product.image_url}
            alt={product.name}
          />
        )}
        <div className="flex flex-col gap-4">
          {product.brand && (
            <span className="text-sm uppercase text-gray-500">
              {product.brand}
            </span>
          )}
          <div className="flex flex-row items-start justify-between gap-4">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <FavoriteButton productId={product.id} />
          </div>
          <span className="text-2xl font-bold text-lime-700">
            {formatMoney(product.price)}
          </span>
          {product.description && (
            <p className="text-gray-700">{product.description}</p>
          )}
          <AddToCart productId={product.id} />
        </div>
      </section>
    </main>
  );
};

export default ProductPage;
