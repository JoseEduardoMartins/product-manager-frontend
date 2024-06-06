'use client';

import { Button, Form, FormField } from '@/components/form';
import { useProfile } from './useProfile';

const Profile = () => {
  const { methods, handleSubmit } = useProfile();

  return (
    <div className="w-full flex flex-row">
      <div className="basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Dados pessoais
        </h4>
        <Form methods={methods} handleSubmit={handleSubmit}>
          <FormField label="Nome" name="name" type="text" required={true} />
          <FormField
            label="Data de nascimento"
            name="birthdate"
            type="date"
            required={true}
          />
          <FormField label="Telefone" name="phone" type="tel" required={true} />
          <FormField
            label="Cpf"
            name="tax_id"
            type="text"
            mask="###.###.###-##"
            required={true}
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            placeholder="nome@email.com"
            required={true}
          />
          <FormField
            label="Senha"
            name="password"
            type="password"
            required={true}
          />
          <Button>Salvar</Button>
        </Form>
      </div>
      <div className="basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Dados pessoais
        </h4>
        <Form methods={methods} handleSubmit={handleSubmit}>
          <FormField label="Nome" name="name" type="text" required={true} />
          <FormField
            label="Data de nascimento"
            name="birthdate"
            type="date"
            required={true}
          />
          <FormField label="Telefone" name="phone" type="tel" required={true} />
          <FormField
            label="Cpf"
            name="tax_id"
            type="text"
            mask="###.###.###-##"
            required={true}
          />
          <FormField
            label="E-mail"
            name="email"
            type="email"
            placeholder="nome@email.com"
            required={true}
          />
          <FormField
            label="Senha"
            name="password"
            type="password"
            required={true}
          />
          <Button>Salvar</Button>
        </Form>
      </div>
    </div>
  );
};

export default Profile;
