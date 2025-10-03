// 进行axios的二次封装，使用请求和响应拦截器
import axios from "axios";
import { ElMessage } from "element-plus";

// 利用axios的create方法创建一个axios实例
const request = axios.create({
  // 基础路径
  baseURL: import.meta.env.VITE_APP_BASE_API,
  // 请求超时时间
  timeout: 5000,
});

// 为request实例添加请求和响应拦截器
request.interceptors.request.use((config) => {
  // 在发送请求之前做些什么。headert中添加token
  config.headers.token = "123";
  //返回配置对象
  return config;
});

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    return response.data;
  },
  (error) => {
    // 失败回调，处理网络错误
    // 定义一个变量，用来存储错误信息
    let message = "";
    let status = error.response.status;
    switch (status) {
      // case 400:
      //     message = 'TOKEN无效，请重新登录'
      //     break
      case 401:
        message = "TOKEN无效，请重新登录";
        break;
      case 403:
        message = "无权访问";
        break;
      case 404:
        message = `请求地址出错`;
        break;
      case 500:
        message = "服务器错误";
        break;
      default:
        message = "网络异常，请稍后再试";
        break;
    }
    ElMessage({
      message,
      type: "error",
    });

    return Promise.reject(error);
  },
);
//对外暴露request实例
export default request;
