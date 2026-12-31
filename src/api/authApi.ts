
import api from "./axiosInstance";

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface BackendUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  isEnable?: boolean;
  provider?: string;
  roles?: Array<{
    id?: string;
    name?: string;
  }>;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  user: BackendUser;
}

export const registerApi = async (data: RegisterRequest) => {
  const response = await api.post<BackendUser>(
    "/api/v1/auth/register",
    data
  );

  return response.data;
};

export const loginApi = async (data: LoginRequest) => {
  const response = await api.post<TokenResponse>(
    "/api/v1/auth/login",
    data
  );

  return response.data;
};

export const refreshApi = async () => {
  const response = await api.post<TokenResponse>(
    "/api/v1/auth/refresh",
    {}
  );

  return response.data;
};

export const logoutApi = async () => {
  return api.post("/api/v1/auth/logout", {});
};
