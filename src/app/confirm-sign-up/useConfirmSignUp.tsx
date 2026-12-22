import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ConfirmSignUpType } from './types';
import { confirmSignUpSchema } from './shemas';

export const useConfirmSignUp = () => {
  const { confirmSignUp } = useContext(AuthContext);

  const methods = useForm<ConfirmSignUpType>({
    resolver: zodResolver(confirmSignUpSchema)
  });

  // E-mail vem na URL (?email=) para sobreviver a um reload da página.
  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get('email');
    if (email) methods.setValue('email', email);
  }, [methods]);

  const handleSubmit = async (data: ConfirmSignUpType) => {
    try {
      await confirmSignUp(data);
    } catch (error) {
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return { methods, handleSubmit };
};
