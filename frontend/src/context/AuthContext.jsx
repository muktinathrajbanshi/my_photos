import { createContext, useState } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  value = {};

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
