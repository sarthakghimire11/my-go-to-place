import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/auth.api.js';
import { refreshSession, setAccessToken, setSessionLostHandler } from '../api/client.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setLoading] = useState(true);

  // On page load the httpOnly cookie restores the session. If the server is only
  // unreachable, keep trying instead of treating the person as logged out.
  useEffect(() => {
    let timer;
    setSessionLostHandler(() => setUser(null));
    const restore = (attempt) => refreshSession()
      .then((data) => { setUser(data.user); setLoading(false); })
      .catch((error) => {
        const unreachable = !error.response || error.response.status >= 500;
        if (unreachable && attempt < 4) timer = setTimeout(() => restore(attempt + 1), 1000 * 2 ** attempt);
        else setLoading(false);
      });
    restore(0);
    return () => clearTimeout(timer);
  }, []);

  const signIn = useCallback(({ accessToken, user: next }) => {
    setAccessToken(accessToken);
    setUser(next);
  }, []);

  const signOut = useCallback(async ({ everywhere = false } = {}) => {
    await (everywhere ? authApi.logoutEverywhere() : authApi.logout()).catch(() => {});
    setAccessToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, isLoading, signIn, signOut, setUser }), [user, isLoading, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
