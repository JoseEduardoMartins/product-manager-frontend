import { calculateAge } from '@/utils/date-utils';
import { formatPhone } from '@/utils/formatters/number-formatter';
import { validateCPF } from '@/utils/validators/number-validator';
import { z } from 'zod';

export const signUpSchema = z.object({
  name: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .min(1, 'Campo precisa de no minimo 1 caracter')
    .max(300, 'Campo pode ter no maximo 300 caracteres')
    .transform((name) => {
      return name
        .trim()
        .split(' ')
        .map((word) => {
          return word[0].toLocaleUpperCase().concat(word.substring(1));
        })
        .join();
    }),
  birthdate: z
    .date({
      message: 'Campo de preenchimento obrigatório'
    })
    .refine((date) => date <= new Date(), {
      message: 'A data de nascimento não pode ser no futuro'
    })
    .refine((date) => calculateAge(date) >= 18, {
      message: 'Você deve ter pelo menos 18 anos para se cadastrar'
    }),
  phone: z
    .string()
    .min(1, 'Campo precisa de no minimo 1 caracter')
    .max(11, 'Campo pode ter no maximo 11 caracteres')
    .refine((value) => formatPhone(value)),
  tax_id: z
    .string()
    .refine((value) => (value.length === 11 ? validateCPF(value) : false), {
      message: 'O Tax ID deve ser um CPF ou CNPJ válido'
    }),
  email: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .email({
      message: 'Campo deve ser um e-mail valido'
    })
    .min(1, 'Campo precisa de no minimo 1 caracter')
    .max(150, 'Campo pode ter no maximo 150 caracteres'),
  password: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .min(8, 'Campo precisa de no minimo 8 caracteres')
    .max(50, 'Campo pode ter no maximo 50 caracteres'),
  confirmPassword: z
    .string({
      message: 'Campo de preenchimento obrigatório'
    })
    .min(8, 'Campo precisa de no minimo 8 caracteres')
    .max(50, 'Campo pode ter no maximo 50 caracteres')
});

export type SignUpType = z.infer<typeof signUpSchema>;
