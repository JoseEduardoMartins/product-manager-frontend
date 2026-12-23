'use client';

import { AuthCard } from '@/components/auth/auth-card';
import { ResendCode } from '@/components/auth/resend-code';
import { Button, Form, FormField } from '@/components/form';
import { forgotPasswordRequest } from '@/services/auth';
import { useResetPassword } from './useResetPassword';

const ResetPassword = () => {
  const { methods, handleSubmit, email } = useResetPassword();

  return (
    <AuthCard title="Crie uma senha nova">
      <p className="text-sm text-gray-600">
        Digite o código de 6 dígitos que enviamos para o seu e-mail. Ele vale
        por 30 minutos.
      </p>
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
        <FormField
          label="Senha nova"
          name="password"
          type="password"
          required={true}
        />
        <FormField
          label="Repita a senha nova"
          name="password_confirmation"
          type="password"
          required={true}
        />
        <Button>Salvar senha</Button>
      </Form>
      <ResendCode
        email={email}
        request={forgotPasswordRequest}
        startWithCooldown
      />
      <h2 className="break-inside-avoid font-body text-subtitle1 font-semi-bold ">
        <a
          className="font-bold text-lime-600 hover:cursor-pointer hover:underline"
          href="/sign-in"
        >
          Voltar para o login
        </a>
      </h2>
    </AuthCard>
  );
};

export default ResetPassword;
