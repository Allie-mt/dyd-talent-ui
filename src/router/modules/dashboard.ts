import type { RouteRecordRaw } from "vue-router";

// 示例：工作台。新增业务模块时，复制本文件并在 modules/index.ts 中登记即可。
// meta.permission 填权限码（如 "talent:xxx"），留空表示登录即可访问。
const dashboard: RouteRecordRaw = {
  path: "dashboard",
  name: "Dashboard",
  component: () => import("@/views/dashboard/index.vue"),
  meta: { title: "工作台", icon: "Grid" },
};

export default dashboard;
