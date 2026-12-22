export type User = {
  id: number;
  name: string;
  birthdate: string;
  phone: string;
  tax_id: string;
  email: string;
  address_id?: number | null;
  photo?: string | null;
};
