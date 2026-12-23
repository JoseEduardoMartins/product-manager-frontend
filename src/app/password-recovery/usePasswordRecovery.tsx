import { getApiErrorMessage } from '@/services/api-error';
import { forgotPasswordRequest } from '@/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { PasswordRecoveryType, passwordRecoverySchema } from './schemas';

export const usePasswordRecovery = () => {
  const router = useRouter();

  const methods = useForm<PasswordRecoveryType>({
    resolver: zodResolver(passwordRecoverySchema)
  });

  const handleSubmit = async ({ email }: PasswordRecoveryType) => {
    try {
      await forgotPasswordRequest(email);
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (error) {
      methods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return { methods, handleSubmit };
};
