import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ConfirmSignUpType } from './types';
import { confirmSignUpSchema } from './shemas';

export const useConfirmSignUp = () => {
  const { confirmSignUp } = useContext(AuthContext);
  // Vindo do cadastro (?sent=1) o código acabou de ser enviado.
  const [justSent, setJustSent] = useState(false);

  const methods = useForm<ConfirmSignUpType>({
    resolver: zodResolver(confirmSignUpSchema)
  });

  // E-mail vem na URL (?email=) para sobreviver a um reload da página.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get('email');
    if (email) methods.setValue('email', email);
    setJustSent(params.get('sent') === '1');
  }, [methods]);

  const handleSubmit = async (data: ConfirmSignUpType) => {
    try {
      await confirmSignUp(data);
    } catch (error) {
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return {
    methods,
    handleSubmit,
    email: methods.watch('email') ?? '',
    justSent
  };
};
