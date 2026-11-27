import axios from "axios";
import type { AxiosInstance } from "axios";
import { setupRequestInterceptor } from "./interceptors/requestInterceptor";
import { setupResponseInterceptor } from "./interceptors/responseInterceptor";
import type { ApiResponse } from "@/types/api";

export const baseURL = import.meta.env.VITE_API_BASE_URL as string;
export const url = baseURL;

interface CustomAxiosInstance extends AxiosInstance {
  setToken: (token: string) => void;
}

const instance = axios.create({
  baseURL: url,
  headers: {
    "X-Requested-With": "",
  },
  timeout: 60000,
}) as CustomAxiosInstance;

instance.setToken = (token: string): void => {
  instance.defaults.headers.Authorization = `Bearer ${token}`;
};

setupRequestInterceptor(instance);
setupResponseInterceptor(instance);

function clearSpaces(item: any): any {
  if (item === null || item === undefined) {
    return item;
  }
  if (typeof item === "string") {
    return item.replace(/^\x20*|\x20*$/g, "");
  } else if (typeof item === "object") {
    if (Array.isArray(item)) {
      return item.map((items) => {
        return clearSpaces(items);
      });
    } else {
      const keyList = Object.keys(item);
      if (keyList && keyList.length > 0) {
        keyList.forEach((key) => {
          item[key] = clearSpaces(item[key]);
        });
      }
      return item;
    }
  } else {
    return item;
  }
}

export default instance;

export function request<T = ApiResponse>(
  url: string,
  method: string,
  submitData?: any,
  signal?: AbortSignal,
): Promise<T> {
  if (submitData) {
    const keyList = Object.keys(submitData);
    if (keyList && keyList.length > 0) {
      keyList.forEach((key) => {
        submitData[key] = clearSpaces(submitData[key]);
      });
    }
  }
  return instance({
    url,
    method,
    signal,
    [method.toLowerCase() === "get" ? "params" : "data"]: submitData,
  }) as Promise<T>;
}
