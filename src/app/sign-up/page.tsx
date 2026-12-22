'use client';

import { Button, Form, FormField } from '@/components/form';
import { useSignUp } from './useSignUp';
import { PHONE_MASK } from '@/utils/validators/user-fields';

const SignUp = () => {
  const { methods, handleSubmit } = useSignUp();

  return (
    <main className="w-full min-h-screen bg-zinc-200 py-4 px-4">
      <div className="w-full max-w-xl m-auto flex flex-col items-center gap-y-6 mt-2">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <div className="w-full bg-white pt-8 pb-10 px-6 md:px-10 shadow-md rounded-lg">
          <div className="flex flex-col gap-y-4 text-[#212B36]">
            <h4 className="break-inside-avoid font-body text-xl font-bold ">
              Criar sua conta
            </h4>
            <Form methods={methods} handleSubmit={handleSubmit}>
              <FormField label="Nome" name="name" type="text" required={true} />
              <FormField
                label="Data de nascimento"
                name="birthdate"
                type="date"
                required={true}
              />
              <FormField
                label="Telefone"
                name="phone"
                type="text"
                mask={PHONE_MASK}
                placeholder="(48) 99999-9999"
                required={true}
              />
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
              <Button>Criar conta</Button>
            </Form>
            <h2 className="break-inside-avoid font-body text-subtitle1 font-semi-bold ">
              Já tem uma conta?{' '}
              <a
                className="font-bold text-lime-600 hover:cursor-pointer hover:underline"
                href="/sign-in"
              >
                Fazer login
              </a>
            </h2>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignUp;
