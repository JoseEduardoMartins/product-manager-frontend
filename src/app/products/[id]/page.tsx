interface Paramters {
  params: {
    id: number;
  };
}

const Product = ({ params }: Paramters) => {
  return (
    <main>
      <h1>Produto {params.id}</h1>
    </main>
  );
};

export default Product;
