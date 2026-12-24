'use client';

import { Button, Form, FormField } from '@/components/form';
import { PHONE_MASK } from '@/utils/validators/user-fields';
import { useProfile } from './useProfile';

const Saved = ({ visible }: { visible: boolean }) =>
  visible ? (
    <div className="rounded-lg bg-lime-50 p-3 text-lime-800" role="status">
      Dados salvos.
    </div>
  ) : null;

const Profile = () => {
  const {
    user,
    userMethods,
    addressMethods,
    submitUser,
    submitAddress,
    userSaved,
    addressSaved,
    countryOptions,
    stateOptions,
    cityOptions
  } = useProfile();

  return (
    <div className="w-full flex flex-col lg:flex-row">
      <div className="lg:basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Dados pessoais
        </h4>
        {user && (
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-gray-600">
            <dt>E-mail</dt>
            <dd>{user.email}</dd>
            <dt>CPF</dt>
            <dd>{user.tax_id}</dd>
          </dl>
        )}
        <Saved visible={userSaved} />
        <Form methods={userMethods} handleSubmit={submitUser}>
          <FormField
            label="Nome"
            name="name"
            type="text"
            required
            size="small"
          />
          <FormField
            label="Data de nascimento"
            name="birthdate"
            type="date"
            required
            size="small"
          />
          <FormField
            label="Telefone"
            name="phone"
            type="text"
            mask={PHONE_MASK}
            placeholder="(48) 99999-9999"
            required
            size="small"
          />
          <p className="text-sm text-gray-600">
            Para trocar a senha, vá em{' '}
            <a
              className="font-bold text-lime-600 hover:underline"
              href="/customer/settings"
            >
              Configurações
            </a>
            .
          </p>
          <Button>Salvar</Button>
        </Form>
      </div>
      <div className="lg:basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Endereço
        </h4>
        <Saved visible={addressSaved} />
        <Form methods={addressMethods} handleSubmit={submitAddress}>
          <FormField
            label="Cep"
            name="zipcode"
            type="text"
            mask="#####-###"
            placeholder="00000-000"
            required
            size="small"
          />
          <FormField
            label="País"
            name="country_id"
            type="select"
            options={countryOptions}
            required
            size="small"
          />
          <FormField
            label="Estado"
            name="state_id"
            type="select"
            options={stateOptions}
            required
            size="small"
          />
          <FormField
            label="Cidade"
            name="city_id"
            type="select"
            options={cityOptions}
            required
            size="small"
          />
          <FormField
            label="Rua"
            name="street"
            type="text"
            placeholder="Ex: Rua Padre Bento Ibañez"
            required
            size="small"
          />
          <FormField
            label="Número"
            name="number"
            type="number"
            placeholder="Ex: 85"
            size="small"
          />
          <FormField
            label="Complemento"
            name="complement"
            type="text"
            placeholder="Ex: Sala, apartamento..."
            size="small"
          />
          <Button>Salvar</Button>
        </Form>
      </div>
    </div>
  );
};

export default Profile;
