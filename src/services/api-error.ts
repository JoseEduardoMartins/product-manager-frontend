import { isAxiosError } from 'axios';

const TRANSLATIONS: Record<string, string> = {
  'Invalid email or password': 'E-mail ou senha inválidos',
  'User is not verified, check your email':
    'Confirme o seu e-mail antes de entrar',
  'User is not active, check your email': 'Conta inativa',
  'User is deleted, check your email': 'Conta removida',
  'Invalid email or code': 'Código inválido ou já utilizado'
};

/** Primeira mensagem legível de um erro da API (Nest devolve string ou string[]). */
export const getApiErrorMessage = (
  error: unknown,
  fallback = 'Não foi possível concluir. Tente novamente.'
): string => {
  if (!isAxiosError(error)) return fallback;
  if (!error.response) return 'Não foi possível falar com o servidor.';

  const message = error.response.data?.message;
  const first = Array.isArray(message) ? message[0] : message;

  if (typeof first !== 'string' || !first) return fallback;
  return TRANSLATIONS[first] ?? first;
};
