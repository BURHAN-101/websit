import { createContext, useContext, useState, useCallback } from "react";

const AuthContext = createContext(null);

// Mock credentials — in production, replace with real API calls
const MOCK_USERS = {
  "admin@nexus.com":    { password: "admin123",   role: "admin",    id: "u001", name: "Admin User" },
  "jane@example.com":  { password: "password",   role: "customer", id: "u002", name: "Jane Smith" },
  "bob@example.com":   { password: "password",   role: "customer", id: "u003", name: "Bob Johnson" },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("nexus_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 600));
    const record = MOCK_USERS[email.toLowerCase()];
    if (!record || record.password !== password) {
      setError("Invalid email or password.");
      setLoading(false);
      return false;
    }
    const userData = { id: record.id, name: record.name, email, role: record.role };
    setUser(userData);
    localStorage.setItem("nexus_user", JSON.stringify(userData));
    setLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("nexus_user");
  }, []);

  const register = useCallback(async (name, email, password) => {
    setLoading(true);
    setError(null);
    await new Promise(r => setTimeout(r, 800));
    // In a real app, you'd POST to /api/auth/register
    const userData = { id: `u${Date.now()}`, name, email, role: "customer" };
    setUser(userData);
    localStorage.setItem("nexus_user", JSON.stringify(userData));
    setLoading(false);
    return true;
  }, []);

  const isAdmin    = user?.role === "admin";
  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider value={{ user, isAdmin, isLoggedIn, loading, error, login, logout, register, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
