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

type SignInDataType = {
  email: string;
  password: string;
};

type SignInResponseType = {
  token: string;
  user: User;
};

const signInRequest = async ({
  email,
  password
}: SignInDataType): Promise<SignInResponseType> => {
  // eslint-disable-next-line no-useless-catch
  try {
    const { data } = await http.post(`/auth/login/`, { email, password });
    const { token, user } = data;

    return { token, user };
  } catch (error) {
    throw error;
  }
};

type SignUpDataType = {
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  password: string;
};

type SignUpResponseType = {
  id: number;
};

const signUpRequest = async (
  user: SignUpDataType
): Promise<SignUpResponseType> => {
  // eslint-disable-next-line no-useless-catch
  try {
    const { data } = await http.post(`/auth/register/`, user);
    return data;
  } catch (error) {
    throw error;
  }
};

type ConfirmSignUpDataType = {
  email: string;
  security_code: string;
};

const confirmSignUpRequest = async ({
  email,
  security_code
}: ConfirmSignUpDataType): Promise<void> => {
  // eslint-disable-next-line no-useless-catch
  try {
    await http.post(`/auth/confirm/`, {
      email,
      security_code
    });
  } catch (error) {
    throw error;
  }
};

export { signInRequest, signUpRequest, confirmSignUpRequest };
