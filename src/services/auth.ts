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

/** Novo código de confirmação. A API responde igual exista o e-mail ou não. */
export const resendCodeRequest = async (email: string): Promise<void> => {
  await http.post('/auth/resend-code', { email });
};

/** Código para redefinir a senha. A API responde igual exista o e-mail ou não. */
export const forgotPasswordRequest = async (email: string): Promise<void> => {
  await http.post('/auth/forgot-password', { email });
};

export const resetPasswordRequest = async (payload: {
  email: string;
  security_code: string;
  password: string;
}): Promise<void> => {
  await http.post('/auth/reset-password', payload);
};

export const meRequest = async (): Promise<User> => {
  const { data } = await http.get('/auth/me');
  return data;
};

export const signOutRequest = async (): Promise<void> => {
  await http.post('/auth/logout');
};

/** Troca a senha de quem está logado. Devolve o token novo (os outros caem). */
export const changePasswordRequest = async (payload: {
  current_password: string;
  password: string;
}): Promise<{ token: string }> => {
  const { data } = await http.post('/auth/change-password', payload);
  return data;
};

/** Encerra a sessão em todos os aparelhos, inclusive neste. */
export const logoutAllRequest = async (): Promise<void> => {
  await http.post('/auth/logout-all');
};
