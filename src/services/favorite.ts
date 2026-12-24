import http from '../config/http';
import { Favorite } from '@/types/favorite';

export const findFavorites = async (): Promise<Favorite[]> => {
  const { data } = await http.get('/favorites');
  return data;
};

export const findFavoriteIds = async (): Promise<number[]> => {
  const { data } = await http.get('/favorites/ids');
  return data.product_ids;
};

export const addFavorite = async (product_id: number): Promise<void> => {
  await http.post('/favorites', { product_id });
};

export const removeFavorite = async (productId: number): Promise<void> => {
  await http.delete(`/favorites/${productId}`);
};
