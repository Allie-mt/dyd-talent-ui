import { useUserStore } from "@/stores/user";

export function hasPermission(str: string): boolean {
  const userStore = useUserStore();
  const scopes = userStore.permissionIdList;
  const result = scopes.length > 0 && scopes.includes(str);
  if (!result && str.includes("temp-auth") && import.meta.env.DEV) {
    console.warn("[hasPermission] 权限校验未通过:", str);
    console.warn("[hasPermission] 当前 permissionIdList:", JSON.parse(JSON.stringify(scopes)));
    console.warn(
      "[hasPermission] 是否存在近似匹配:",
      scopes.filter((s) => s.includes("temp-auth")),
    );
  }
  return result;
}