import { getApiErrorMessage } from '@/services/api-error';
import { resetPasswordRequest } from '@/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ResetPasswordType, resetPasswordSchema } from './schemas';

export const useResetPassword = () => {
  const router = useRouter();

  const methods = useForm<ResetPasswordType>({
    resolver: zodResolver(resetPasswordSchema)
  });

  // E-mail vem na URL (?email=) para sobreviver a um reload da página.
  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get('email');
    if (email) methods.setValue('email', email);
  }, [methods]);

  const handleSubmit = async ({
    email,
    security_code,
    password
  }: ResetPasswordType) => {
    try {
      await resetPasswordRequest({ email, security_code, password });
      router.push('/sign-in?reset=1');
    } catch (error) {
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return { methods, handleSubmit, email: methods.watch('email') ?? '' };
};
