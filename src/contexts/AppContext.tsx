import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { api, setAuthToken } from '../services/api';
import { TRANSLATIONS, type Translations } from '../translations';
import type { AuthUser, LangCode } from '../types';

interface AppContextValue {
  lang: LangCode;
  setLang: (next: LangCode) => void;
  t: Translations;
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (token: string, user: AuthUser) => void;
  updateUser: (user: AuthUser) => void;
  logout: () => void;
  enterDemoMode: () => Promise<AuthUser>;
  toast: { message: string; tone: 'info' | 'success' | 'error' } | null;
  showToast: (message: string, tone?: 'info' | 'success' | 'error') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    tone: 'info' | 'success' | 'error';
  } | null>(null);

  const showToast = useCallback(
    (message: string, tone: 'info' | 'success' | 'error' = 'info') => {
      setToast({ message, tone });
      window.setTimeout(() => {
        setToast((current) => (current?.message === message ? null : current));
      }, 3600);
    },
    []
  );

  const setLang = useCallback((next: LangCode) => {
    setLangState(next);
    document.documentElement.lang = next;
  }, []);

  const setSession = useCallback((token: string, nextUser: AuthUser) => {
    setAuthToken(token);
    setUser(nextUser);
    if (nextUser.preferred_language) {
      setLangState(nextUser.preferred_language);
      document.documentElement.lang = nextUser.preferred_language;
    }
  }, []);

  const updateUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
  }, []);

  const enterDemoMode = useCallback(async () => {
    const data = await api.enterDemo();
    setAuthToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
      user,
      isAuthenticated: Boolean(user),
      setSession,
      updateUser,
      logout,
      enterDemoMode,
      toast,
      showToast,
    }),
    [lang, setLang, user, setSession, updateUser, logout, enterDemoMode, toast, showToast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
