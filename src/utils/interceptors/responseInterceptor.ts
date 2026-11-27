import type { AxiosResponse, AxiosInstance, AxiosError } from "axios";
import type { CustomAxiosRequestConfig } from "./requestInterceptor";
import { refreshState, loginOut } from "./auth";
import myLocalStorage from "@/utils/myLocalStorage";

// 后端错误响应体
interface ErrorData {
  code?: string | number;
  msg?: string;
  error?: string;
  access_token?: string;
  refresh_token?: string;
}

// 带 setToken 的实例（与 request.ts 中的 CustomAxiosInstance 对齐）
interface TokenAxiosInstance extends AxiosInstance {
  setToken: (token: string) => void;
}

function refreshToken(instance: AxiosInstance): Promise<AxiosResponse> {
  return instance.post("/dyd-auth/oauth/token");
}

export function setupResponseInterceptor(instance: AxiosInstance): void {
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      const data = response.data as ErrorData;
      const codeList = ["999999", "F00001", "A00212"];
      if (data.code && codeList.includes(String(data.code))) {
        ElMessage({
          dangerouslyUseHTMLString: true,
          type: "error",
          message: data.msg || "系统执行出错",
        });
        return Promise.reject(data);
      }
      if (data.code && String(data.code) === "999998") {
        ElMessage({
          dangerouslyUseHTMLString: true,
          type: "error",
          message: data.msg || "系统执行出错",
        });
        return data;
      }
      return response.data;
    },
    (error: AxiosError) => {
      if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") {
        return Promise.reject(error);
      }
      const isRefreshTokenReq =
        (error.config as CustomAxiosRequestConfig)?.isRefreshOp ||
        (error.response?.config as CustomAxiosRequestConfig)?.isRefreshOp ||
        error.config?.url === "/dyd-auth/oauth/token";
      if (isRefreshTokenReq && error.response) {
        loginOut();
        return Promise.reject(error);
      }
      if (!error.response) {
        ElMessage({
          type: "warning",
          message: "" + error,
        });
        return Promise.reject(error);
      } else {
        const errData = (error.response.data || {}) as ErrorData;
        const codeList = ["000000", "A00301", "A00701", "A00901", "A00902", "A00214"];
        if (errData.code && !codeList.includes(String(errData.code))) {
          ElMessage({
            dangerouslyUseHTMLString: true,
            type: "error",
            message: errData.msg || "系统执行出错",
          });
          return Promise.reject(errData);
        }

        const httpStatus = error.response.status;
        if (httpStatus === 401) {
          if (errData.code === "A00214") {
            const config = error.response.config as CustomAxiosRequestConfig;
            config._retryCount = (config._retryCount || 0) + 1;
            if (config._retryCount > 1) {
              loginOut();
              return Promise.reject(error);
            }
            if (!refreshState.isRefreshing) {
              refreshState.isRefreshing = true;
              return refreshToken(instance)
                .then((res: AxiosResponse) => {
                  const resData = (res?.data || {}) as ErrorData;
                  const token = resData.access_token;
                  const rToken = resData.refresh_token;
                  if (token && rToken) {
                    myLocalStorage.setLocalToken(token);
                    (instance as TokenAxiosInstance).setToken(token);
                    myLocalStorage.setRefreshToken(rToken);
                    config.headers.Authorization = `Bearer ${token}`;
                    refreshState.waitingRequests.forEach((cb) => cb(token));
                    refreshState.waitingRequests = [];
                    return instance(config);
                  } else {
                    loginOut();
                  }
                })
                .catch(() => {
                  loginOut();
                })
                .finally(() => {
                  refreshState.isRefreshing = false;
                });
            } else {
              return new Promise((resolve) => {
                refreshState.waitingRequests.push((token: string) => {
                  config.headers.Authorization = `Bearer ${token}`;
                  config._retryCount = (config._retryCount || 0) + 1;
                  resolve(instance(config));
                });
              });
            }
          } else if (errData.code === "A00213") {
            ElMessage({
              message: `接口 ${error.response.config?.url} ${errData.msg || errData.error}`,
              type: "error",
            });
          } else {
            ElMessage({
              message: errData.msg || errData.error,
              type: "error",
            });
          }
        } else if (httpStatus === 500) {
          ElMessage({
            message: errData.msg || errData.error,
            type: "error",
          });
          if (errData.code === 6001013) {
            loginOut();
          }
        } else if (httpStatus === 503) {
          ElMessage({
            message: "API服务正在升级中，请稍后再试！",
            type: "error",
            showClose: true,
            duration: 3000,
          });
        } else {
          let msg = "";
          if (error.response.data) {
            msg = errData.msg || errData.error || String(errData);
          } else {
            msg = String(error);
          }
          ElMessage({
            type: "error",
            showClose: true,
            duration: 5000,
            customClass: "httpError",
            message: msg,
          });
        }
      }
      return Promise.reject(error);
    },
  );
}
