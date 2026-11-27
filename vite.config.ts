import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      vue(),
      AutoImport({
        imports: ["vue", "vue-router", "pinia"],
        resolvers: [ElementPlusResolver()],
        include: [/\.[jt]sx?$/, /\.vue$/],
        dts: "src/auto-imports.d.ts",
        eslintrc: {
          enabled: false,
        },
      }),
      Components({
        resolvers: [ElementPlusResolver()],
        dts: "src/components.d.ts",
      }),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables.scss" as *;`,
        },
      },
    },
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: {
            "vendor-vue": ["vue", "vue-router", "pinia"],
            "vendor-element-plus": ["element-plus"],
          },
        },
      },
    },
    server: {
      host: true,
      port: 5173,
      open: true,
      // 后端代理：按实际后端地址修改 target
      proxy: {
        "/dyd-talent-api": {
          target: "http://localhost:8080",
          changeOrigin: true,
        },
        "/dyd-auth": {
          target: "http://localhost:8080",
          changeOrigin: true,
        },
      },
    },
  };
});
