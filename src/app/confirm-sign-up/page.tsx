'use client';

import { Button, Form, FormField } from '@/components/form';
import { AuthContext } from '@/contexts/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const confirmSignUpSchema = z.object({
  security_code: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .min(6, 'Campo precisa de no minimo 6 caracter')
    .max(6, 'Campo pode ter no maximo 6 caracteres')
});

type ConfirmSignUpType = z.infer<typeof confirmSignUpSchema>;

const ConfirmSignUp = () => {
  const { confirmSignUp } = useContext(AuthContext);

  const methods = useForm<ConfirmSignUpType>({
    resolver: zodResolver(confirmSignUpSchema)
  });

  return (
    <main className="w-full min-h-screen bg-zinc-200 py-4 px-4">
      <div className="w-full max-w-xl m-auto flex flex-col items-center gap-y-6 mt-2">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <div className="w-full bg-white pt-8 pb-10 px-6 md:px-10 shadow-md rounded-lg">
          <div className="flex flex-col gap-y-4 text-[#212B36]">
            <h4 className="break-inside-avoid font-body text-xl font-bold ">
              Confirme a sua conta
            </h4>
            <Form methods={methods} handleSubmit={confirmSignUp}>
              <FormField
                label="Condigo de segurança"
                name="security_code"
                type="text"
                required={true}
              />
              <Button>Verificar</Button>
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

export default ConfirmSignUp;
