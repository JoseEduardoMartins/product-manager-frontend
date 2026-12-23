import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { signInSchema } from './schemas';
import { SignInType } from './types';

export const useSignIn = () => {
  const { signIn } = useContext(AuthContext);
  const [justConfirmed, setJustConfirmed] = useState(false);

  useEffect(() => {
    setJustConfirmed(
      new URLSearchParams(window.location.search).get('confirmed') === '1'
    );
  }, []);

  const methods = useForm<SignInType>({
    resolver: zodResolver(signInSchema)
  });

  const handleSubmit = async (data: SignInType) => {
    try {
      await signIn(data);
    } catch (error) {
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return { methods, handleSubmit, justConfirmed };
};
