import Link from 'next/link';
import { CarouserPanel } from '@/components/carouselPanel';
import ProductList from '@/components/products/product-list';
import { findProducts } from '@/services/product';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const products = await findProducts().catch(() => []);

  return (
    <main className="w-full min-h-screen bg-zinc-200">
      <CarouserPanel title="GARANTA O SEU TAMANHO" />
      <section className="bg-white px-4 pb-8">
        <ProductList products={products.slice(0, 8)} />
        <div className="text-center">
          <Link
            className="font-bold text-lime-600 hover:underline"
            href="/products"
          >
            Ver todos os produtos
          </Link>
        </div>
      </section>
    </main>
  );
}
