export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'shipped'
  | 'delivered'
  | 'canceled';

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  pending: 'Aguardando pagamento',
  paid: 'Pago',
  shipped: 'Enviado',
  delivered: 'Entregue',
  canceled: 'Cancelado'
};

export type OrderItem = {
  id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: number;
};

export type OrderAddress = {
  id: number;
  street: string;
  number?: number | null;
  complement?: string | null;
  zipcode: string;
};

export type Order = {
  id: number;
  status: OrderStatus;
  total: number;
  address_id: number;
  address?: OrderAddress | null;
  items: OrderItem[];
  created_at: string;
};
