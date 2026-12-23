import { render, screen, waitFor } from '@testing-library/react';
import { Header } from '@/components/header/header';
import { AuthContext } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { countCart } from '@/services/cart';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}));
jest.mock('@/services/cart', () => ({ countCart: jest.fn() }));

const mockedCount = countCart as jest.MockedFunction<typeof countCart>;

const renderHeader = (isAuthenticated: boolean) =>
  render(
    <AuthContext.Provider
      value={
        { isAuthenticated, isLoading: false } as React.ContextType<
          typeof AuthContext
        >
      }
    >
      <CartProvider>
        <Header />
      </CartProvider>
    </AuthContext.Provider>
  );

describe('badge do carrinho no header', () => {
  beforeEach(() => mockedCount.mockReset());

  it('mostra a soma das quantidades do carrinho', async () => {
    mockedCount.mockResolvedValueOnce(3);
    renderHeader(true);

    expect(
      await screen.findByRole('link', { name: 'Carrinho com 3 itens' })
    ).toHaveTextContent('3');
  });

  it('singular com 1 item e limite visual em 99+', async () => {
    mockedCount.mockResolvedValueOnce(1);
    const { unmount } = renderHeader(true);
    expect(
      await screen.findByRole('link', { name: 'Carrinho com 1 item' })
    ).toBeInTheDocument();
    unmount();

    mockedCount.mockResolvedValueOnce(150);
    renderHeader(true);
    expect(
      await screen.findByRole('link', { name: 'Carrinho com 150 itens' })
    ).toHaveTextContent('99+');
  });

  it('carrinho vazio: sem número', async () => {
    mockedCount.mockResolvedValueOnce(0);
    renderHeader(true);

    await waitFor(() => expect(mockedCount).toHaveBeenCalled());
    expect(screen.getByRole('link', { name: 'Carrinho' })).toHaveTextContent(
      ''
    );
  });

  it('sem sessão não consulta a API', () => {
    renderHeader(false);

    expect(mockedCount).not.toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'Carrinho' })).toBeInTheDocument();
  });

  it('erro na contagem não quebra o header', async () => {
    mockedCount.mockRejectedValueOnce(new Error('offline'));
    renderHeader(true);

    await waitFor(() => expect(mockedCount).toHaveBeenCalled());
    expect(screen.getByRole('link', { name: 'Carrinho' })).toBeInTheDocument();
  });
});
