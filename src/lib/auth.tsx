import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface User { name: string; email: string; role: "admin" | "member"; }
interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}
const Ctx = createContext<AuthCtx>({ user: null, login: () => false, logout: () => {} });

const KEY = "nacos-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = (email: string, password: string) => {
    // Mock auth — admin@nacos.kdu / admin works for admin; any other email logs in as member
    if (!email || !password) return false;
    const u: User =
      email.toLowerCase() === "admin@nacos.kdu"
        ? { name: "Admin", email, role: "admin" }
        : { name: email.split("@")[0], email, role: "member" };
    setUser(u);
    localStorage.setItem(KEY, JSON.stringify(u));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(KEY);
  };

  return <Ctx.Provider value={{ user, login, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
