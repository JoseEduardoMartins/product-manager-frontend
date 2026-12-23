import { fireEvent, render, screen } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import { AddToCart } from '@/components/cart/add-to-cart';
import { AuthContext } from '@/contexts/AuthContext';
import { CartContext } from '@/contexts/CartContext';
import { addCartItem } from '@/services/cart';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/services/cart', () => ({ addCartItem: jest.fn() }));

const mockedAdd = addCartItem as jest.MockedFunction<typeof addCartItem>;

const refreshCartCount = jest.fn();

const renderWithAuth = (isAuthenticated: boolean) =>
  render(
    <AuthContext.Provider
      value={
        { isAuthenticated, isLoading: false } as React.ContextType<
          typeof AuthContext
        >
      }
    >
      <CartContext.Provider value={{ count: 0, refreshCartCount }}>
        <AddToCart productId={7} />
      </CartContext.Provider>
    </AuthContext.Provider>
  );

describe('AddToCart', () => {
  beforeEach(() => jest.clearAllMocks());

  it('sem sessão manda para o login e volta ao produto', () => {
    renderWithAuth(false);

    fireEvent.click(screen.getByRole('button'));

    expect(push).toHaveBeenCalledWith('/sign-in?redirect=%2Fproducts%2F7');
    expect(mockedAdd).not.toHaveBeenCalled();
  });

  it('adiciona com a quantidade escolhida e oferece o carrinho', async () => {
    mockedAdd.mockResolvedValueOnce({ id: 1 });
    renderWithAuth(true);

    fireEvent.change(screen.getByLabelText('Quantidade'), {
      target: { value: '3' }
    });
    fireEvent.click(screen.getByRole('button'));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Produto adicionado'
    );
    expect(mockedAdd).toHaveBeenCalledWith(7, 3);
    expect(refreshCartCount).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'Ver carrinho' })).toHaveAttribute(
      'href',
      '/cart'
    );
  });

  it('mostra o erro da API', async () => {
    mockedAdd.mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 400,
        data: { message: 'Product is not available' },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    renderWithAuth(true);

    fireEvent.click(screen.getByRole('button'));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Produto indisponível'
    );
  });
});
