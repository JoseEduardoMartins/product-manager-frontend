import ProductItem from './product-item';

const products = [
  {
    id: 1,
    name: 'teste 1',
    brand: 'marca 1'
  },
  {
    id: 2,
    name: 'teste 2',
    brand: 'marca 2'
  },
  {
    id: 3,
    name: 'teste 3',
    brand: 'marca 3'
  },
  {
    id: 4,
    name: 'teste 4',
    brand: 'marca 4'
  },
  {
    id: 5,
    name: 'teste 5',
    brand: 'marca 5'
  }
];

const ProductList = () => {
  return (
    <div className="flex flex-wrap">
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
