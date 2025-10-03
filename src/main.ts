import { createApp } from "vue";
import App from "./App.vue";
import "virtual:svg-icons-register"; //注册svg图标
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
//@ts-ignore忽略当前文件ts类型的检测否则有红色提示(打包会失败)
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
// 引入路由
import router from "./router";

// 引入自定义插件对象
import globalComponent from "@/components";
// 引入全局样式
import "@/styles/index.scss";
// 引入仓库
import pinia from "./store";

const app = createApp(App);
app.use(ElementPlus);
app.use(ElementPlus, {
  locale: zhCn,
});

// 安装自定义插件
app.use(globalComponent);
// 注册模板路由
app.use(router);

app.use(pinia);

app.mount("#app");
