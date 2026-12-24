'use client';

import { Button, Form, FormField } from '@/components/form';
import { useSettings } from './useSettings';

const Settings = () => {
  const {
    passwordMethods,
    submitPassword,
    passwordSaved,
    handleSignOutEverywhere,
    isSigningOut,
    signOutError
  } = useSettings();

  return (
    <div className="w-full flex flex-col lg:flex-row">
      <section className="lg:basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Trocar senha
        </h4>
        <p className="text-sm text-gray-600">
          Ao trocar a senha, você continua conectado aqui e sai de todos os
          outros aparelhos.
        </p>
        {passwordSaved && (
          <div
            className="rounded-lg bg-lime-50 p-3 text-lime-800"
            role="status"
          >
            Senha alterada. Os outros aparelhos foram desconectados.
          </div>
        )}
        <Form methods={passwordMethods} handleSubmit={submitPassword}>
          <FormField
            label="Senha atual"
            name="current_password"
            type="password"
            required
            size="small"
          />
          <FormField
            label="Senha nova"
            name="password"
            type="password"
            required
            size="small"
          />
          <FormField
            label="Repita a senha nova"
            name="password_confirmation"
            type="password"
            required
            size="small"
          />
          <Button>Salvar senha</Button>
        </Form>
      </section>
      <section className="lg:basis-1/2 p-8 flex flex-col gap-y-4 text-[#212B36]">
        <h4 className="break-inside-avoid font-body text-xl font-bold ">
          Aparelhos conectados
        </h4>
        <p className="text-sm text-gray-600">
          Esqueceu a conta aberta em outro computador ou celular? Saia de todos
          os aparelhos de uma vez, inclusive deste.
        </p>
        {signOutError && (
          <div className="rounded-lg bg-red-50 p-3 text-red-800" role="alert">
            {signOutError}
          </div>
        )}
        <button
          type="button"
          onClick={handleSignOutEverywhere}
          disabled={isSigningOut}
          className="self-start rounded-lg border border-red-600 px-4 py-2 font-bold text-red-600 hover:bg-red-50 disabled:opacity-60"
        >
          {isSigningOut ? 'Saindo…' : 'Sair de todos os aparelhos'}
        </button>
      </section>
    </div>
  );
};

export default Settings;
