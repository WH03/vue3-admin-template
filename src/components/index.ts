// 引入项目中的全部的全局组件
import SvgIcon from "./SvgIcon/index.vue";
import Pagination from "./Pagination/index.vue";
// 全局对象
const allGlobalComponents = { SvgIcon, Pagination };

// 对外暴露
export default {
  install(app: { component: (arg0: string, arg1: any) => void }) {
    // 注册项目全部的全局组件
    Object.keys(allGlobalComponents).forEach((key) => {
      app.component(key, allGlobalComponents[key]);
    });
  },
};
