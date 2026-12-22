import {
  birthdateField,
  emailField,
  nameField,
  passwordField,
  phoneField,
  taxIdField
} from '@/utils/validators/user-fields';
import { z } from 'zod';

export const signUpSchema = z.object({
  name: nameField,
  birthdate: birthdateField,
  phone: phoneField,
  tax_id: taxIdField,
  email: emailField,
  password: passwordField
});
