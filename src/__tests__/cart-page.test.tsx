import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import CartPage from '@/app/cart/page';
import { CartContext } from '@/contexts/CartContext';
import { findCart, removeCartItem, updateCartItem } from '@/services/cart';
import { createOrder } from '@/services/order';
import { Cart } from '@/types/cart';

const push = jest.fn();
const refreshCartCount = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/services/cart', () => ({
  findCart: jest.fn(),
  updateCartItem: jest.fn(),
  removeCartItem: jest.fn()
}));
jest.mock('@/services/order', () => ({ createOrder: jest.fn() }));

const mocked = <T extends (...args: never[]) => unknown>(fn: T) =>
  fn as unknown as jest.MockedFunction<T>;

const renderCart = () =>
  render(
    <CartContext.Provider value={{ count: 0, refreshCartCount }}>
      <CartPage />
    </CartContext.Provider>
  );

const product = (id: number, name: string, price: number) => ({
  id,
  name,
  price,
  is_active: true,
  is_deleted: false,
  category_id: 1,
  company_id: 1
});

const cart: Cart = {
  items: [
    {
      id: 1,
      product_id: 10,
      quantity: 2,
      unit_price: 50,
      product: product(10, 'Camiseta', 50)
    },
    {
      id: 2,
      product_id: 11,
      quantity: 1,
      unit_price: 20.5,
      product: product(11, 'Boné', 20.5)
    }
  ],
  total: 120.5
};

const apiError = (status: number, message: string) =>
  new AxiosError('fail', 'ERR', undefined, undefined, {
    status,
    data: { message },
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() }
  });

describe('página do carrinho', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mocked(findCart).mockResolvedValue(cart);
  });

  it('lista os itens com subtotal e total', async () => {
    renderCart();

    expect(await screen.findByText('Camiseta')).toBeInTheDocument();
    expect(screen.getByText(/R\$\s100,00/)).toBeInTheDocument();
    expect(screen.getByText(/R\$\s120,50/)).toBeInTheDocument();
  });

  it('carrinho vazio mostra o atalho para os produtos', async () => {
    mocked(findCart).mockResolvedValueOnce({ items: [], total: 0 });
    renderCart();

    expect(
      await screen.findByText('Seu carrinho está vazio')
    ).toBeInTheDocument();
  });

  it('altera a quantidade e remove itens', async () => {
    renderCart();
    await screen.findByText('Camiseta');

    fireEvent.click(screen.getAllByLabelText('Aumentar quantidade')[0]);
    await waitFor(() => expect(updateCartItem).toHaveBeenCalledWith(1, 3));

    fireEvent.click(screen.getByLabelText('Remover Boné'));
    await waitFor(() => expect(removeCartItem).toHaveBeenCalledWith(2));
    await waitFor(() => expect(refreshCartCount).toHaveBeenCalled());
  });

  it('produto indisponível bloqueia a finalização', async () => {
    mocked(findCart).mockResolvedValueOnce({
      ...cart,
      items: [
        cart.items[0],
        {
          ...cart.items[1],
          product: { ...cart.items[1].product, is_active: false }
        }
      ]
    });
    renderCart();

    expect(
      await screen.findByText('Indisponível: remova para finalizar')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Finalizar pedido' })
    ).toBeDisabled();
  });

  it('finaliza e leva para os pedidos', async () => {
    mocked(createOrder).mockResolvedValueOnce({ id: 9 });
    renderCart();

    fireEvent.click(
      await screen.findByRole('button', { name: 'Finalizar pedido' })
    );

    await waitFor(() =>
      expect(push).toHaveBeenCalledWith('/customer/order?created=9')
    );
    expect(refreshCartCount).toHaveBeenCalled();
  });

  it('sem endereço mostra o erro e o link do perfil', async () => {
    mocked(createOrder).mockRejectedValueOnce(
      apiError(400, 'Delivery address is required')
    );
    renderCart();

    fireEvent.click(
      await screen.findByRole('button', { name: 'Finalizar pedido' })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'endereço de entrega'
    );
    expect(
      screen.getByRole('link', { name: 'Cadastrar endereço' })
    ).toHaveAttribute('href', '/customer/profile');
    expect(push).not.toHaveBeenCalled();
  });
});
