import { z } from 'zod';
import { userSchema } from './schemas';

export type UserType = z.infer<typeof userSchema>;
