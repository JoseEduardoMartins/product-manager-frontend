import { calculateAge } from '@/utils/date-utils';
import { validateCPF } from '@/utils/validators/number-validator';
import { z } from 'zod';

const REQUIRED = 'Campo de preenchimento obrigatório';

/** "  josé   da silva " → "José Da Silva" (antes juntava com vírgula). */
export const capitalizeName = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toLocaleUpperCase() + word.slice(1))
    .join(' ');

export const nameField = z
  .string({ message: REQUIRED })
  .trim()
  .min(1, REQUIRED)
  .max(300, 'Campo pode ter no maximo 300 caracteres')
  .transform(capitalizeName);

// Campo vazio vira Invalid Date no coerce: sem errorMap a mensagem saía em inglês.
export const birthdateField = z.coerce
  .date({ errorMap: () => ({ message: REQUIRED }) })
  .refine((date) => date <= new Date(), {
    message: 'Campo precisa ser uma data menor que a atual'
  })
  .refine((date) => calculateAge(date) >= 18, {
    message: 'Você deve ter pelo menos 18 anos para se cadastrar'
  });

/** Máscara (##) #####-#### → 11 dígitos. */
export const PHONE_MASK = '(##) #####-####';

export const phoneField = z
  .string({ message: REQUIRED })
  .refine((value) => value.replace(/\D/g, '').length === 11, {
    message: 'Informe DDD + número (11 dígitos)'
  });

export const taxIdField = z
  .string({ message: REQUIRED })
  .refine((value) => (value.length === 14 ? validateCPF(value) : false), {
    message: 'Campo deve ser um CPF válido'
  });

export const emailField = z
  .string({ message: REQUIRED })
  .email({ message: 'Campo deve ser um e-mail valido' })
  .max(150, 'Campo pode ter no maximo 150 caracteres');

export const passwordField = z
  .string({ message: REQUIRED })
  .min(8, 'Campo precisa de no minimo 8 caracteres')
  .max(50, 'Campo pode ter no maximo 50 caracteres');
