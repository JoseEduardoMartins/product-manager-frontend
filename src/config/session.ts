import { isAxiosError } from 'axios';

/** Respostas da API que significam "este token não vale mais". */
const DEAD_SESSION_CODES = ['TOKEN_REVOKED', 'TOKEN_INVALID', 'USER_INACTIVE'];

export const isDeadSession = (error: unknown): boolean =>
  isAxiosError(error) &&
  error.response?.status === 401 &&
  DEAD_SESSION_CODES.includes(error.response.data?.token);

/** Páginas que só existem logado (as mesmas do middleware). */
export const isProtectedPath = (pathname: string): boolean =>
  pathname === '/cart' ||
  pathname === '/customer' ||
  pathname.startsWith('/customer/');
