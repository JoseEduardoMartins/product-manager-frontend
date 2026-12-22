import http from '../config/http';
import { User } from '@/types/user';

export type SignInDataType = {
  email: string;
  password: string;
};

export type SignUpDataType = {
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  password: string;
};

export const signInRequest = async (
  credentials: SignInDataType
): Promise<{ token: string; user: User }> => {
  const { data } = await http.post('/auth/login', credentials);
  return data;
};

export const signUpRequest = async (
  user: SignUpDataType
): Promise<{ id: number }> => {
  const { data } = await http.post('/auth/register', user);
  return data;
};

export const confirmSignUpRequest = async (payload: {
  email: string;
  security_code: string;
}): Promise<void> => {
  await http.post('/auth/confirm', payload);
};

export const meRequest = async (): Promise<User> => {
  const { data } = await http.get('/auth/me');
  return data;
};

export const signOutRequest = async (): Promise<void> => {
  await http.post('/auth/logout');
};
