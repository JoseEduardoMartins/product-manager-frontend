import { AuthContext } from '@/contexts/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { userSchema } from './schemas';
import { UserType } from './types';

export const useProfile = () => {
  const { signUp } = useContext(AuthContext);

  const methods = useForm<UserType>({
    resolver: zodResolver(userSchema)
  });

  return {
    methods,
    handleSubmit: signUp
  };
};
