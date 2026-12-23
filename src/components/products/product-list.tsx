import { Product } from '@/types/product';
import ProductItem from './product-item';

export const ProductList = ({ products }: { products: Product[] }) => {
  if (!products.length)
    return (
      <p className="py-10 text-center text-gray-600">
        Nenhum produto encontrado.
      </p>
    );

  return (
    <div className="flex flex-wrap">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
