<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <!-- 登录的表单 -->
        <el-form
          class="login_form"
          :model="loginForm"
          :rules="rules"
          ref="loginForms"
        >
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item prop="username">
            <el-input
              :prefix-icon="User"
              v-model="loginForm.username"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              :prefix-icon="Lock"
              v-model="loginForm.password"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              :loading="loading"
              class="login_btn"
              type="primary"
              size="default"
              @click="login"
              >登录</el-button
            >
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>
<script setup lang="ts">
import { User, Lock } from "@element-plus/icons-vue";
import { reactive, ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { ElNotification } from "element-plus";
import useUserStore from "@/store/modules/user";

let userStore = useUserStore();
// console.log('userStore:', userStore);
//引入获取当前时间的函数
import { getTime } from "@/utils/time";
//引入用户相关的小仓库
// import useUserStore from "@/store/modules/user";
// let useStore = useUserStore();
//获取el-form组件
let loginForms = ref();
//获取路由器
let $router = useRouter();
//路由对象
let $route = useRoute();
//定义变量控制按钮加载效果
let loading = ref(false);
//收集账号与密码的数据
// let loginForm = reactive({ username: 'admin', password: 'atguigu123' });
let loginForm = reactive({ username: "admin", password: "111111" });

const rules = {
  username: [
    {
      required: true,
      min: 5,
      max: 10,
      message: "账号长度至少六位",
      trigger: "change",
    },
  ],
  password: [
    {
      required: true,
      min: 6,
      max: 15,
      message: "密码长度至少六位",
      trigger: "change",
    },
  ],
};

const login = async () => {
  await loginForms.value.validate();
  loading.value = true;
  // 通知仓库发送登录请求
  // 请求成功后跳转到首页
  // 请求失败后提示错误信息
  try {
    await userStore.userLogin(loginForm);
    $router.push("/");
    ElNotification({
      type: "success",
      title: `HI,${getTime()}好`,
      message: "欢迎回来",
    });
    loading.value = false;
  } catch (error) {
    console.log(error);
    loading.value = false;
    // 登录失败的提示信息
    ElNotification({
      type: "error",
      message: (error as Error).message,
    });
  }
};
</script>

<style scoped lang="scss">
.login_container {
  width: 100%;
  height: 100vh;
  background: url("@/assets/images/background.jpg") no-repeat;
  background-size: cover;

  .login_form {
    position: relative;
    width: 80%;
    top: 30vh;
    background: url("@/assets/images/login_form.png") no-repeat;
    background-size: cover;
    padding: 40px;

    h1 {
      color: white;
      font-size: 40px;
    }

    h2 {
      font-size: 20px;
      color: white;
      margin: 20px 0px;
    }

    .login_btn {
      width: 100%;
    }
  }
}
</style>
