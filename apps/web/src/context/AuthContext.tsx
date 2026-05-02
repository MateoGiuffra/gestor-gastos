import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authService, LoginData, RegisterData } from "../services/authService";
import { toast } from "sonner";
import i18n from "@/i18n/config";
import pino from "pino";

const logger = pino({
  browser: {
    asObject: true,
  },
  level: "info",
});

interface User {
  id: string;
  email: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isInitializing: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await authService.getMe();
        if (response.status === "success") {
          setUser(response.data);
        }
      } catch (error) {
        logger.info("User not authenticated");
      } finally {
        setIsInitializing(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (data: LoginData) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      if (response.status === "success") {
        setUser(response.data);
        logger.info({ userId: response.data.id }, "User logged in successfully");
      }
    } catch (error) {
      logger.error(error, "Login failed");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      const response = await authService.register(data);
      if (response.status === "success") {
        setUser(response.data);
        logger.info({ userId: response.data.id }, "User registered successfully");
      }
    } catch (error) {
      logger.error(error, "Registration failed");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      setUser(null);
      toast.success(i18n.t('common.logout_success'), {
        description: i18n.t('common.logout_desc')
      });
      logger.info("User logged out");
    } catch (error) {
      logger.error(error, "Logout failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, isInitializing, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
