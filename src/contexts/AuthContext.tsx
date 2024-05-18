'use client';

import {
  signInRequest,
  signUpRequest,
  confirmSignUpRequest
} from '@/services/auth';
import { useRouter } from 'next/navigation';
import { destroyCookie, setCookie } from 'nookies';
import { ReactNode, createContext, useState } from 'react';

export type User = {
  id: number;
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  password?: string;
  address_id?: number;
  photo?: string;
};

type SignInType = {
  email: string;
  password: string;
};

type SignUpType = {
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  password: string;
};

type ConfirmSignUpType = {
  security_code: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (data: SignInType) => Promise<void>;
  signUp: (data: SignUpType) => Promise<void>;
  confirmSignUp: (data: ConfirmSignUpType) => Promise<void>;
  signOut: () => Promise<void>;
};

type AuthProviderType = {
  children: ReactNode;
};

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: AuthProviderType) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);

  const isAuthenticated = !!user;
  console.log(user);
  console.log(isAuthenticated);

  async function signIn({ email, password }: SignInType) {
    const { user, token } = await signInRequest({ email, password });

    setUser(user);
    setCookie(undefined, 'productManager.token', token, {
      maxAge: 60 * 60 * 1 //1 hour
    });

    router.push('/');
  }

  async function signUp(user: SignUpType) {
    const { id } = await signUpRequest(user);

    setUser({ id, ...user });

    router.push('/confirm-sign-up');
  }

  async function confirmSignUp({ security_code }: ConfirmSignUpType) {
    if (user?.email)
      await confirmSignUpRequest({
        email: user.email,
        security_code
      });

    setUser(null);
    router.push('/sign-in');
  }

  async function signOut() {
    destroyCookie(undefined, 'productManager.token');
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, signIn, signUp, confirmSignUp, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
