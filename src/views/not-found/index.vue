<script setup lang="ts">
const router = useRouter();

function goHome() {
  router.push("/");
}
</script>

<template>
  <div class="not-found">
    <div class="not-found-content">
      <h1 class="error-code">404</h1>
      <p class="error-message">抱歉，您访问的页面不存在</p>
      <el-button type="primary" size="large" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
}

.not-found-content {
  text-align: center;
}

.error-code {
  font-size: 120px;
  font-weight: 700;
  color: $primary;
  line-height: 1;
  margin-bottom: 16px;
}

.error-message {
  font-size: 18px;
  color: $text-secondary;
  margin-bottom: 32px;
}
</style>
