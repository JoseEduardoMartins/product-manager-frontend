import http from '../config/http';

export type UpdateUserDataType = Partial<{
  name: string;
  birthdate: Date | string;
  phone: string;
  password: string;
  address_id: number;
}>;

export const updateUserRequest = async (
  id: number,
  data: UpdateUserDataType
): Promise<void> => {
  await http.patch(`/users/${id}`, data);
};
