'use client';

import { AuthCard } from '@/components/auth/auth-card';
import { Button, Form, FormField } from '@/components/form';
import { usePasswordRecovery } from './usePasswordRecovery';

const PasswordRecovery = () => {
  const { methods, handleSubmit } = usePasswordRecovery();

  return (
    <AuthCard title="Esqueci minha senha">
      <p className="text-sm text-gray-600">
        Informe o e-mail da sua conta. Vamos enviar um código de 6 dígitos para
        você criar uma senha nova.
      </p>
      <Form methods={methods} handleSubmit={handleSubmit}>
        <FormField
          label="E-mail"
          name="email"
          type="email"
          placeholder="nome@email.com"
          required={true}
        />
        <Button>Enviar código</Button>
      </Form>
      <h2 className="break-inside-avoid font-body text-subtitle1 font-semi-bold ">
        Lembrou a senha?{' '}
        <a
          className="font-bold text-lime-600 hover:cursor-pointer hover:underline"
          href="/sign-in"
        >
          Fazer login
        </a>
      </h2>
    </AuthCard>
  );
};

export default PasswordRecovery;
