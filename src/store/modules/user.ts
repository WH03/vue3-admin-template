import { defineStore } from "pinia";
// 引入接口
import { login } from "@/api/user";
// 引入数据类型
import type { loginForm, loginResponseData } from "@/api/user/type";
import type { UserState } from "./types/type";
// 引入本地存储方法
import { setToken, getToken } from "@/utils/token";
// 创建一个名为 user 的 store
let useUserStore = defineStore("user", {
  state: (): UserState => {
    return {
      // token: localStorage.getItem('TOKEN') //用户唯一标识
      token: getToken(), //用户唯一标识
    };
  },
  // 异步操作
  actions: {
    async userLogin(data: loginForm) {
      // 登录请求
      let result: loginResponseData = await login(data);
      if (result.code == 200) {
        this.token = result.data.token as string;
        // 本地化存储
        setToken(result.data.token as string);
        // 保证当前async函数返回一个成功的Promise
        return "ok";
      } else {
        return Promise.reject(new Error(result.data.message));
      }
    },
  },
  getters: {},
});

// 对外暴露
export default useUserStore;
