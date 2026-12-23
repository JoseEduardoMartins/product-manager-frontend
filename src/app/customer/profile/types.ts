import { z } from 'zod';
import { addressSchema, userSchema } from './schemas';

export type UserType = z.infer<typeof userSchema>;
export type AddressType = z.infer<typeof addressSchema>;
