<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
import { login } from "@/api/user/index";
import { onMounted } from "vue";

onMounted(() => {
  login({ username: "admin", password: "111111" });
});
</script>

<style scoped lang="scss"></style>
