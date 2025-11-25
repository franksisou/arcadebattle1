import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isGuest, setIsGuest] = useState(localStorage.getItem("guest") === "true");

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  useEffect(() => {
    if (isGuest) localStorage.setItem("guest", "true");
    else localStorage.removeItem("guest");
  }, [isGuest]);

  // Normal login
  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user);
    setToken(res.data.token);
    setIsGuest(false);
  };

  // Register
  const register = async (payload) => {
    const res = await api.post("/auth/register", payload);
    setUser(res.data.user);
    setToken(res.data.token);
    setIsGuest(false);
  };

  // Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsGuest(false);
    localStorage.removeItem("token");
    localStorage.removeItem("guest");
  };

  // Login as guest (no token, limited access)
  const loginAsGuest = () => {
    setUser({ nombre: 'Invitado', guest: true });
    setToken(null);
    setIsGuest(true);
  };

  return (
    <AuthContext.Provider value={{ user, token, isGuest, login, register, logout, loginAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
};
