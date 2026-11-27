import router from "@/router";
import { useUserStore } from "@/stores/user";
import myLocalStorage from "@/utils/myLocalStorage";

export const refreshState = {
  isRefreshing: false,
  waitingRequests: [] as Array<(token: string) => void>,
};

export function loginOut(): void {
  const accessToken = myLocalStorage.getLocalToken();
  const refreshToken = myLocalStorage.getRefreshToken();
  if (!accessToken && !refreshToken) {
    return;
  }
  // 清 store 内存态 + localStorage（只清 localStorage 的话，reload 前的 100ms 内守卫仍会读到内存中的登录态）
  useUserStore().clearUserInfo();

  let fullPath = "";
  if (!router.currentRoute.value.fullPath.startsWith("/login")) {
    fullPath = encodeURIComponent(router.currentRoute.value.fullPath);
  }

  if (fullPath) {
    router.push("/login?redirectUrl=" + fullPath).then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 100);
    });
  } else {
    router.push("/login").then(() => {
      setTimeout(() => {
        window.location.reload();
      }, 100);
    });
  }
}
