import { emailField } from '@/utils/validators/user-fields';
import { z } from 'zod';

export const passwordRecoverySchema = z.object({ email: emailField });

export type PasswordRecoveryType = z.infer<typeof passwordRecoverySchema>;
