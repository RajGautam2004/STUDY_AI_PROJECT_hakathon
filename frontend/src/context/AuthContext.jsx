import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("studyai_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("studyai_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem("studyai_token", token);
    else localStorage.removeItem("studyai_token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("studyai_user", JSON.stringify(user));
    else localStorage.removeItem("studyai_user");
  }, [user]);

  const login = (t, u) => {
    setToken(t);
    setUser(u);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
