import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api.js";
import {
  clearAuthSession,
  getAuthSession,
  saveAuthSession,
} from "../services/authSession.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getAuthSession);
  const [isLoading, setIsLoading] = useState(() => Boolean(getAuthSession()));

  useEffect(() => {
    if (!session) return;
    let active = true;
    api
      .getCurrentUser()
      .then(({ data }) => {
        if (active) {
          const currentSession = { ...session, user: data };
          saveAuthSession(currentSession);
          setSession(currentSession);
        }
      })
      .catch(() => {
        clearAuthSession();
        if (active) setSession(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function login({ email, senha, tipo }) {
    const { data } = await api.login({ email, senha, tipo });
    saveAuthSession(data);
    setSession(data);
    return data.user;
  }

  async function registerCustomer(payload) {
    return api.registerCustomer(payload);
  }

  async function registerShop(payload) {
    return api.registerShop(payload);
  }

  function logout() {
    clearAuthSession();
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{ session, user: session?.user || null, isLoading, login, logout, registerCustomer, registerShop }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  return context;
}