export const MS_PER_DAY = 86400000;

// 深拷贝
export const deepClone = <T>(source: T): T => {
  return JSON.parse(JSON.stringify(source));
};
// 计算日期差（天）
export const calcDiffDays = (
  date1: number | string | Date,
  date2: number | string | Date,
): number => {
  const t1 = new Date(date1).getTime();
  const t2 = new Date(date2).getTime();
  return (t1 - t2) / MS_PER_DAY;
};
// 搜索匹配
export const searchMatch = (source: string, keyword: string): boolean => {
  return source.toLowerCase().includes(keyword.toLowerCase());
};
/**
 * 创建搜索防重守卫
 * 筛选输入框同时绑定了回车和失焦两个触发，点击页面上的按钮时会先触发失焦，
 * 若筛选条件没变仍会重复请求，列表 loading 遮罩会盖住按钮、把这一次点击"吃掉"。
 * 用条件签名做判断，条件没变就不重复请求。
 * @param getKey 生成当前筛选条件签名的函数（需在页面 ref 声明之后调用）
 */
export const createSearchGuard = (getKey: () => string) => {
  let lastKey = getKey();
  return {
    /** 条件有变化才返回 true，并同步记录新签名 */
    changed(): boolean {
      const key = getKey();
      if (key === lastKey) return false;
      lastKey = key;
      return true;
    },
    /** 主动同步当前签名（用于重置筛选等已直接发起请求的场景） */
    sync(): void {
      lastKey = getKey();
    },
  };
};
// 复制到剪贴板
export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    ElMessage.success("复制成功");
  } catch {
    ElMessage.error("复制失败");
  }
};
// 重置表单
export const resetForm = <T extends Record<string, any>>(form: T, defaults: Partial<T>): void => {
  Object.assign(form, defaults);
};
// 判断是否为空
export const isBlank = (val: unknown): boolean => {
  if (val === null || val === undefined) return true;
  if (typeof val === "string") return val.trim().length === 0;
  if (Array.isArray(val)) return val.length === 0;
  return false;
};
// 判断是否不为空
export const isNotBlank = (val: unknown): boolean => {
  return !isBlank(val);
};
