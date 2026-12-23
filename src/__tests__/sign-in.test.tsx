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
});
