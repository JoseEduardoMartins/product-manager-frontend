'use client';

import { ORDER_STATUS_LABEL, Order, OrderAddress } from '@/types/order';
import { formatMoney } from '@/utils/formatters/number-formatter';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useOrders } from './useOrders';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  });

const formatAddress = ({ street, number, complement, zipcode }: OrderAddress) =>
  [street, number, complement, zipcode].filter(Boolean).join(', ');

type OrderCardProps = {
  order: Order;
  isCanceling: boolean;
  onCancel: (order: Order) => void;
};

const OrderCard = ({ order, isCanceling, onCancel }: OrderCardProps) => (
  <article
    className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4"
    aria-label={`Pedido #${order.id}`}
  >
    <header className="flex flex-row flex-wrap items-center justify-between gap-2">
      <div>
        <h5 className="font-bold">Pedido #{order.id}</h5>
        <span className="text-sm text-gray-600">
          {formatDate(order.created_at)}
        </span>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-sm font-semibold ${
          order.status === 'canceled' ? 'bg-red-50 text-red-700' : 'bg-zinc-100'
        }`}
      >
        {ORDER_STATUS_LABEL[order.status] ?? order.status}
      </span>
    </header>
    <ul className="text-sm">
      {order.items.map((item) => (
        <li key={item.id} className="flex flex-row justify-between gap-4">
          <span>
            {item.quantity}x {item.product_name}
          </span>
          <span>{formatMoney(item.unit_price * item.quantity)}</span>
        </li>
      ))}
    </ul>
    <footer className="flex flex-row flex-wrap items-end justify-between gap-2 border-t pt-3">
      {order.address && (
        <span className="text-sm text-gray-600">
          Entrega: {formatAddress(order.address)}
        </span>
      )}
      <div className="flex flex-row items-center gap-4">
        {order.status === 'pending' && (
          <button
            type="button"
            onClick={() => onCancel(order)}
            disabled={isCanceling}
            className="rounded-lg border border-red-200 px-3 py-1 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-60"
          >
            {isCanceling ? 'Cancelando...' : 'Cancelar pedido'}
          </button>
        )}
        <span>
          Total: <strong>{formatMoney(order.total)}</strong>
        </span>
      </div>
    </footer>
  </article>
);

const Orders = () => {
  const { orders, isLoading, error, cancelingId, canceledId, cancel } =
    useOrders();
  const created = useSearchParams().get('created');

  return (
    <div className="flex flex-col gap-y-4 p-8 text-[#212B36]">
      <h4 className="font-body text-xl font-bold">Pedidos</h4>
      {/* Depois de cancelar algo, o aviso de pedido criado deixa de fazer sentido. */}
      {created && !canceledId && (
        <div className="rounded-lg bg-lime-50 p-3 text-lime-800" role="status">
          Pedido #{created} realizado com sucesso!
        </div>
      )}
      {canceledId && (
        <div className="rounded-lg bg-zinc-100 p-3" role="status">
          Pedido #{canceledId} cancelado.
        </div>
      )}
      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-red-700" role="alert">
          {error}
        </div>
      )}
      {isLoading && <p className="text-gray-600">Carregando pedidos...</p>}
      {!isLoading && !error && !orders.length && (
        <p className="text-gray-600">
          Você ainda não fez pedidos.{' '}
          <Link
            className="font-bold text-lime-600 hover:underline"
            href="/products"
          >
            Ver produtos
          </Link>
        </p>
      )}
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          isCanceling={cancelingId === order.id}
          onCancel={cancel}
        />
      ))}
    </div>
  );
};

// useSearchParams exige Suspense para não quebrar a renderização estática.
const OrdersPage = () => (
  <Suspense>
    <Orders />
  </Suspense>
);

export default OrdersPage;
