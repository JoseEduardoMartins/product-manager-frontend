'use client';

import http, { TOKEN_COOKIE } from '@/config/http';
import { isDeadSession, isProtectedPath } from '@/config/session';
import {
  SignInDataType,
  SignUpDataType,
  changePasswordRequest,
  confirmSignUpRequest,
  logoutAllRequest,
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
  /** Sai em todos os aparelhos, inclusive neste. */
  signOutEverywhere: () => Promise<void>;
  /** Troca a senha; este aparelho continua logado com o token novo. */
  changePassword: (data: {
    current_password: string;
    password: string;
  }) => Promise<void>;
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

  // Senha trocada ou "sair de todos" em outro aparelho: a API passa a recusar
  // o token. Limpa a sessão daqui e, se a página exige login, manda entrar.
  useEffect(() => {
    const id = http.interceptors.response.use(undefined, (error) => {
      if (isDeadSession(error) && parseCookies()[TOKEN_COOKIE]) {
        destroyCookie(undefined, TOKEN_COOKIE, { path: '/' });
        setUser(null);
        const { pathname } = window.location;
        if (isProtectedPath(pathname))
          router.push(
            `/sign-in?expired=1&redirect=${encodeURIComponent(pathname)}`
          );
      }
      return Promise.reject(error);
    });
    return () => http.interceptors.response.eject(id);
  }, [router]);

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

  async function changePassword(data: {
    current_password: string;
    password: string;
  }) {
    const { token } = await changePasswordRequest(data);
    setCookie(undefined, TOKEN_COOKIE, token, { maxAge: ONE_HOUR, path: '/' });
  }

  async function signOutEverywhere() {
    await logoutAllRequest();
    destroyCookie(undefined, TOKEN_COOKIE, { path: '/' });
    setUser(null);
    router.push('/sign-in?signed_out=all');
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
        signOutEverywhere,
        changePassword,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
