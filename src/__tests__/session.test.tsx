import { render, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import { parseCookies, setCookie } from 'nookies';
import http, { TOKEN_COOKIE } from '@/config/http';
import { isDeadSession, isProtectedPath } from '@/config/session';
import { AuthProvider } from '@/contexts/AuthContext';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/services/auth', () => ({
  meRequest: jest.fn().mockResolvedValue({ id: 1, email: 'a@b.com' })
}));

const unauthorized = (token?: string) =>
  new AxiosError('x', '401', undefined, undefined, {
    status: 401,
    statusText: 'Unauthorized',
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: { message: 'x', ...(token && { token }) }
  });

type Handler = { rejected: (error: unknown) => Promise<unknown> };
const lastResponseHandler = () => {
  const { handlers } = http.interceptors.response as unknown as {
    handlers: Array<Handler | null>;
  };
  return handlers.filter(Boolean).at(-1) as Handler;
};

describe('sessão derrubada', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    setCookie(undefined, TOKEN_COOKIE, 'velho', { path: '/' });
  });

  it('reconhece só os 401 de token morto', () => {
    expect(isDeadSession(unauthorized('TOKEN_REVOKED'))).toBe(true);
    expect(isDeadSession(unauthorized('TOKEN_INVALID'))).toBe(true);
    expect(isDeadSession(unauthorized('USER_INACTIVE'))).toBe(true);
    // Senha errada no login também é 401, mas não derruba sessão nenhuma.
    expect(isDeadSession(unauthorized())).toBe(false);
    expect(isDeadSession(new Error('x'))).toBe(false);
  });

  it('páginas protegidas são as do middleware', () => {
    expect(isProtectedPath('/cart')).toBe(true);
    expect(isProtectedPath('/customer/order')).toBe(true);
    expect(isProtectedPath('/products/1')).toBe(false);
    expect(isProtectedPath('/customers')).toBe(false);
  });

  it('em página protegida: apaga o cookie e manda entrar de novo', async () => {
    window.history.pushState({}, '', '/customer/order');
    render(<AuthProvider>x</AuthProvider>);
    await waitFor(() => expect(lastResponseHandler()).toBeDefined());

    const error = unauthorized('TOKEN_REVOKED');
    await expect(lastResponseHandler().rejected(error)).rejects.toBe(error);

    expect(parseCookies()[TOKEN_COOKIE]).toBeUndefined();
    expect(push).toHaveBeenCalledWith(
      '/sign-in?expired=1&redirect=%2Fcustomer%2Forder'
    );
  });

  it('em página pública: só apaga a sessão, sem redirecionar', async () => {
    window.history.pushState({}, '', '/products/1');
    render(<AuthProvider>x</AuthProvider>);
    await waitFor(() => expect(lastResponseHandler()).toBeDefined());

    await expect(
      lastResponseHandler().rejected(unauthorized('TOKEN_REVOKED'))
    ).rejects.toBeDefined();

    expect(parseCookies()[TOKEN_COOKIE]).toBeUndefined();
    expect(push).not.toHaveBeenCalled();
  });
});
