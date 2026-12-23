import { AuthContext } from '@/contexts/AuthContext';
import { getApiErrorMessage } from '@/services/api-error';
import {
  City,
  Country,
  State,
  createAddress,
  findAddress,
  findCities,
  findCountries,
  findStates,
  updateAddress
} from '@/services/location';
import { updateUserRequest } from '@/services/user';
import { applyMask } from '@/utils/formatters/string-formatter';
import { PHONE_MASK } from '@/utils/validators/user-fields';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { addressSchema, userSchema } from './schemas';
import { AddressType, UserType } from './types';

const toOptions = (items: Array<{ id: number; name: string }>) =>
  items.map(({ id, name }) => ({ label: name, value: String(id) }));

export const useProfile = () => {
  const { user, refreshUser } = useContext(AuthContext);
  const [userSaved, setUserSaved] = useState(false);
  const [addressSaved, setAddressSaved] = useState(false);

  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);

  const userMethods = useForm<UserType>({ resolver: zodResolver(userSchema) });
  const addressMethods = useForm<AddressType>({
    resolver: zodResolver(addressSchema)
  });

  // Preenche com os dados atuais quando o usuário carrega.
  useEffect(() => {
    if (!user) return;
    userMethods.reset({
      name: user.name,
      birthdate: user.birthdate?.slice(0, 10) as unknown as Date,
      phone: applyMask({ value: user.phone, mask: PHONE_MASK }),
      password: ''
    });
  }, [user, userMethods]);

  useEffect(() => {
    findCountries()
      .then(setCountries)
      .catch(() => setCountries([]));
  }, []);

  useEffect(() => {
    if (!user?.address_id) return;
    findAddress(user.address_id)
      .then((address) => {
        if (!address) return;
        addressMethods.reset({
          ...address,
          number: address.number ?? undefined,
          complement: address.complement ?? ''
        });
      })
      .catch(() => undefined);
  }, [user?.address_id, addressMethods]);

  // País → estados → cidades.
  const countryId = Number(addressMethods.watch('country_id')) || 0;
  const stateId = Number(addressMethods.watch('state_id')) || 0;

  useEffect(() => {
    setStates([]);
    if (!countryId) return;
    findStates(countryId)
      .then(setStates)
      .catch(() => undefined);
  }, [countryId]);

  useEffect(() => {
    setCities([]);
    if (!stateId) return;
    findCities(stateId)
      .then(setCities)
      .catch(() => undefined);
  }, [stateId]);

  // Reaplica só depois que as <option> existirem no DOM.
  useEffect(() => {
    if (!states.length) return;
    const current = Number(addressMethods.getValues('state_id'));
    addressMethods.setValue(
      'state_id',
      states.some(({ id }) => id === current) ? current : 0
    );
  }, [states, addressMethods]);

  useEffect(() => {
    if (!cities.length) return;
    const current = Number(addressMethods.getValues('city_id'));
    addressMethods.setValue(
      'city_id',
      cities.some(({ id }) => id === current) ? current : 0
    );
  }, [cities, addressMethods]);

  const submitUser = async ({ password, ...data }: UserType) => {
    if (!user) return;
    setUserSaved(false);
    try {
      await updateUserRequest(user.id, {
        ...data,
        ...(password ? { password } : {})
      });
      await refreshUser();
      setUserSaved(true);
    } catch (error) {
      userMethods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  const submitAddress = async (data: AddressType) => {
    if (!user) return;
    setAddressSaved(false);
    try {
      if (user.address_id) {
        await updateAddress(user.address_id, data);
      } else {
        const { id } = await createAddress(data);
        await updateUserRequest(user.id, { address_id: id });
        await refreshUser();
      }
      setAddressSaved(true);
    } catch (error) {
      addressMethods.setError('root', { message: getApiErrorMessage(error) });
    }
  };

  return {
    user,
    userMethods,
    addressMethods,
    submitUser,
    submitAddress,
    userSaved,
    addressSaved,
    countryOptions: toOptions(countries),
    stateOptions: toOptions(states),
    cityOptions: toOptions(cities)
  };
};
