import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function getAdminProfile() {
  try {
    const stored = localStorage.getItem("globale_admin_profile");
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return { name: "Admin", email: "admin@globale.store", password: "admin123" };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, password: string) => {
    const profile = getAdminProfile();
    if (email === profile.email && password === profile.password) {
      setUser({
        id: "admin-1",
        name: profile.name,
        email: profile.email,
        isAdmin: true,
      });
      return true;
    }
    if (email && password.length >= 6) {
      setUser({
        id: "user-" + Date.now(),
        name: email.split("@")[0],
        email,
        isAdmin: false,
      });
      return true;
    }
    return false;
  }, []);

  const register = useCallback(
    (name: string, email: string, password: string) => {
      if (name && email && password.length >= 6) {
        setUser({
          id: "user-" + Date.now(),
          name,
          email,
          isAdmin: false,
        });
        return true;
      }
      return false;
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.isAdmin || false,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
