import { passwordField } from '@/utils/validators/user-fields';
import { z } from 'zod';

const REQUIRED = 'Campo de preenchimento obrigatório';

export const changePasswordSchema = z
  .object({
    current_password: z.string({ message: REQUIRED }).min(1, REQUIRED),
    password: passwordField,
    password_confirmation: z.string({ message: REQUIRED })
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'As senhas não conferem',
    path: ['password_confirmation']
  })
  .refine((data) => data.password !== data.current_password, {
    message: 'A senha nova precisa ser diferente da atual',
    path: ['password']
  });

export type ChangePasswordType = z.infer<typeof changePasswordSchema>;
