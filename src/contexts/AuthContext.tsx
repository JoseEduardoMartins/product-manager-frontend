'use client';

import { TOKEN_COOKIE } from '@/config/http';
import {
  SignInDataType,
  SignUpDataType,
  confirmSignUpRequest,
  meRequest,
  signInRequest,
  signOutRequest,
  signUpRequest
} from '@/services/auth';
import { User } from '@/types/user';
import { useRouter } from 'next/navigation';
import { destroyCookie, parseCookies, setCookie } from 'nookies';
import {
  ReactNode,
  createContext,
  useCallback,
  useEffect,
  useState
} from 'react';

export type { User };

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (data: SignInDataType) => Promise<void>;
  signUp: (data: SignUpDataType) => Promise<void>;
  confirmSignUp: (data: {
    email: string;
    security_code: string;
  }) => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

export const AuthContext = createContext({} as AuthContextType);

const ONE_HOUR = 60 * 60;

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      setUser(await meRequest());
    } catch {
      destroyCookie(undefined, TOKEN_COOKIE, { path: '/' });
      setUser(null);
    }
  }, []);

  // Restaura a sessão depois de um reload.
  useEffect(() => {
    if (!parseCookies()[TOKEN_COOKIE]) {
      setIsLoading(false);
      return;
    }
    refreshUser().finally(() => setIsLoading(false));
  }, [refreshUser]);

  async function signIn(credentials: SignInDataType) {
    const { user, token } = await signInRequest(credentials);

    setCookie(undefined, TOKEN_COOKIE, token, { maxAge: ONE_HOUR, path: '/' });
    setUser(user);

    const redirect = new URLSearchParams(window.location.search).get(
      'redirect'
    );
    router.push(redirect?.startsWith('/') ? redirect : '/');
  }

  async function signUp(data: SignUpDataType) {
    await signUpRequest(data);
    router.push(
      `/confirm-sign-up?email=${encodeURIComponent(data.email)}&sent=1`
    );
  }

  async function confirmSignUp(data: { email: string; security_code: string }) {
    await confirmSignUpRequest(data);
    router.push('/sign-in?confirmed=1');
  }

  async function signOut() {
    await signOutRequest().catch(() => undefined);
    destroyCookie(undefined, TOKEN_COOKIE, { path: '/' });
    setUser(null);
    router.push('/');
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signUp,
        confirmSignUp,
        signOut,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
