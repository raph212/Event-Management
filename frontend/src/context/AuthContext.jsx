import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { setAuthHeader } from '../api/axios';
import {
  ADMIN_ROLE,
  AUTH_SESSION_KEY,
  AUTH_STORAGE_KEY,
  USER_ROLE,
  getStoredAuthData,
  getStoredUser,
} from '../utils/constants';

const AuthContext = createContext(null);

const STORAGE_KEYS = [AUTH_STORAGE_KEY, AUTH_SESSION_KEY];

const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
};

const readStorageAuth = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  const sessionAuth = safeParse(window.sessionStorage.getItem(AUTH_SESSION_KEY));
  if (sessionAuth?.token) {
    return { ...sessionAuth, remember: false };
  }

  const localAuth = safeParse(window.localStorage.getItem(AUTH_STORAGE_KEY));
  if (localAuth?.token) {
    return { ...localAuth, remember: true };
  }

  return null;
};

const clearStoredAuth = () => {
  if (typeof window === 'undefined') {
    return;
  }

  STORAGE_KEYS.forEach((key) => {
    window.localStorage.removeItem(key);
    window.sessionStorage.removeItem(key);
  });
};

const persistAuth = (payload, remember = false) => {
  if (typeof window === 'undefined') {
    return;
  }

  const targetStorage = remember ? window.localStorage : window.sessionStorage;
  const targetKey = remember ? AUTH_STORAGE_KEY : AUTH_SESSION_KEY;

  clearStoredAuth();

  targetStorage.setItem(
    targetKey,
    JSON.stringify({
      ...payload,
      remember,
      storedAt: new Date().toISOString(),
    })
  );
};

const extractAuthPayload = (data, fallbackEmail = '') => {
  const token =
    data?.token ||
    data?.accessToken ||
    data?.data?.token ||
    data?.data?.accessToken ||
    '';

  const user =
    data?.user ||
    data?.data?.user ||
    data?.data?.userData ||
    data?.data ||
    null;

  const normalizedUser = user
    ? {
        ...user,
        email: user.email || fallbackEmail || '',
        role: String(user.role || user.userRole || USER_ROLE).toLowerCase(),
      }
    : null;

  return {
    token,
    user: normalizedUser,
  };
};

const normalizeCredentials = (input, passwordOrOptions, rememberArg) => {
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    return {
      credentials: input,
      remember: Boolean(passwordOrOptions?.remember ?? passwordOrOptions),
    };
  }

  return {
    credentials: {
      email: input,
      password: passwordOrOptions,
    },
    remember: Boolean(rememberArg),
  };
};

const buildRequestBody = (credentials, role) => {
  const payload = { ...credentials };

  if (role === ADMIN_ROLE) {
    payload.role = ADMIN_ROLE;
  }

  return payload;
};

const authenticateWithFallbacks = async ({ endpoints, credentials, role, remember }) => {
  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      const response = await api.post(endpoint, buildRequestBody(credentials, role));
      const authData = extractAuthPayload(response.data, credentials?.email);

      if (!authData.token) {
        throw new Error('Authentication response did not include a token.');
      }

      if (role === ADMIN_ROLE && authData.user?.role !== ADMIN_ROLE && !authData.user?.isAdmin) {
        throw new Error('Admin access is required for this account.');
      }

      persistAuth(authData, remember);
      setAuthHeader(authData.token);

      return authData;
    } catch (error) {
      lastError = error;

      const status = error?.response?.status;
      if (status && status !== 404 && status !== 405) {
        break;
      }
    }
  }

  throw lastError || new Error('Authentication failed.');
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => readStorageAuth());
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const stored = readStorageAuth();
    if (stored?.token) {
      setAuth(stored);
      setAuthHeader(stored.token);
    }
    setInitialized(true);
  }, []);

  const setAuthenticatedState = (payload, remember = false) => {
    if (!payload?.token) {
      throw new Error('Missing auth token.');
    }

    const nextAuth = {
      token: payload.token,
      user: payload.user || null,
      remember,
    };

    setAuth(nextAuth);
    persistAuth(nextAuth, remember);
    setAuthHeader(payload.token);

    return nextAuth;
  };

  const login = async (input, passwordOrOptions = {}, rememberArg) => {
    const { credentials, remember } = normalizeCredentials(input, passwordOrOptions, rememberArg);
    const authData = await authenticateWithFallbacks({
      endpoints: ['/auth/login', '/auth/signin'],
      credentials,
      role: USER_ROLE,
      remember,
    });

    setAuth(authData);
    return authData;
  };

  const register = async (payload, options = {}) => {
    const remember = typeof options === 'boolean' ? options : options.remember ?? true;
    const registerEndpoints = ['/auth/register', '/auth/signup', '/auth/create'];
    let response = null;
    let lastError = null;

    for (const endpoint of registerEndpoints) {
      try {
        response = await api.post(endpoint, payload);
        break;
      } catch (error) {
        lastError = error;
        const status = error?.response?.status;
        if (status && status !== 404 && status !== 405) {
          throw error;
        }
      }
    }

    if (!response) {
      throw lastError || new Error('Registration failed.');
    }

    const authData = extractAuthPayload(response.data, payload?.email);

    if (authData.token) {
      setAuth(authData);
      persistAuth(authData, remember);
      setAuthHeader(authData.token);
    }

    return authData;
  };

  const adminLogin = async (input, passwordOrOptions = {}, rememberArg) => {
    const { credentials, remember } = normalizeCredentials(input, passwordOrOptions, rememberArg);
    const authData = await authenticateWithFallbacks({
      endpoints: ['/auth/admin/login', '/auth/login', '/auth/signin'],
      credentials,
      role: ADMIN_ROLE,
      remember,
    });

    if (!authData.user?.role) {
      authData.user = { ...(authData.user || {}), role: ADMIN_ROLE };
    }

    setAuth(authData);
    return authData;
  };

  const logout = () => {
    clearStoredAuth();
    setAuth(null);
    setAuthHeader(null);
  };

  const refreshFromStorage = () => {
    const stored = readStorageAuth();
    setAuth(stored);
    if (stored?.token) {
      setAuthHeader(stored.token);
    }
    return stored;
  };

  const value = useMemo(
    () => ({
      auth,
      user: auth?.user || null,
      token: auth?.token || '',
      isAuthenticated: Boolean(auth?.token),
      isAdmin: Boolean(auth?.user?.role === ADMIN_ROLE || auth?.user?.isAdmin),
      initialized,
      loading: !initialized,
      login,
      register,
      adminLogin,
      logout,
      setAuth: setAuthenticatedState,
      refreshFromStorage,
    }),
    [auth, initialized]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    // Return safe defaults instead of throwing to prevent cascade errors
    return {
      user: null,
      token: null,
      isAuthenticated: false,
      isAdmin: false,
      loading: true,
      login: async () => {},
      register: async () => {},
      adminLogin: async () => {},
      logout: () => {},
      setAuth: () => {},
      refreshFromStorage: () => {},
    };
  }

  return context;
};

export default AuthContext;

export { getStoredUser, getStoredAuthData };