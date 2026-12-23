import http from '../config/http';
import { Product } from '@/types/product';

export const findProducts = async (
  filters: Partial<Pick<Product, 'category_id' | 'company_id'>> = {}
): Promise<Product[]> => {
  const { data } = await http.get('/products', {
    params: { is_active: true, ...filters }
  });
  return data;
};

export const findProduct = async (id: number): Promise<Product | null> => {
  const { data } = await http.get(`/products/${id}`);
  return data || null;
};
