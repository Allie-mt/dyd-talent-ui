import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { useUserStore } from "@/stores/user";
import { hasPermission } from "@/utils/checkPermission";
import myLocalStorage from "@/utils/myLocalStorage";
import { modules } from "./modules";

const whiteList: string[] = ["/login"];

// 业务路由：由 modules/index.ts 统一登记，新增页面只需改那里
const asyncRoutes: RouteRecordRaw[] = modules;
// 获取第一个有权限的路由
const getFirstPermittedPath = (): string => {
  const route = asyncRoutes.find(
    (child) => !child.meta?.permission || hasPermission(child.meta.permission as string),
  );
  if (route) {
    if (route.children?.length) {
      const firstChild = route.children.find(
        (sub) => !sub.meta?.permission || hasPermission(sub.meta.permission as string),
      );
      if (firstChild) {
        return "/" + route.path + "/" + firstChild.path;
      }
    }
    return "/" + route.path;
  }
  return "/login";
};

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/login/index.vue"),
    meta: { title: "登录" },
  },
  {
    path: "/",
    component: () => import("@/layout/index.vue"),
    children: asyncRoutes,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "CatchAll",
    component: () => import("@/views/not-found/index.vue"),
    meta: { title: "页面不存在" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to) => {
  const pageTitle = to.meta.title || (to.matched.at(-1)?.meta?.title as string | undefined);
  document.title = pageTitle ? `${pageTitle} · Talent 人才后台` : "Talent 人才后台";

  if (whiteList.includes(to.path)) {
    const userStore = useUserStore();
    // 已登录且权限已拉取成功才踢回首页；权限拉取失败时留在登录页，避免与 "/" 分支互踢死循环
    if (to.path === "/login" && userStore.userRoleName && userStore.permissionIdList.length) {
      return { path: "/" };
    }
    return true;
  }

  const userStore = useUserStore();

  let isLoggedIn = !!userStore.userRoleName;

  if (!isLoggedIn) {
    const token = myLocalStorage.getLocalToken();
    isLoggedIn = token !== "";

    if (isLoggedIn && !userStore.userRoleName) {
      try {
        userStore.initUserInfo();

        if (!userStore.permissionIdList || !userStore.permissionIdList.length) {
          try {
            await userStore.getPermissionIds();
          } catch {
            return { path: "/login", query: { redirectUrl: encodeURIComponent(to.fullPath) } };
          }
        }

        if (!userStore.permissionIdList.length) {
          throw new Error("getPermissionIds");
        }

        isLoggedIn = !!userStore.userRoleName;
      } catch {
        isLoggedIn = false;
      }
    }
  }

  if (!isLoggedIn) {
    return { path: "/login", query: { redirectUrl: encodeURIComponent(to.fullPath) } };
  }

  /** 根路径：权限已加载，重定向到第一个有权限的子路由 */
  if (to.path === "/") {
    const firstPermittedPath = getFirstPermittedPath();
    // 一个有权限的路由都没有：先清掉登录态再跳登录页，避免 login 守卫又踢回来形成死循环
    if (firstPermittedPath === "/login") {
      userStore.clearUserInfo();
      return { path: "/login" };
    }
    return { path: firstPermittedPath, replace: true };
  }

  const requiredPermission = to.meta?.permission as string | undefined;
  if (requiredPermission && !hasPermission(requiredPermission)) {
    const firstPermittedPath = getFirstPermittedPath();
    if (firstPermittedPath === "/login") {
      userStore.clearUserInfo();
      return { path: "/login" };
    }
    return { path: firstPermittedPath, replace: true };
  }

  return true;
});

export { asyncRoutes };
export default router;
