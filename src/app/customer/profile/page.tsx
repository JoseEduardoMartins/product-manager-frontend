'use client';

import { Button, Form, FormField } from '@/components/form';
import { useProfile } from './useProfile';

const Profile = () => {
  const { methods, handleSubmit } = useProfile();

  const optionsCountry = [
    {
      label: 'Brasil',
      value: '1'
    },
    {
      label: 'Argentina',
      value: '2'
    },
    {
      label: 'Peru',
      value: '3'
    }
  ];

  return (
    <div className="w-full flex flex-row">
      <div className="basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Dados pessoais
        </h4>
        <Form methods={methods} handleSubmit={handleSubmit}>
          <FormField
            label="Nome"
            name="name"
            type="text"
            required={true}
            size="small"
          />
          <FormField
            label="Data de nascimento"
            name="birthdate"
            type="date"
            required={true}
            size="small"
          />
          <FormField
            label="Telefone"
            name="phone"
            type="tel"
            required={true}
            size="small"
          />
          <FormField
            label="Cpf"
            name="tax_id"
            type="text"
            mask="###.###.###-##"
            required={true}
            size="small"
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            placeholder="nome@email.com"
            required={true}
            size="small"
          />
          <FormField
            label="Senha"
            name="password"
            type="password"
            required={true}
            size="small"
          />
          <Button>Salvar</Button>
        </Form>
      </div>
      <div className="basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Endereço
        </h4>
        <Form methods={methods} handleSubmit={handleSubmit}>
          <FormField
            label="Cep"
            name="zipcode"
            type="text"
            mask="#####-##"
            placeholder="00000-000"
            required={true}
            size="small"
          />
          <FormField
            label="Pais"
            name="country"
            type="select"
            options={optionsCountry}
            required={true}
            size="small"
          />
          <FormField
            label="Estado"
            name="state"
            type="text"
            required={true}
            size="small"
          />
          <FormField
            label="Cidade"
            name="city"
            type="text"
            required={true}
            size="small"
          />
          <FormField
            label="Rua"
            name="street"
            type="text"
            placeholder="Ex: Rua Padre Bento Ibañez"
            required={true}
            size="small"
          />
          <FormField
            label="Numero"
            name="number"
            type="number"
            placeholder="Ex: 85"
            required={true}
            size="small"
          />
          <FormField
            label="Complemento"
            name="number"
            type="text"
            placeholder="Ex: Sala, apartamento..."
            required={true}
            size="small"
          />
          <Button>Salvar</Button>
        </Form>
      </div>
    </div>
  );
};

export default Profile;
