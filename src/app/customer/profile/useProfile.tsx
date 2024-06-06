import { AuthContext } from '@/contexts/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { profileSchema } from './schemas';
import { ProfileType } from './types';

export const useProfile = () => {
  const { signUp } = useContext(AuthContext);

  const methods = useForm<ProfileType>({
    resolver: zodResolver(profileSchema)
  });

  return {
    methods,
    handleSubmit: signUp
  };
};
