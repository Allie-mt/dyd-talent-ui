import { request } from "@/utils/request";

export interface PageParams {
  pageNo: number;
  pageSize: number;
}

export interface PageResult<T> {
  list: T[];
  total: number;
}

interface PermissionResult {
  data?: {
    menuCodeList: string[];
    permissionCodeList?: string[];
  };
}

export const getPermissionIdList = (): Promise<PermissionResult> => {
  return request("/api/common/platform/user/menus", "post");
};
