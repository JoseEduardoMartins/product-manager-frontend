import { AuthContext } from '@/contexts/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { userSchema } from './schemas';
import { UserType } from './types';
import { find, countryResponseType } from '@/services/country';

export const useProfile = () => {
  const { signUp } = useContext(AuthContext);
  const [countries, setCountries] = useState<countryResponseType[]>([]);

  const methods = useForm<UserType>({
    resolver: zodResolver(userSchema)
  });

  const loadCountries = async () => {
    const filters = {
      select: ['id', 'name']
    };

    const response = await find(filters);
    setCountries(response);
  };

  useEffect(() => {
    loadCountries();
  }, []);

  return {
    methods,
    handleSubmit: signUp,
    countries
  };
};
