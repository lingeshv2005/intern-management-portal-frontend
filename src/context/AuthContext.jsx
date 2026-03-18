import { createContext, useContext, useState, useEffect } from "react";
import axiosInstance from "../api/axiosConfig";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);   // { id, name, email, role }
  const [loading, setLoading] = useState(true);   // resolving stored session

  /* ── Restore session on mount ───────────────────────── */
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try { setUser(JSON.parse(stored)); }
      catch { localStorage.removeItem("user"); }
    }
    setLoading(false);
  }, []);

  /* ── Auth actions ───────────────────────────────────── */
  const login = async (email, password) => {
    const { data } = await axiosInstance.post("/auth/login", { email, password });
    const userData = data.user;          // adjust to your API shape
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", data.token);
    setUser(userData);
    return userData;
  };

  const register = async (payload) => {
    const { data } = await axiosInstance.post("/auth/register", payload);
    const userData = data.user;
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", data.token);
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  const updateUser = (updated) => {
    const merged = { ...user, ...updated };
    localStorage.setItem("user", JSON.stringify(merged));
    setUser(merged);
  };

  /* ── Role helpers ───────────────────────────────────── */
  const isStudent  = user?.role === "student";
  const isEmployer = user?.role === "employer";
  const isAdmin    = user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, isStudent, isEmployer, isAdmin }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};

export default AuthContext;