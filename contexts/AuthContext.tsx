import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

// In a production environment, these should come from process.env
const ADMIN_EMAIL_SECRET = 'admin@luxestep.com';
const ADMIN_PASSWORD_SECRET = 'admin';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (email: string, name: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  
  // Mock Database of registered users (Stored in memory for session)
  // In a real app, this would be a database call
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([
    { email: 'user@example.com', password: 'password', name: 'Demo User' }
  ]);

  const login = async (email: string, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // 1. Admin Login
    if (email === ADMIN_EMAIL_SECRET && password === ADMIN_PASSWORD_SECRET) {
      setUser({ email, name: 'Administrator', isAdmin: true });
      return { success: true };
    }

    // 2. Regular User Login
    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser({ email: foundUser.email, name: foundUser.name, isAdmin: false });
      return { success: true };
    }

    return { success: false, message: "Invalid email or password. Please register if you don't have an account." };
  };

  const register = async (email: string, name: string, password: string) => {
     // Simulate network delay
     await new Promise(resolve => setTimeout(resolve, 500));

    // Check if user exists
    if (registeredUsers.find(u => u.email === email)) {
      return { success: false, message: "Account already exists with this email." };
    }

    // "Save" to database
    const newUser = { email, name, password };
    setRegisteredUsers(prev => [...prev, newUser]);
    
    // Auto login after register
    setUser({ email, name, isAdmin: false });
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within a AuthProvider");
  return context;
};