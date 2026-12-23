import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import SignIn from '@/app/sign-in/page';
import { AuthContext } from '@/contexts/AuthContext';

const signIn = jest.fn();

const renderSignIn = () =>
  render(
    <AuthContext.Provider
      value={{ signIn } as unknown as React.ContextType<typeof AuthContext>}
    >
      <SignIn />
    </AuthContext.Provider>
  );

describe('login', () => {
  beforeEach(() => {
    signIn.mockReset();
    window.history.pushState({}, '', '/sign-in');
  });

  it('avisa que a senha foi alterada', async () => {
    window.history.pushState({}, '', '/sign-in?reset=1');
    renderSignIn();

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Senha alterada!'
    );
  });

  it('conta não confirmada oferece o caminho para confirmar', async () => {
    signIn.mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 401,
        data: { message: ['User is not verified, check your email'] },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    const { container } = renderSignIn();

    fireEvent.change(container.querySelector('input[name="email"]')!, {
      target: { value: 'ana@email.com' }
    });
    fireEvent.change(container.querySelector('input[name="password"]')!, {
      target: { value: 'qualquer' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: /Confirmar o e-mail/ })
      ).toHaveAttribute('href', '/confirm-sign-up?email=ana%40email.com')
    );
    expect(
      screen.getByText('Confirme o seu e-mail antes de entrar')
    ).toBeInTheDocument();
  });

  const submitWith = (container: HTMLElement) => {
    fireEvent.change(container.querySelector('input[name="email"]')!, {
      target: { value: 'ana@email.com' }
    });
    fireEvent.change(container.querySelector('input[name="password"]')!, {
      target: { value: 'qualquer' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));
  };

  const tooMany = (data: object) =>
    new AxiosError('fail', 'ERR', undefined, undefined, {
      status: 429,
      data,
      statusText: '',
      headers: {},
      config: { headers: new AxiosHeaders() }
    });

  it('conta bloqueada mostra quanto falta e o caminho da redefinição', async () => {
    signIn.mockRejectedValueOnce(
      tooMany({
        message: ['Too many failed login attempts, try again later'],
        retry_after: 840
      })
    );
    const { container } = renderSignIn();

    submitWith(container);

    expect(
      await screen.findByText(/bloqueado por 14 minutos/)
    ).toHaveTextContent('Esqueci minha senha');
  });

  it('1 minuto no singular', async () => {
    signIn.mockRejectedValueOnce(
      tooMany({
        message: ['Too many failed login attempts, try again later'],
        retry_after: 30
      })
    );
    const { container } = renderSignIn();

    submitWith(container);

    expect(
      await screen.findByText(/bloqueado por 1 minuto\./)
    ).toBeInTheDocument();
  });

  it('limite por IP pede para aguardar', async () => {
    signIn.mockRejectedValueOnce(
      tooMany({
        statusCode: 429,
        message: 'Too many requests, try again later'
      })
    );
    const { container } = renderSignIn();

    submitWith(container);

    expect(
      await screen.findByText(/Muitas tentativas em pouco tempo/)
    ).toBeInTheDocument();
  });
});
