import http from '../config/http';

export type Country = { id: number; name: string };
export type State = { id: number; name: string; country_id: number };
export type City = { id: number; name: string; state_id: number };
export type Address = {
  id: number;
  street: string;
  number?: number | null;
  complement?: string | null;
  zipcode: string;
  country_id: number;
  state_id: number;
  city_id: number;
};
export type AddressInput = Omit<Address, 'id'>;

export const findCountries = async (): Promise<Country[]> => {
  const { data } = await http.get('/countries');
  return data;
};

export const findStates = async (country_id: number): Promise<State[]> => {
  const { data } = await http.get('/state', { params: { country_id } });
  return data;
};

export const findCities = async (state_id: number): Promise<City[]> => {
  const { data } = await http.get('/cities', { params: { state_id } });
  return data;
};

export const findAddress = async (id: number): Promise<Address | null> => {
  const { data } = await http.get(`/address/${id}`);
  return data || null;
};

export const createAddress = async (
  address: AddressInput
): Promise<{ id: number }> => {
  const { data } = await http.post('/address', address);
  return data;
};

export const updateAddress = async (
  id: number,
  address: Partial<AddressInput>
): Promise<void> => {
  await http.patch(`/address/${id}`, address);
};
