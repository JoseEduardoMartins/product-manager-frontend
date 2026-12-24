import { isAxiosError } from 'axios';

const TRANSLATIONS: Record<string, string> = {
  'Invalid email or password': 'E-mail ou senha inválidos',
  'User is not verified, check your email':
    'Confirme o seu e-mail antes de entrar',
  'User is not active, check your email': 'Conta inativa',
  'User is deleted, check your email': 'Conta removida',
  'Too many failed login attempts, try again later':
    'Muitas senhas erradas seguidas: por segurança, o login desta conta está bloqueado por alguns minutos. Use "Esqueci minha senha" para entrar agora.',
  'Too many requests, try again later':
    'Muitas tentativas em pouco tempo. Aguarde um minuto e tente de novo.',
  'Current password is incorrect': 'Senha atual incorreta',
  'New password must be different from the current one':
    'A senha nova precisa ser diferente da atual',
  'Session revoked, sign in again': 'Sua sessão foi encerrada. Entre de novo.',
  'Invalid email or code':
    'Código inválido, vencido ou já utilizado. Peça um novo código.',
  'Product is not available': 'Produto indisponível no momento',
  'Maximum quantity per product is 99': 'Quantidade máxima por produto é 99',
  'quantity must not be greater than 99': 'Quantidade máxima por produto é 99',
  'Delivery address is required':
    'Cadastre um endereço de entrega no seu perfil antes de finalizar',
  'Cart is empty': 'Seu carrinho está vazio',
  'Some products in your cart are no longer available':
    'Alguns produtos do carrinho não estão mais disponíveis: remova-os para continuar',
  'Only pending orders can be canceled':
    'Este pedido não pode mais ser cancelado',
  'Cart prices have changed, review your cart':
    'Alguns preços mudaram desde que você colocou no carrinho. Confira o total e finalize de novo.'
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
