'use client';

import { createContext, ReactNode, useState } from 'react';
import { signInRequest } from '@/services/auth';
import { setCookie } from 'nookies';
//import Router from 'next/router';

type User = {
  id: number;
  name: string;
  birthdate: Date;
  phone: string;
  tax_id: string;
  email: string;
  address_id?: number;
  photo?: string;
};

type SignInType = {
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (data: SignInType) => Promise<void>;
};

type AuthProviderType = {
  children: ReactNode;
};

export const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: AuthProviderType) {
  const [user, setUser] = useState<User | null>(null);

  const isAuthenticated = !!user;

  async function signIn({ email, password }: SignInType) {
    const { token, user } = await signInRequest({ email, password });

    setCookie(undefined, 'productManager.token', token, {
      maxAge: 60 * 60 * 1 //1 hour
    });

    setUser(user);

    //Router.push('/');
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, signIn }}>
      {children}
    </AuthContext.Provider>
  );
}
