export type ISuccessApi<T> = {
  status: number;
  code: number;
  message: string;
  payload: T;
};

export interface IErrorForm {
  location: string;
  msg: string;
  param: string;
  value: string;
  message: string;
  key: string;
}

export type Theme = "dark" | "light" | "system";
