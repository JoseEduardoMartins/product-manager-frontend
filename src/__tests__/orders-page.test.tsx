import { render, screen } from '@testing-library/react';
import OrdersPage from '@/app/customer/order/page';
import { findOrders } from '@/services/order';

let search = new URLSearchParams();
jest.mock('next/navigation', () => ({ useSearchParams: () => search }));
jest.mock('@/services/order', () => ({ findOrders: jest.fn() }));

const mockedFind = findOrders as jest.MockedFunction<typeof findOrders>;

describe('página de pedidos', () => {
  beforeEach(() => {
    search = new URLSearchParams();
    mockedFind.mockReset();
  });

  it('lista pedidos com status, itens, total e endereço', async () => {
    mockedFind.mockResolvedValueOnce([
      {
        id: 3,
        status: 'pending',
        total: 120.5,
        address_id: 1,
        address: {
          id: 1,
          street: 'Rua das Flores',
          number: 120,
          zipcode: '88000-000'
        },
        items: [
          {
            id: 1,
            product_id: 10,
            product_name: 'Camiseta',
            quantity: 2,
            unit_price: 50
          }
        ],
        created_at: '2026-12-22T23:09:32.000Z'
      }
    ]);

    render(<OrdersPage />);

    expect(await screen.findByText('Pedido #3')).toBeInTheDocument();
    expect(screen.getByText('Aguardando pagamento')).toBeInTheDocument();
    expect(screen.getByText('2x Camiseta')).toBeInTheDocument();
    expect(screen.getByText(/R\$\s120,50/)).toBeInTheDocument();
    expect(
      screen.getByText('Entrega: Rua das Flores, 120, 88000-000')
    ).toBeInTheDocument();
  });

  it('confirma o pedido recém-criado e mostra lista vazia', async () => {
    search = new URLSearchParams('created=9');
    mockedFind.mockResolvedValueOnce([]);

    render(<OrdersPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Pedido #9');
    expect(
      await screen.findByText(/Você ainda não fez pedidos/)
    ).toBeInTheDocument();
  });
});
