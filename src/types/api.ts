export interface ApiResponse<T = unknown> {
  code: string;
  msg: string;
  data: T;
}

export interface PageResult<T = unknown> {
  list: T[];
  total: number;
}
