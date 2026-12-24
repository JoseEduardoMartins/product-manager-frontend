import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAxiosError } from 'axios';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { signInSchema } from './schemas';
import { SignInType } from './types';

const UNVERIFIED = 'User is not verified, check your email';

/** Conta bloqueada por senhas erradas: a API diz quantos segundos faltam. */
const lockedMessage = (error: unknown): string | null => {
  if (!isAxiosError(error) || error.response?.status !== 429) return null;
  const seconds = Number(error.response.data?.retry_after);
  if (!seconds) return null;

  const minutes = Math.ceil(seconds / 60);
  return `Muitas senhas erradas seguidas: por segurança, o login desta conta está bloqueado por ${minutes} ${
    minutes === 1 ? 'minuto' : 'minutos'
  }. Use "Esqueci minha senha" para entrar agora.`;
};

const isUnverified = (message: unknown) =>
  Array.isArray(message)
    ? message.includes(UNVERIFIED)
    : message === UNVERIFIED;

export const useSignIn = () => {
  const { signIn } = useContext(AuthContext);
  const [notice, setNotice] = useState('');
  const [unconfirmedEmail, setUnconfirmedEmail] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('confirmed') === '1')
      setNotice('Conta confirmada! Agora é só entrar.');
    else if (params.get('reset') === '1')
      setNotice('Senha alterada! Entre com a senha nova.');
    else if (params.get('expired') === '1')
      setNotice(
        'Sua sessão foi encerrada (a senha foi trocada ou você saiu de todos os aparelhos). Entre de novo.'
      );
    else if (params.get('signed_out') === 'all')
      setNotice('Você saiu de todos os aparelhos.');
  }, []);

  const methods = useForm<SignInType>({
    resolver: zodResolver(signInSchema)
  });

  const handleSubmit = async (data: SignInType) => {
    setUnconfirmedEmail('');
    try {
      await signIn(data);
    } catch (error) {
      // Conta sem e-mail confirmado: oferece o caminho para confirmar.
      if (isAxiosError(error) && isUnverified(error.response?.data?.message))
        setUnconfirmedEmail(data.email);
      methods.setError('root', {
        message: lockedMessage(error) ?? getApiErrorMessage(error)
      });
    }
  };

  return { methods, handleSubmit, notice, unconfirmedEmail };
};
