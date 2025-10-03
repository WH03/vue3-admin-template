import { createRouter, createWebHistory } from "vue-router";
import { constantRoute } from "./routes";
const router = createRouter({
  // 路由模型
  history: createWebHistory(),
  routes: constantRoute,
  // 滚动行为
  scrollBehavior: () => {
    return {
      top: 0,
      left: 0,
    };
  },
});
export default router;
