import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const API_URL = "http://localhost:5000/api/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Set axios default header when token changes
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }
  }, [token]);

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const res = await axios.get(`${API_URL}/me`);
          setUser(res.data.user);
        } catch (error) {
          // Token expired or invalid
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  // Register
  const register = async (name, email, password, role) => {
    const res = await axios.post(`${API_URL}/register`, {
      name,
      email,
      password,
      role,
    });

    // Instructors need admin approval — don't login or redirect
    if (res.data.pendingApproval) {
      return res.data;
    }

    setToken(res.data.token);
    setUser(res.data.user);
    redirectByRole(res.data.user.role);
    return res.data;
  };

  // Login
  const login = async (email, password) => {
    const res = await axios.post(`${API_URL}/login`, { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    redirectByRole(res.data.user.role);
    return res.data;
  };

  // Logout
  const logout = () => {
    setToken(null);
    setUser(null);
    navigate("/login");
  };

  // Redirect based on role
  const redirectByRole = (role) => {
    switch (role) {
      case "student":
        navigate("/student/dashboard");
        break;
      case "instructor":
        navigate("/teacher/dashboard");
        break;
      case "admin":
        navigate("/admin/dashboard");
        break;
      default:
        navigate("/");
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
