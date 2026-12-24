import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import Wishlist from '@/app/customer/wishlist/page';
import { FavoriteButton } from '@/components/favorites/favorite-button';
import { AuthContext } from '@/contexts/AuthContext';
import { CartContext } from '@/contexts/CartContext';
import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { addCartItem } from '@/services/cart';
import {
  addFavorite,
  findFavoriteIds,
  findFavorites,
  removeFavorite
} from '@/services/favorite';
import { Favorite } from '@/types/favorite';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/services/favorite', () => ({
  findFavorites: jest.fn(),
  findFavoriteIds: jest.fn(),
  addFavorite: jest.fn(),
  removeFavorite: jest.fn()
}));
jest.mock('@/services/cart', () => ({ addCartItem: jest.fn() }));

const mocked = <T extends (...args: never[]) => unknown>(fn: T) =>
  fn as unknown as jest.MockedFunction<T>;

const refreshCartCount = jest.fn();

const renderWith = (ui: React.ReactNode, isAuthenticated = true) =>
  render(
    <AuthContext.Provider
      value={
        { isAuthenticated, isLoading: false } as React.ContextType<
          typeof AuthContext
        >
      }
    >
      <CartContext.Provider value={{ count: 0, refreshCartCount }}>
        <FavoritesProvider>{ui}</FavoritesProvider>
      </CartContext.Provider>
    </AuthContext.Provider>
  );

const heart = () => screen.getByRole('button', { name: /favoritos/ });

describe('coração de favorito', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mocked(findFavoriteIds).mockResolvedValue([]);
  });

  it('sem sessão manda para o login e volta para a página', () => {
    window.history.pushState({}, '', '/products/7');
    renderWith(<FavoriteButton productId={7} />, false);

    fireEvent.click(heart());

    expect(push).toHaveBeenCalledWith('/sign-in?redirect=%2Fproducts%2F7');
    expect(findFavoriteIds).not.toHaveBeenCalled();
    expect(addFavorite).not.toHaveBeenCalled();
  });

  it('marca como favorito e desmarca', async () => {
    mocked(addFavorite).mockResolvedValueOnce();
    mocked(removeFavorite).mockResolvedValueOnce();
    renderWith(<FavoriteButton productId={7} />);
    await waitFor(() => expect(findFavoriteIds).toHaveBeenCalled());

    fireEvent.click(heart());
    await waitFor(() =>
      expect(heart()).toHaveAttribute('aria-label', 'Remover dos favoritos')
    );
    expect(heart()).toHaveAttribute('aria-pressed', 'true');
    expect(addFavorite).toHaveBeenCalledWith(7);
    // Fica travado enquanto a API responde; espera liberar antes do 2º clique.
    await waitFor(() => expect(heart()).toBeEnabled());

    fireEvent.click(heart());
    await waitFor(() =>
      expect(heart()).toHaveAttribute('aria-pressed', 'false')
    );
    expect(removeFavorite).toHaveBeenCalledWith(7);
  });

  it('já vem marcado com os ids da API', async () => {
    mocked(findFavoriteIds).mockResolvedValueOnce([7]);
    renderWith(<FavoriteButton productId={7} />);

    await waitFor(() =>
      expect(heart()).toHaveAttribute('aria-pressed', 'true')
    );
  });

  it('API recusou: volta ao estado anterior e mostra o erro', async () => {
    mocked(addFavorite).mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 400,
        data: { message: 'Product is not available' },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    renderWith(<FavoriteButton productId={7} />);
    await waitFor(() => expect(findFavoriteIds).toHaveBeenCalled());

    fireEvent.click(heart());

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Produto indisponível'
    );
    expect(heart()).toHaveAttribute('aria-pressed', 'false');
  });
});

describe('página de favoritos', () => {
  const favorite = (id: number, name: string, product = {}): Favorite => ({
    id,
    product_id: id * 10,
    created_at: '2026-12-23T10:00:00.000Z',
    product: {
      id: id * 10,
      name,
      price: 50,
      is_active: true,
      is_deleted: false,
      category_id: 1,
      company_id: 1,
      ...product
    }
  });

  beforeEach(() => {
    jest.clearAllMocks();
    mocked(findFavoriteIds).mockResolvedValue([]);
  });

  it('lista favoritos e marca os indisponíveis', async () => {
    mocked(findFavorites).mockResolvedValueOnce([
      favorite(1, 'Camiseta'),
      favorite(2, 'Boné', { is_active: false })
    ]);
    renderWith(<Wishlist />);

    const shirt = await screen.findByRole('listitem', { name: 'Camiseta' });
    expect(shirt).toHaveTextContent(/R\$\s50,00/);
    expect(shirt).toHaveTextContent('Adicionar ao carrinho');

    const cap = screen.getByRole('listitem', { name: 'Boné' });
    expect(cap).toHaveTextContent('Indisponível');
    expect(cap).not.toHaveTextContent('Adicionar ao carrinho');
  });

  it('remove da lista', async () => {
    mocked(findFavorites).mockResolvedValueOnce([favorite(1, 'Camiseta')]);
    mocked(removeFavorite).mockResolvedValueOnce();
    renderWith(<Wishlist />);

    fireEvent.click(
      await screen.findByRole('button', {
        name: 'Remover Camiseta dos favoritos'
      })
    );

    expect(
      await screen.findByText(/Você ainda não tem favoritos/)
    ).toBeInTheDocument();
    expect(removeFavorite).toHaveBeenCalledWith(10);
  });

  it('adiciona ao carrinho e atualiza o ícone', async () => {
    mocked(findFavorites).mockResolvedValueOnce([favorite(1, 'Camiseta')]);
    mocked(addCartItem).mockResolvedValueOnce({ id: 1 });
    renderWith(<Wishlist />);

    fireEvent.click(
      await screen.findByRole('button', { name: 'Adicionar ao carrinho' })
    );

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Adicionado ao carrinho'
    );
    expect(addCartItem).toHaveBeenCalledWith(10, 1);
    expect(refreshCartCount).toHaveBeenCalled();
  });
});
