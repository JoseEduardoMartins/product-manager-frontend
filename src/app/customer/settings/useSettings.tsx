import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ChangePasswordType, changePasswordSchema } from './schemas';

const EMPTY: ChangePasswordType = {
  current_password: '',
  password: '',
  password_confirmation: ''
};

export const useSettings = () => {
  const { changePassword, signOutEverywhere } = useContext(AuthContext);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState('');

  const passwordMethods = useForm<ChangePasswordType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: EMPTY
  });

  const submitPassword = async ({
    current_password,
    password
  }: ChangePasswordType) => {
    setPasswordSaved(false);
    try {
      await changePassword({ current_password, password });
      passwordMethods.reset(EMPTY);
      setPasswordSaved(true);
    } catch (error) {
      passwordMethods.setError('root', {
        message: getApiErrorMessage(error)
      });
    }
  };

  const handleSignOutEverywhere = async () => {
    if (
      !window.confirm(
        'Sair de todos os aparelhos? Você também vai precisar entrar de novo aqui.'
      )
    )
      return;

    setIsSigningOut(true);
    setSignOutError('');
    try {
      await signOutEverywhere();
    } catch (error) {
      setSignOutError(getApiErrorMessage(error));
      setIsSigningOut(false);
    }
  };

  return {
    passwordMethods,
    submitPassword,
    passwordSaved,
    handleSignOutEverywhere,
    isSigningOut,
    signOutError
  };
};
