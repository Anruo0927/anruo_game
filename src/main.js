import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

// 路由守卫
import "@/utils/permission";

// element&国际化组件
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
import i18n from "@/i18n";
Vue.use(ElementUI, {
  i18n: (key, value) => i18n.t(key, value),
});

import './assets/anruo_iconfont/iconfont.css'
import "@/assets/iconfont/AntDesign/iconfont.css";

// 全局样式配置
import "@/theme/index.scss";

Vue.config.productionTip = false;

import { routerPath, routerPathOpen } from "@/utils/router";
Vue.prototype.$routerPath = routerPath;
Vue.prototype.$routerPathOpen = routerPathOpen;

import {setTitle} from "@/utils/setTitle"
Vue.prototype.$setTitle = setTitle;

import { getDictName } from "@/utils/index"
Vue.prototype.$getDictName = getDictName;

// 鼠标特效
import "@/utils/specialEffects.js"

import $ from 'jquery'
window.$ = window.jQuery = $

new Vue({
  router,
  store,
  i18n,
  $,
  render: (h) => h(App),
}).$mount("#app");
