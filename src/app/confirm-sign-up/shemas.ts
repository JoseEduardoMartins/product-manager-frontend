import { emailField } from '@/utils/validators/user-fields';
import { z } from 'zod';

export const confirmSignUpSchema = z.object({
  email: emailField,
  security_code: z
    .string({ message: 'Campo de preenchimento obrigatório' })
    .regex(/^\d{6}$/, 'Informe os 6 dígitos enviados por e-mail')
});
