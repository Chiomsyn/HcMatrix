import { apiClient } from "./api-client";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
    email_verified_at: string;
    created_at: string;
    updated_at: string;
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

export class AuthService {
  static async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      "/api/auth/login",
      credentials,
    );

    return response.data;
  }

  static async logout(): Promise<void> {
    const response = await apiClient.post("/api/v1/logout");
    if (!response.data.success) {
      throw new Error(response.data.message || "Logout failed");
    }
    this.clearTokens();
  }

  static async getProfile(): Promise<LoginResponse["user"]> {
    const response = await apiClient.get("/auth/profile");
    return response.data;
  }

  // Token management
  static setTokens(accessToken: string): void {
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", accessToken);
    }
  }

  static clearTokens(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
    }
  }

  static getAccessToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("accessToken");
    }
    return null;
  }

  static isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}
