'use client';

import { Button, Form, FormField } from '@/components/form';
import { useSignIn } from './useSignIn';

const SignIn = () => {
  const { methods, handleSubmit, notice, unconfirmedEmail } = useSignIn();

  return (
    <main className="w-full min-h-screen bg-zinc-200 py-4 px-4">
      <div className="w-full max-w-xl m-auto flex flex-col items-center gap-y-6 mt-2">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <div className="w-full bg-white pt-8 pb-10 px-6 md:px-10 shadow-md rounded-lg">
          <div className="flex flex-col gap-y-4 text-[#212B36]">
            <h4 className="break-inside-avoid font-body text-xl font-bold ">
              Entre com a sua conta
            </h4>
            {notice && (
              <div
                className="rounded-lg bg-lime-50 p-3 text-lime-800"
                role="status"
              >
                {notice}
              </div>
            )}
            <Form methods={methods} handleSubmit={handleSubmit}>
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
              <a
                className="font-bold text-lime-600 hover:cursor-pointer hover:underline  false"
                href="/password-recovery"
              >
                Esqueci minha senha
              </a>
              <Button>Entrar</Button>
            </Form>
            {unconfirmedEmail && (
              <a
                className="font-bold text-lime-600 hover:underline"
                href={`/confirm-sign-up?email=${encodeURIComponent(unconfirmedEmail)}`}
              >
                Confirmar o e-mail ou receber um novo código
              </a>
            )}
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
