<!--
  示例页面：工作台。
  可作为新页面的模板，复用 styles/index.scss 中的通用类（page-container / card-panel / stat-card / filter-bar 等）。
-->
<script setup lang="ts">
import { useUserStore } from "@/stores/user";

const userStore = useUserStore();

const welcome = computed(() => userStore.userInfo?.nickname || "用户");
</script>

<template>
  <div class="page-container">
    <el-row :gutter="16">
      <el-col :xs="24" :sm="12" :md="6">
        <div class="card-panel stat-card">
          <div class="stat-icon"><el-icon :size="24"><Grid /></el-icon></div>
          <div>
            <div class="stat-label">欢迎回来</div>
            <div class="stat-value">{{ welcome }}</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <div class="card-panel stat-card">
          <div class="stat-icon"><el-icon :size="24"><User /></el-icon></div>
          <div>
            <div class="stat-label">账号</div>
            <div class="stat-value" style="font-size: 16px">{{ userStore.userName || "-" }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <div class="card-panel" style="margin-top: 16px">
      <h3 style="margin-bottom: 12px">快速开始</h3>
      <ul style="padding-left: 20px; line-height: 2; color: var(--el-text-color-regular)">
        <li>在 <code>src/router/modules/</code> 下复制一个模块文件，登记到 <code>modules/index.ts</code>。</li>
        <li>在 <code>src/views/</code> 下创建页面，通过 <code>meta.title / icon / permission</code> 配置菜单与权限。</li>
        <li>在 <code>src/api/</code> 下用 <code>request()</code> 封装接口，参考 <code>api/common.ts</code>。</li>
        <li>接口地址走 <code>vite.config.ts</code> 中的代理，按需修改 target。</li>
      </ul>
    </div>
  </div>
</template>
