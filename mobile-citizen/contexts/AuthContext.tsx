import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  fullName?: string;
  username?: string;
  role?: 'user' | 'admin';
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error?: string;
  hasSeenOnboarding: boolean;
}

interface AuthContextType extends AuthState {
  login: (identifier: string, password: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string, username: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  setHasSeenOnboarding: (value: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [hasSeenOnboarding, setHasSeenOnboardingState] = useState(false);

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  const setHasSeenOnboarding = useCallback((value: boolean) => {
    setHasSeenOnboardingState(value);
  }, []);

  const login = useCallback(async (identifier: string, password: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // DEV: Bypass auth and set mock user
      setUser({
        id: 'dev-user-1',
        email: identifier || 'dev@citisense.local',
        fullName: 'Dev User',
        username: identifier || 'devuser',
        role: 'user',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string, fullName: string, username: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUser({
        id: 'new-user-' + Date.now(),
        email,
        fullName,
        username,
        role: 'user',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Signup failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setIsLoading(true);
    setError(undefined);
    try {
      // TODO: Implement Google OAuth for React Native
      // This would use expo-auth-session or similar
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUser({
        id: 'google-user-1',
        email: 'user@gmail.com',
        fullName: 'Google User',
        username: 'googleuser',
        role: 'user',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Google login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      // Simulate API call for logout
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Clear all user state
      setUser(null);
      setHasSeenOnboardingState(false);
      setError(undefined);
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    error,
    hasSeenOnboarding,
    login,
    signup,
    loginWithGoogle,
    logout,
    clearError,
    setHasSeenOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
