import { authApi, publicApi } from '@/lib/api/client';
import type { AuthUser } from './types';
import type { LoginValues, RegisterValues } from './schemas';

export const signIn = (values: LoginValues) =>
  authApi.post<{ user: AuthUser }>('/login', values);

export const signUp = (values: RegisterValues) =>
  authApi.post<{ user: AuthUser; loggedIn: boolean }>('/register', values);

export const signOut = () => authApi.post<void>('/logout');

// Always answers 202, whether or not the email has an account
export const requestPasswordReset = (email: string) =>
  publicApi.post<unknown>('/auth/password-reset-requests', { email });

export const confirmPasswordReset = (recoveryToken: string, password: string) =>
  publicApi.post<void>('/auth/password-resets', { recoveryToken, password });
