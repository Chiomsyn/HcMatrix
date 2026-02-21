"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AuthService, LoginRequest } from "@/lib/api/auth-service";
import { toast } from "sonner";

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    if (typeof window === "undefined") return;

    const token = AuthService.getAccessToken();
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const userData = await AuthService.getProfile();
      setUser(userData);
    } catch (err) {
      AuthService.clearTokens();
      setUser(null);
      toast.error("Session expired", {
        description: "Please login again",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await AuthService.login(credentials);

      if (!response.token || !response.user) {
        throw new Error("Invalid response from server");
      }

      AuthService.setTokens(response.token);
      AuthService.setUser(response.user);
      setUser(response.user);

      // Show success toast
      toast.success("Welcome back!", {
        description: `Signed in as ${response.user.name}`,
        action: {
          label: "View Dashboard",
          onClick: () => router.push("/dashboard"),
        },
      });

      router.push("/dashboard");
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please check your credentials.";
      setError(errorMessage);

      toast.error("Login Failed", {
        description: errorMessage,
      });

      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await AuthService.logout();
      toast.success("Logged out successfully", {
        description: "You have been signed out",
      });
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout Error", {
        description: "An error occurred during logout",
      });
    } finally {
      AuthService.clearTokens();
      setUser(null);
      router.push("/");
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isAuthenticated: !!user,
    error,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Protected route wrapper
export const withAuth = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
) => {
  const ComponentWithAuth: React.FC<P> = (props) => {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!isLoading && !isAuthenticated) {
        router.push("/");
        toast.error("Access Denied", {
          description: "Please login to continue",
        });
      }
    }, [isLoading, isAuthenticated, router]);

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-red-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      );
    }

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };

  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
  return ComponentWithAuth;
};
