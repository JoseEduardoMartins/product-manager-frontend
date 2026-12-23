'use client';

import { getApiErrorMessage } from '@/services/api-error';
import { useEffect, useState } from 'react';

/** Mesmo intervalo da API entre dois envios para o mesmo e-mail. */
export const RESEND_COOLDOWN_SECONDS = 60;

type ResendCodeProps = {
  email: string;
  request: (email: string) => Promise<void>;
  /** Acabou de enviar um código (ex.: vindo do cadastro): já começa esperando. */
  startWithCooldown?: boolean;
};

export const ResendCode = ({
  email,
  request,
  startWithCooldown = false
}: ResendCodeProps) => {
  const [secondsLeft, setSecondsLeft] = useState(
    startWithCooldown ? RESEND_COOLDOWN_SECONDS : 0
  );
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!secondsLeft) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const handleClick = async () => {
    setError('');
    setSent(false);
    if (!email) {
      setError('Informe o e-mail para receber um novo código.');
      return;
    }

    setIsSending(true);
    try {
      await request(email);
      setSent(true);
      setSecondsLeft(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 text-sm">
      <button
        type="button"
        onClick={handleClick}
        disabled={isSending || secondsLeft > 0}
        className="self-start font-bold text-lime-600 hover:underline disabled:cursor-not-allowed disabled:text-gray-400 disabled:no-underline"
      >
        {isSending
          ? 'Enviando...'
          : secondsLeft > 0
            ? `Reenviar código em ${secondsLeft}s`
            : 'Reenviar código'}
      </button>
      {sent && (
        <p className="text-lime-800" role="status">
          Se houver uma conta para este e-mail, enviamos um novo código. O
          anterior deixa de valer.
        </p>
      )}
      {error && (
        <p className="text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
