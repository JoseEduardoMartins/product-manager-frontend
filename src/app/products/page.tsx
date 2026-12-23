import ProductList from '@/components/products/product-list';
import { findProducts } from '@/services/product';
import { Product } from '@/types/product';

// Catálogo muda com frequência: busca a cada requisição.
export const dynamic = 'force-dynamic';

const Products = async () => {
  let products: Product[] = [];
  let failed = false;

  try {
    products = await findProducts();
  } catch {
    failed = true;
  }

  return (
    <main className="py-5 px-4">
      <h1 className="text-2xl font-bold px-7">Produtos</h1>
      {failed ? (
        <p className="py-10 text-center text-red-700" role="alert">
          Não foi possível carregar os produtos agora.
        </p>
      ) : (
        <ProductList products={products} />
      )}
    </main>
  );
};

export default Products;
