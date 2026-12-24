import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import Settings from '@/app/customer/settings/page';
import { AuthContext } from '@/contexts/AuthContext';

const changePassword = jest.fn();
const signOutEverywhere = jest.fn();

const renderSettings = () =>
  render(
    <AuthContext.Provider
      value={
        { changePassword, signOutEverywhere } as unknown as React.ContextType<
          typeof AuthContext
        >
      }
    >
      <Settings />
    </AuthContext.Provider>
  );

const field = (container: HTMLElement, name: string) =>
  container.querySelector(`input[name="${name}"]`) as HTMLInputElement;

const type = (container: HTMLElement, name: string, value: string) =>
  fireEvent.change(field(container, name), { target: { value } });

const fill = (
  container: HTMLElement,
  current: string,
  password: string,
  confirmation = password
) => {
  type(container, 'current_password', current);
  type(container, 'password', password);
  type(container, 'password_confirmation', confirmation);
  fireEvent.click(screen.getByRole('button', { name: 'Salvar senha' }));
};

const apiError = (message: string) =>
  new AxiosError('x', '400', undefined, undefined, {
    status: 400,
    statusText: 'Bad Request',
    headers: {},
    config: { headers: new AxiosHeaders() },
    data: { message: [message], statusCode: 400 }
  });

describe('configurações da conta', () => {
  beforeEach(() => jest.clearAllMocks());

  it('troca a senha, limpa o formulário e avisa', async () => {
    changePassword.mockResolvedValueOnce(undefined);
    const { container } = renderSettings();

    fill(container, 'senha-atual', 'senha-nova-1');

    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('Senha alterada')
    );
    expect(changePassword).toHaveBeenCalledWith({
      current_password: 'senha-atual',
      password: 'senha-nova-1'
    });
    expect(field(container, 'current_password').value).toBe('');
  });

  it('senhas novas diferentes não chegam na API', async () => {
    const { container } = renderSettings();

    fill(container, 'senha-atual', 'senha-nova-1', 'outra-senha-1');

    expect(await screen.findByText('As senhas não conferem')).toBeVisible();
    expect(changePassword).not.toHaveBeenCalled();
  });

  it('mostra o erro da API traduzido (senha atual errada)', async () => {
    changePassword.mockRejectedValueOnce(
      apiError('Current password is incorrect')
    );
    const { container } = renderSettings();

    fill(container, 'errada', 'senha-nova-1');

    expect(await screen.findByText('Senha atual incorreta')).toBeVisible();
  });

  it('sair de todos os aparelhos pede confirmação', async () => {
    const confirm = jest.spyOn(window, 'confirm');
    renderSettings();
    const button = screen.getByRole('button', {
      name: 'Sair de todos os aparelhos'
    });

    confirm.mockReturnValueOnce(false);
    fireEvent.click(button);
    expect(signOutEverywhere).not.toHaveBeenCalled();

    confirm.mockReturnValueOnce(true);
    signOutEverywhere.mockResolvedValueOnce(undefined);
    fireEvent.click(button);
    await waitFor(() => expect(signOutEverywhere).toHaveBeenCalledTimes(1));
    confirm.mockRestore();
  });
});
