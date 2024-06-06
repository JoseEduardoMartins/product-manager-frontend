import { z } from 'zod';
import { profileSchema } from './schemas';

export type ProfileType = z.infer<typeof profileSchema>;
