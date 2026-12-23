import { act, fireEvent, render, screen } from '@testing-library/react';
import { AxiosError, AxiosHeaders } from 'axios';
import { ResendCode } from '@/components/auth/resend-code';

const request = jest.fn();

describe('ResendCode', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    request.mockReset();
  });
  afterEach(() => jest.useRealTimers());

  it('reenvia para o e-mail e espera 60s para o próximo', async () => {
    request.mockResolvedValueOnce(undefined);
    render(<ResendCode email="ana@email.com" request={request} />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Reenviar código' }));
    });

    expect(request).toHaveBeenCalledWith('ana@email.com');
    expect(screen.getByRole('status')).toHaveTextContent(
      'enviamos um novo código'
    );
    expect(
      screen.getByRole('button', { name: 'Reenviar código em 60s' })
    ).toBeDisabled();

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(
      screen.getByRole('button', { name: 'Reenviar código em 59s' })
    ).toBeDisabled();

    for (let i = 0; i < 59; i++)
      act(() => {
        jest.advanceTimersByTime(1000);
      });
    expect(
      screen.getByRole('button', { name: 'Reenviar código' })
    ).toBeEnabled();
  });

  it('pode começar esperando (código acabou de ser enviado)', () => {
    render(
      <ResendCode email="ana@email.com" request={request} startWithCooldown />
    );

    expect(
      screen.getByRole('button', { name: 'Reenviar código em 60s' })
    ).toBeDisabled();
  });

  it('sem e-mail pede para preencher e não chama a API', async () => {
    render(<ResendCode email="" request={request} />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Reenviar código' }));
    });

    expect(screen.getByRole('alert')).toHaveTextContent('Informe o e-mail');
    expect(request).not.toHaveBeenCalled();
  });

  it('erro da API aparece e o botão continua liberado', async () => {
    request.mockRejectedValueOnce(
      new AxiosError('fail', 'ERR', undefined, undefined, {
        status: 400,
        data: { message: ['email must be an email'] },
        statusText: '',
        headers: {},
        config: { headers: new AxiosHeaders() }
      })
    );
    render(<ResendCode email="x" request={request} />);

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Reenviar código' }));
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'email must be an email'
    );
    expect(
      screen.getByRole('button', { name: 'Reenviar código' })
    ).toBeEnabled();
  });
});
