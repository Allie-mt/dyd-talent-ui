import type { InternalAxiosRequestConfig, AxiosInstance } from "axios";
import { Base64 } from "js-base64";
import myLocalStorage from "@/utils/myLocalStorage";

export interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  isRefreshOp?: boolean;
  _retryCount?: number;
}

const key = import.meta.env.VITE_APP_KEY as string;
const value = import.meta.env.VITE_APP_VALUE as string;
const defaultIpConfig = (import.meta.env.VITE_DEFAULT_IP_CONFIG as string) || "";

export function setupRequestInterceptor(instance: AxiosInstance): void {
  instance.interceptors.request.use(
    (config: CustomAxiosRequestConfig) => {
      config.headers.version = myLocalStorage.getData("currentIpConfig")
        ? myLocalStorage.getData("currentIpConfig")
        : defaultIpConfig;
      config.headers.version2 = myLocalStorage.getData("currentIpConfig")
        ? myLocalStorage.getData("currentIpConfig")
        : defaultIpConfig;
      if (config.url && config.url.startsWith("/api")) {
        config.url = "/dyd-talent-api" + config.url;
      }
      if (config.method === "post" && config.url === "/dyd-auth/oauth/token") {
        if (config.data && config.data.password) {
          config.data.grant_type = "password";
        } else {
          config.isRefreshOp = true;
          if (!config.data) {
            config.data = {};
          }
          config.data.grant_type = "refresh_token";
          config.data.refresh_token = myLocalStorage.getRefreshToken();
        }
        const encodedCredentials = Base64.encode(`${key}:${value}`);
        config.headers.Authorization = `Basic ${encodedCredentials}`;
        config.headers["Content-Type"] = "application/x-www-form-urlencoded;charset=UTF-8";
      } else {
        config.isRefreshOp = false;
        const token = myLocalStorage.getLocalToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
      return config;
    },
    (error: unknown) => {
      return Promise.reject(error);
    },
  );
}