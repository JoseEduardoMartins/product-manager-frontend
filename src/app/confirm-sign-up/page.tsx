'use client';

import { ResendCode } from '@/components/auth/resend-code';
import { Button, Form, FormField } from '@/components/form';
import { resendCodeRequest } from '@/services/auth';
import { useConfirmSignUp } from './useConfirmSignUp';

const ConfirmSignUp = () => {
  const { methods, handleSubmit, email, justSent } = useConfirmSignUp();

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
            <Form methods={methods} handleSubmit={handleSubmit}>
              <FormField
                label="E-mail"
                name="email"
                type="email"
                placeholder="nome@email.com"
                required={true}
              />
              <FormField
                label="Código de segurança"
                name="security_code"
                type="text"
                required={true}
              />
              <Button>Verificar</Button>
            </Form>
            {/* key: o cronômetro começa certo depois que a URL é lida. */}
            <ResendCode
              key={String(justSent)}
              email={email}
              request={resendCodeRequest}
              startWithCooldown={justSent}
            />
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
