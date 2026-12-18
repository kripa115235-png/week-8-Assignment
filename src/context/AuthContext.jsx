import { createContext, useContext, useState } from "react";
import api from "../services/api";

// Create a shared authentication context.
const AuthContext = createContext(null);

// Provide authentication information to the application.
export const AuthProvider = ({ children }) => {
  // Store the logged-in user's information.
  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Check whether a user is authenticated.
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return Boolean(sessionStorage.getItem("token"));
  });

  // Register a new user.
  const signup = async (userData) => {
    const response = await api.post("/auth/signup", userData);

    sessionStorage.setItem("token", response.data.token);
    sessionStorage.setItem("user", JSON.stringify(response.data.user));

    setUser(response.data.user);
    setIsAuthenticated(true);

    return response.data;
  };

  // Log in an existing user.
  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    sessionStorage.setItem("token", response.data.token);
    sessionStorage.setItem("user", JSON.stringify(response.data.user));

    setUser(response.data.user);
    setIsAuthenticated(true);

    return response.data;
  };

  // Log out the current user.
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);
    setIsAuthenticated(false);
  };

  // Share authentication data and functions.
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing authentication information.
export const useAuth = () => {
  return useContext(AuthContext);
};