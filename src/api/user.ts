import { request } from "@/utils/request";

interface LoginParams {
  username: string;
  password: string;
}

interface LoginResult {
  code: string;
  msg?: string;
  error_description?: string;
  data?: {
    access_token: string;
    refresh_token: string;
    avatar?: string;
  };
}

export const userAccountLogin = (params?: LoginParams): Promise<LoginResult> => {
  return request("/dyd-auth/oauth/token", "post", params);
};

export const dropToken = (params?: Record<string, unknown>): Promise<void> => {
  return request("/dyd-auth/oauth/logout", "post", params);
};
