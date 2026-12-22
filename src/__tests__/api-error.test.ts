import { AxiosError, AxiosHeaders } from 'axios';
import { getApiErrorMessage } from '@/services/api-error';

const apiError = (status: number, data: unknown) =>
  new AxiosError('fail', 'ERR', undefined, undefined, {
    status,
    data,
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() }
  });

describe('getApiErrorMessage', () => {
  it('traduz a mensagem conhecida do login', () => {
    expect(
      getApiErrorMessage(
        apiError(401, { message: ['Invalid email or password'] })
      )
    ).toBe('E-mail ou senha inválidos');
  });

  it('usa a primeira mensagem de validação', () => {
    expect(
      getApiErrorMessage(
        apiError(400, { message: ['a@b.com já está em uso.', 'x'] })
      )
    ).toBe('a@b.com já está em uso.');
  });

  it('sem resposta = servidor fora', () => {
    expect(getApiErrorMessage(new AxiosError('Network Error'))).toBe(
      'Não foi possível falar com o servidor.'
    );
  });

  it('erro desconhecido cai no fallback', () => {
    expect(getApiErrorMessage(new Error('x'), 'padrão')).toBe('padrão');
  });
});
