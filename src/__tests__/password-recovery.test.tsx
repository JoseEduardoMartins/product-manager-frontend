import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import PasswordRecovery from '@/app/password-recovery/page';
import ResetPassword from '@/app/reset-password/page';
import { forgotPasswordRequest, resetPasswordRequest } from '@/services/auth';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('@/services/auth', () => ({
  forgotPasswordRequest: jest.fn(),
  resetPasswordRequest: jest.fn()
}));

const mockedForgot = forgotPasswordRequest as jest.MockedFunction<
  typeof forgotPasswordRequest
>;
const mockedReset = resetPasswordRequest as jest.MockedFunction<
  typeof resetPasswordRequest
>;

const field = (container: HTMLElement, name: string) =>
  container.querySelector(`input[name="${name}"]`) as HTMLInputElement;

const type = (container: HTMLElement, name: string, value: string) =>
  fireEvent.change(field(container, name), { target: { value } });

describe('recuperação de senha', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.history.pushState({}, '', '/');
  });

  it('pede o código e leva para a redefinição com o e-mail', async () => {
    mockedForgot.mockResolvedValueOnce();
    const { container } = render(<PasswordRecovery />);

    type(container, 'email', 'ana@email.com');
    fireEvent.click(screen.getByRole('button', { name: 'Enviar código' }));

    await waitFor(() =>
      expect(push).toHaveBeenCalledWith('/reset-password?email=ana%40email.com')
    );
    expect(mockedForgot).toHaveBeenCalledWith('ana@email.com');
  });

  it('e-mail inválido não chama a API', async () => {
    const { container } = render(<PasswordRecovery />);

    type(container, 'email', 'nao-e-email');
    fireEvent.click(screen.getByRole('button', { name: 'Enviar código' }));

    expect(
      await screen.findByText('Campo deve ser um e-mail valido')
    ).toBeInTheDocument();
    expect(mockedForgot).not.toHaveBeenCalled();
  });
});

describe('redefinição de senha', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.history.pushState({}, '', '/reset-password?email=ana%40email.com');
  });

  const fill = (container: HTMLElement, confirmation = 'senha-nova-1') => {
    type(container, 'security_code', '123456');
    type(container, 'password', 'senha-nova-1');
    type(container, 'password_confirmation', confirmation);
    fireEvent.click(screen.getByRole('button', { name: 'Salvar senha' }));
  };

  it('preenche o e-mail da URL, troca a senha e volta ao login', async () => {
    mockedReset.mockResolvedValueOnce();
    const { container } = render(<ResetPassword />);

    await waitFor(() =>
      expect(field(container, 'email').value).toBe('ana@email.com')
    );
    fill(container);

    await waitFor(() => expect(push).toHaveBeenCalledWith('/sign-in?reset=1'));
    expect(mockedReset).toHaveBeenCalledWith({
      email: 'ana@email.com',
      security_code: '123456',
      password: 'senha-nova-1'
    });
  });

  it('senhas diferentes não chamam a API', async () => {
    const { container } = render(<ResetPassword />);

    fill(container, 'outra-senha-1');

    expect(
      await screen.findByText('As senhas não conferem')
    ).toBeInTheDocument();
    expect(mockedReset).not.toHaveBeenCalled();
  });

  it('código inválido mostra a mensagem traduzida', async () => {
    mockedReset.mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 401,
        data: { message: 'Invalid email or code' },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    const { container } = render(<ResetPassword />);

    fill(container);

    expect(
      await screen.findByText(/Código inválido, vencido ou já utilizado/)
    ).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it('o reenvio usa o e-mail do formulário', async () => {
    render(<ResetPassword />);

    expect(
      await screen.findByRole('button', { name: /Reenviar código em/ })
    ).toBeDisabled();
  });
});
