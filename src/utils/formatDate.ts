// 格式化时间
const padTime = (n: number): string => {
  return String(n).padStart(2, "0");
};
// 格式化日期
export function formatDate(timestamp: number | string | Date): string {
  const d = new Date(timestamp);
  return `${d.getFullYear()}-${padTime(d.getMonth() + 1)}-${padTime(d.getDate())}`;
}
// 格式化日期时间
export function formatDateTime(timestamp: number | string | Date): string {
  const d = new Date(timestamp);
  return `${d.getFullYear()}-${padTime(d.getMonth() + 1)}-${padTime(d.getDate())} ${padTime(d.getHours())}:${padTime(d.getMinutes())}:${padTime(d.getSeconds())}`;
}
