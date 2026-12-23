import Link from 'next/link';

// Carrinho ainda não tem API: a página existe para o link do header não quebrar.
const Cart = () => (
  <main className="w-full min-h-screen bg-zinc-200 p-8">
    <section className="mx-auto max-w-3xl rounded-lg bg-white p-8 text-center">
      <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
      <p className="mt-2 text-gray-600">
        O carrinho de compras chega em breve.
      </p>
      <Link
        className="mt-6 inline-block font-bold text-lime-600 hover:underline"
        href="/products"
      >
        Ver produtos
      </Link>
    </section>
  </main>
);

export default Cart;
