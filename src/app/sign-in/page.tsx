'use client';

import Button from '@/components/form/button';
import Form from '@/components/form/form';
import { FormField } from '@/components/form/formField';
import { AuthContext } from '@/contexts/AuthContext';
import { zodResolver } from '@hookform/resolvers/zod';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const signInSchema = z.object({
  email: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .email({
      message: 'E-mail invalido'
    })
    .min(1, 'O e-mail precisa de no minimo 1 caracter')
    .max(150, 'O e-mail pode ter no maximo 150 caracteres'),
  password: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .min(8, 'A senha precisa de no minimo 8 caracteres')
    .max(50, 'A senha pode ter no maximo 50 caracteres')
});

type SignInType = z.infer<typeof signInSchema>;

const SignIn = () => {
  const { signIn } = useContext(AuthContext);
  const methods = useForm<SignInType>({
    resolver: zodResolver(signInSchema)
  });

  const userAuthentication = async (data: SignInType) => {
    console.log(data);

    await signIn(data);
  };

  return (
    <main className="w-full h-screen bg-zinc-200 py-4 px-4">
      <div className="w-full max-w-xl m-auto flex flex-col items-center gap-y-6 mt-2">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <div className="w-full bg-white pt-8 pb-10 px-6 md:px-10 shadow-md rounded-lg">
          <div className="flex flex-col gap-y-4 text-[#212B36]">
            <h4 className="break-inside-avoid font-body text-md font-bold ">
              Entre com a sua conta
            </h4>
            <Form methods={methods} handleSubmit={userAuthentication}>
              <FormField
                label="E-mail"
                name="email"
                type="email"
                placeholder="nome@email.com"
              />
              <FormField label="Senha" name="password" type="password" />
              <Button>Entrar</Button>
            </Form>
            <h2 className="break-inside-avoid font-body text-subtitle1 font-semi-bold ">
              Não tem conta?{' '}
              <a
                className="font-bold text-lime-600 hover:cursor-pointer hover:underline"
                href="/sign-up"
              >
                Cadastrar
              </a>
            </h2>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignIn;
