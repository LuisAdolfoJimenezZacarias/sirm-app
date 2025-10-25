import React from 'react';
import { addToast } from '@heroui/react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'admin' | 'director' | 'patient'; // Updated to include all roles
  facility: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => false,
  logout: () => {},
});

export const useAuth = () => React.useContext(AuthContext);

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(null);
  const isAuthenticated = !!user;

  // Check for existing session on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Demo login with multiple user roles
        const users = {
          'doctor@example.com': {
            id: '1',
            name: 'Dr. Jane Smith',
            email: 'doctor@example.com',
            role: 'doctor',
            facility: 'Community Health Center'
          },
          'admin@example.com': {
            id: '2',
            name: 'Alex Johnson',
            email: 'admin@example.com',
            role: 'admin',
            facility: 'Central Hospital Administration'
          },
          'director@example.com': {
            id: '3',
            name: 'Dr. Robert Williams',
            email: 'director@example.com',
            role: 'director',
            facility: 'Community Health Center'
          },
          'patient@example.com': {
            id: '4',
            name: 'Maria Garcia',
            email: 'patient@example.com',
            role: 'patient',
            facility: 'N/A'
          }
        };

        const user = users[email as keyof typeof users];
        
        if (user && password === 'password') {
          setUser(user);
          localStorage.setItem('user', JSON.stringify(user));
          addToast({
            title: "Login successful",
            description: `Welcome back, ${user.name}!`,
            color: "success"
          });
          resolve(true);
        } else {
          addToast({
            title: "Login failed",
            description: "Invalid email or password",
            color: "danger"
          });
          resolve(false);
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    addToast({
      title: "Logged out",
      description: "You have been successfully logged out",
      color: "primary"
    });
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};