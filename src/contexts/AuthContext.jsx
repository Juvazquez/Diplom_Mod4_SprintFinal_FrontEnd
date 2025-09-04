import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/apiPais";
import { jwtDecode } from "jwt-decode";
import { registerUser, loginUser } from "../api/apiAuth";
import { roleMap } from "../utils/roleMap"; // 👈 importamos el roleMap

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      setUser(null);
      console.log("No token found, user is not authenticated");
    }
  }, []);

  // login
  const login = async (email, password) => {
    try {
      const res = await loginUser({ email, password });
      const { token, user: rawUser } = res.data;

      // Decodificamos el token
      const decoded = jwtDecode(token);

      // Mapeamos el rol desde el decoded.role o desde rawUser.role
      const roleData = roleMap[decoded.role] || roleMap[rawUser.role] || { name: "guest", permissions: [] };

      // Combinamos user con info del role
      const userWithRole = {
        ...rawUser,
        role: roleData.name,
        permissions: roleData.permissions,
      };

      setUser(userWithRole);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userWithRole));

      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      return { token, user: userWithRole };
    } catch (error) {
      console.error("Login error:", error);
      return null;
    }
  };

  // register
  const register = async (newUserData) => {
    try {
      const res = await registerUser(newUserData);
      const { token, user: rawUser } = res.data;

      const decoded = jwtDecode(token);

      const roleData = roleMap[decoded.role] || roleMap[rawUser.role] || { name: "guest", permissions: [] };

      const userWithRole = {
        ...rawUser,
        role: roleData.name,
        permissions: roleData.permissions,
      };

      setUser(userWithRole);

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userWithRole));

      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      return { token, user: userWithRole };
    } catch (error) {
      console.error("Register error:", error);
      return null;
    }
  };

  // logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete api.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
