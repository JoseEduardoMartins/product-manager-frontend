import { confirmSignUpSchema } from '@/app/confirm-sign-up/shemas';
import { passwordField } from '@/utils/validators/user-fields';
import { z } from 'zod';

export const resetPasswordSchema = confirmSignUpSchema
  .extend({
    password: passwordField,
    password_confirmation: z.string({
      message: 'Campo de preenchimento obrigatório'
    })
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'As senhas não conferem',
    path: ['password_confirmation']
  });

export type ResetPasswordType = z.infer<typeof resetPasswordSchema>;
