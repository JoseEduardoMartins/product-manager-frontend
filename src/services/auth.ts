import http from '../config/http';

interface User {
  id: number;
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  address_id?: number;
  photo?: string;
}

type SignInRequestType = {
  email: string;
  password: string;
};

interface SignInRequestResponse {
  token: string;
  user: User;
}

const signInRequest = async ({
  email,
  password
}: SignInRequestType): Promise<SignInRequestResponse> => {
  // eslint-disable-next-line no-useless-catch
  try {
    const { data } = await http.post(`/auth/login/`, { email, password });
    const { token, user } = data;

    return { token, user };
  } catch (error) {
    throw error;
  }
};

export { signInRequest };
