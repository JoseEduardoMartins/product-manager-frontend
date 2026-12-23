import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAxiosError } from 'axios';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { signInSchema } from './schemas';
import { SignInType } from './types';

const UNVERIFIED = 'User is not verified, check your email';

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
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return { methods, handleSubmit, notice, unconfirmedEmail };
};
