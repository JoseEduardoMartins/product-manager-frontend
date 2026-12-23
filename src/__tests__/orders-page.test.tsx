import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import OrdersPage from '@/app/customer/order/page';
import { cancelOrder, findOrders } from '@/services/order';
import { Order } from '@/types/order';

let search = new URLSearchParams();
jest.mock('next/navigation', () => ({ useSearchParams: () => search }));
jest.mock('@/services/order', () => ({
  findOrders: jest.fn(),
  cancelOrder: jest.fn()
}));

const mockedFind = findOrders as jest.MockedFunction<typeof findOrders>;
const mockedCancel = cancelOrder as jest.MockedFunction<typeof cancelOrder>;

const order = (id: number, status: Order['status']): Order => ({
  id,
  status,
  total: 50,
  address_id: 1,
  items: [
    {
      id,
      product_id: 10,
      product_name: 'Camiseta',
      quantity: 1,
      unit_price: 50
    }
  ],
  created_at: '2026-12-22T23:09:32.000Z'
});

describe('página de pedidos', () => {
  beforeEach(() => {
    search = new URLSearchParams();
    mockedFind.mockReset();
    mockedCancel.mockReset();
    jest.spyOn(window, 'confirm').mockReturnValue(true);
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

  it('só pedido pendente tem o botão de cancelar', async () => {
    mockedFind.mockResolvedValueOnce([order(1, 'pending'), order(2, 'paid')]);
    render(<OrdersPage />);

    const pending = await screen.findByRole('article', { name: 'Pedido #1' });
    expect(pending).toHaveTextContent('Cancelar pedido');
    expect(
      screen.getByRole('article', { name: 'Pedido #2' })
    ).not.toHaveTextContent('Cancelar pedido');
  });

  it('confirma, cancela e recarrega a lista', async () => {
    search = new URLSearchParams('created=1');
    mockedFind
      .mockResolvedValueOnce([order(1, 'pending')])
      .mockResolvedValueOnce([order(1, 'canceled')]);
    mockedCancel.mockResolvedValueOnce();
    render(<OrdersPage />);

    fireEvent.click(
      await screen.findByRole('button', { name: 'Cancelar pedido' })
    );

    expect(window.confirm).toHaveBeenCalledWith('Cancelar o pedido #1?');
    expect(await screen.findByText('Pedido #1 cancelado.')).toBeInTheDocument();
    expect(screen.queryByText(/realizado com sucesso/)).toBeNull();
    expect(mockedCancel).toHaveBeenCalledWith(1);
    expect(screen.getByText('Cancelado')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Cancelar pedido' })
    ).toBeNull();
  });

  it('desistir na confirmação não cancela', async () => {
    (window.confirm as jest.Mock).mockReturnValueOnce(false);
    mockedFind.mockResolvedValueOnce([order(1, 'pending')]);
    render(<OrdersPage />);

    fireEvent.click(
      await screen.findByRole('button', { name: 'Cancelar pedido' })
    );

    expect(mockedCancel).not.toHaveBeenCalled();
  });

  it('pedido que já mudou de status mostra o aviso e o status novo', async () => {
    mockedFind
      .mockResolvedValueOnce([order(1, 'pending')])
      .mockResolvedValueOnce([order(1, 'paid')]);
    mockedCancel.mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 409,
        data: { message: 'Only pending orders can be canceled' },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    render(<OrdersPage />);

    fireEvent.click(
      await screen.findByRole('button', { name: 'Cancelar pedido' })
    );

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Este pedido não pode mais ser cancelado'
    );
    await waitFor(() => expect(screen.getByText('Pago')).toBeInTheDocument());
  });
});
