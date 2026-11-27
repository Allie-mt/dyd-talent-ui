import ElementPlus from "element-plus";
import zhCn from "element-plus/es/locale/lang/zh-cn";
import {
  Search,
  View,
  Hide,
  Plus,
  Warning,
  Expand,
  Fold,
  ArrowDown,
  SwitchButton,
  Edit,
  Delete,
  Key,
  Refresh,
  User,
  Lock,
  Grid,
  Document,
  CircleCheck,
} from "@element-plus/icons-vue";

import App from "./App.vue";
import router from "./router";
import "@/styles/element-theme.scss";
import "@/styles/index.scss";

const app = createApp(App);

// 全局注册的图标：供路由 meta.icon 动态渲染（<component :is="menu.icon" />）使用。
// 新增菜单图标时在此登记即可；模板内静态使用的图标由 unplugin 自动导入。
const icons = {
  Search,
  View,
  Hide,
  Plus,
  Warning,
  Expand,
  Fold,
  ArrowDown,
  SwitchButton,
  Edit,
  Delete,
  Key,
  Refresh,
  User,
  Lock,
  Grid,
  Document,
  CircleCheck,
};
for (const [name, comp] of Object.entries(icons)) {
  app.component(name, comp);
}

app.use(createPinia());
app.use(router);
app.use(ElementPlus, { locale: zhCn });
app.mount("#app");
