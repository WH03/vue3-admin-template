// 登录接口需要携带的参数ts类型
export interface loginForm {
  username: string;
  password: string;
}

interface dataType {
  token?: string;
  message?: string;
}
// 登录接口返回的参数ts类型
export interface loginResponseData {
  code: number;
  data: dataType;
}

interface userInfo {
  userId: number;
  avatar: string;
  userName: string;
  desc: string;
  roles: string[];
  button: string[];
  routes: string[];
  token: string;
}

interface user {
  checkUser: userInfo;
}
// 获取用户信息接口返回的参数ts类型
export interface userInfoResponseData {
  code: number;
  data: user;
}
