import {
  birthdateField,
  nameField,
  phoneField
} from '@/utils/validators/user-fields';
import { z } from 'zod';

export const userSchema = z.object({
  name: nameField,
  birthdate: birthdateField,
  phone: phoneField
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
