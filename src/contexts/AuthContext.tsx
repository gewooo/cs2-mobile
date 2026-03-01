import React, { createContext, useContext, useState, useCallback } from 'react';

export interface User {
  id: string;
  email: string;
  fullName?: string;
  username?: string;
  role?: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error?: string;
}

interface AuthContextType extends AuthState {
  login: (identifier: string, password: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string, username: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  loginAsAdmin: (password: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
  const facebookAppId = import.meta.env.VITE_FACEBOOK_APP_ID as string | undefined;
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined;

  const adminAccounts: User[] = [
    {
      id: 'admin-1',
      email: 'admin1@citisense.local',
      fullName: 'Admin One',
      username: 'admin1',
      role: 'admin',
    },
    {
      id: 'admin-2',
      email: 'admin2@citisense.local',
      fullName: 'Admin Two',
      username: 'admin2',
      role: 'admin',
    },
  ];

  const ensureGoogleClientLoaded = useCallback(async () => {
    if (window.google?.accounts?.oauth2) return;

    await new Promise<void>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>('script[data-google-sdk="true"]');
      if (existing) {
        if (existing.dataset.loaded === 'true') {
          resolve();
          return;
        }
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => reject(new Error('Failed to load Google SDK')));
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.dataset.googleSdk = 'true';
      script.onload = () => {
        script.dataset.loaded = 'true';
        resolve();
      };
      script.onerror = () => reject(new Error('Failed to load Google SDK'));
      document.head.appendChild(script);
    });
  }, []);

  const ensureFacebookSdkLoaded = useCallback(async () => {
    if (window.FB) return;

    await new Promise<void>((resolve, reject) => {
      (window as any).fbAsyncInit = () => {
        if (!facebookAppId) {
          reject(new Error('Missing Facebook App ID'));
          return;
        }
        window.FB.init({
          appId: facebookAppId,
          cookie: true,
          xfbml: false,
          version: 'v19.0',
        });
        resolve();
      };

      const existing = document.getElementById('facebook-jssdk') as HTMLScriptElement | null;
      if (existing) {
        return;
      }

      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.src = 'https://connect.facebook.net/en_US/sdk.js';
      script.onload = () => {
        // fbAsyncInit will be called after SDK is ready
      };
      script.onerror = () => reject(new Error('Failed to load Facebook SDK'));
      document.body.appendChild(script);
    });
  }, [facebookAppId]);

  const login = useCallback(async (identifier: string, password: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      // DEV: Bypass auth and set mock user
      setUser({
        id: 'dev-user-1',
        email: identifier || 'dev@citisense.local',
        fullName: 'Dev User',
        username: identifier || 'devuser',
        role: 'user',
      });
      // TODO: Call API to login with username or email
      console.log('Login:', identifier, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    setIsLoading(true);
    setError(undefined);
    try {
      if (!googleClientId) {
        throw new Error('Google Client ID is not configured');
      }

      await ensureGoogleClientLoaded();

      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: googleClientId,
        scope: 'openid profile email',
        callback: async (tokenResponse: { access_token: string }) => {
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          });
          if (!res.ok) {
            throw new Error('Failed to fetch Google user info');
          }
          const profile = await res.json();
          setUser({
            id: profile.sub ?? profile.id ?? 'google-user',
            email: profile.email,
            fullName: profile.name,
            username: profile.email,
          });
        },
      });

      tokenClient.requestAccessToken();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [googleClientId, ensureGoogleClientLoaded]);

  const loginWithFacebook = useCallback(async () => {
    setIsLoading(true);
    setError(undefined);
    try {
      if (!facebookAppId) {
        throw new Error('Facebook App ID is not configured');
      }

      await ensureFacebookSdkLoaded();

      await new Promise<void>((resolve, reject) => {
        window.FB.login(
          (response: any) => {
            if (!response.authResponse) {
              reject(new Error('Facebook login was cancelled or failed'));
              return;
            }

            window.FB.api(
              '/me',
              { fields: 'id,name,email' },
              (profile: any) => {
                if (!profile || profile.error) {
                  reject(new Error('Failed to fetch Facebook user info'));
                  return;
                }

                setUser({
                  id: profile.id,
                  email: profile.email ?? `${profile.id}@facebook.com`,
                  fullName: profile.name,
                  username: profile.email ?? profile.name ?? `fb_${profile.id}`,
                });
                resolve();
              },
            );
          },
          { scope: 'public_profile,email' },
        );
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Facebook login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [facebookAppId, ensureFacebookSdkLoaded]);

  const signup = useCallback(async (email: string, _password: string, fullName: string, username: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      // TODO: Call API to signup
      console.log('Signup:', { email, fullName, username });
      // Set user to complete signup and redirect to home
      setUser({
        id: `user-${Date.now()}`,
        email,
        fullName,
        username,
        role: 'user',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginAsAdmin = useCallback(
    async (password: string) => {
      setIsLoading(true);
      setError(undefined);
      try {
        const expected = adminPassword ?? undefined;

        if (!password) {
          throw new Error('Password is required');
        }

        let matchedAdmin: User | undefined;

        // If a single admin password is configured via env, always log in as the first admin.
        if (expected) {
          if (password !== expected) {
            throw new Error('Invalid password');
          }
          matchedAdmin = adminAccounts[0];
        } else {
          // Demo-only: map specific passwords to specific admin accounts.
          if (password === 'admin1') {
            matchedAdmin = adminAccounts[0];
          } else if (password === 'admin2') {
            matchedAdmin = adminAccounts[1];
          } else {
            throw new Error('Invalid password');
          }
        }

        setUser(matchedAdmin);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Admin login failed');
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [adminPassword, adminAccounts],
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      // TODO: Call API to logout
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(undefined);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        error,
        login,
        signup,
        loginWithGoogle,
        loginWithFacebook,
        loginAsAdmin,
        logout,
        clearError,
      } as AuthContextType}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
