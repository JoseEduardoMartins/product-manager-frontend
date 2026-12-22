import {
  birthdateField,
  nameField,
  phoneField
} from '@/utils/validators/user-fields';
import { z } from 'zod';

export const userSchema = z.object({
  name: nameField,
  birthdate: birthdateField,
  phone: phoneField,
  // Em branco = mantém a senha atual.
  password: z
    .string()
    .max(50, 'Campo pode ter no maximo 50 caracteres')
    .refine((value) => !value || value.length >= 8, {
      message: 'Campo precisa de no minimo 8 caracteres'
    })
    .optional()
});

const selectId = z.coerce
  .number({ message: 'Campo de preenchimento obrigatório' })
  .int()
  .min(1, 'Selecione uma opção');

export const addressSchema = z.object({
  zipcode: z
    .string({ message: 'Campo de preenchimento obrigatório' })
    .regex(/^\d{5}-\d{3}$/, 'CEP no formato 00000-000'),
  country_id: selectId,
  state_id: selectId,
  city_id: selectId,
  street: z
    .string({ message: 'Campo de preenchimento obrigatório' })
    .trim()
    .min(1, 'Campo de preenchimento obrigatório')
    .max(300),
  number: z.coerce.number().int().positive('Número inválido').optional(),
  complement: z.string().max(300).optional()
});
