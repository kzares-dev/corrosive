import * as React from 'react';
import Cookies from 'js-cookie';
import { sleep } from './utils';
import type { LoginUserData, SignUpUserData, UserType } from '@/utils/types';
import { fetchWithAuthorization } from '@/utils/middleware';

export interface AuthContext {
  isAuthenticated: boolean;
  login: (user: LoginUserData) => Promise<void>;
  register: (user: SignUpUserData) => Promise<void>;
  logout: () => Promise<void>;
  user: UserType | null;
  refreshUser: () => Promise<void>,
  getUser: () => Promise<UserType | null>,
  setUser: (user: UserType | null) => void,
  setIsAuthenticated: (value: boolean) => void
}

const AuthContext = React.createContext<AuthContext | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<UserType | null>(null);
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState<boolean>(true); // Estado para manejar la carga

  async function getUser(): Promise<UserType | null> {
    const url = 'http://localhost:3001/api/users';
    try {
      const response = await fetchWithAuthorization(url);
      if (!response.ok) {
        throw new Error('Failed to fetch user data');
      }
      const responseUser: UserType = await response.json();
      return responseUser;
    } catch (error) {
      console.error(error);
      await logout(); // Terminate session
      return null;
    }
  }

  const logout = React.useCallback(async () => {
    await sleep(250);
    setUser(null);
    setIsAuthenticated(false);
    Cookies.remove('accessToken');
    Cookies.remove('refreshToken');
  }, []);

  async function refreshUser() {
    const user = await getUser();
    console.log({ user });
    setUser(user);
    setIsAuthenticated(!!user)
  }

  const login = React.useCallback(async ({ password, email }: LoginUserData) => {
    const url = 'http://localhost:3001/api/auth/login';
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password, email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error Login');
      }

      const { accessToken, refreshToken } = await response.json();
      Cookies.set('accessToken', accessToken, { expires: 1 });
      Cookies.set('refreshToken', refreshToken, { expires: 7 });
    } catch (error) {
      console.error('Error Login User:', error);
      throw error;
    }
  }, []);

  const register = React.useCallback(async ({ username, password, email }: SignUpUserData) => {
    const url = 'http://localhost:3001/api/auth/register';
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error creating user');
      }

      const { accessToken, refreshToken } = await response.json();
      Cookies.set('accessToken', accessToken, { expires: 1 });
      Cookies.set('refreshToken', refreshToken, { expires: 7 });
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }, []);

  React.useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('accessToken');
      if (token) {
        const fetchedUser = await getUser();
        if (fetchedUser) {
          setUser(fetchedUser);
          setIsAuthenticated(true);
        } else {
          await logout();
        }
      } else {
        await logout();
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <div />
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, register, refreshUser, getUser, setUser, setIsAuthenticated }}>
  { children }
    </AuthContext.Provider >
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
