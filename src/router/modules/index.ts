/**
 * 业务路由模块统一登记入口。
 * 新增页面：1) 在 src/views 下建页面；2) 复制一个模块文件到本目录；3) 在下方数组里加入。
 */
import dashboard from "./dashboard";

export const modules: Array<import("vue-router").RouteRecordRaw> = [dashboard];
