import { createContext, useState } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [Loading, setLoading] = useState(true);

  value = {};

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
