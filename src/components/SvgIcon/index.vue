<template>
  <svg :style="{ width, height }">
    <use :xlink:href="prefix + name" :fill="color"></use>
  </svg>
</template>

<script setup lang="ts">
defineProps({
  prefix: {
    //前缀
    type: String,
    default: "#icon-",
  },
  name: {
    //图标名称
    type: String,
    required: true,
  },
  color: {
    //颜色
    type: String,
    default: "",
  },
  width: {
    type: String,
    default: "1em",
  },
  height: {
    type: String,
    default: "1em",
  },
});
</script>

<style scoped></style>
