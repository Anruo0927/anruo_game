// 路由守卫

import router from "@/router";

import store from "@/store";

import { getStoreObj } from "@/utils/store";

import { Message } from "element-ui";

import { getToken } from "@/utils/cookiesToken";

import website from "@/config/website";

// 引入nprogress
import nprogress from "nprogress";

// 引入nprogress样式
import "nprogress/nprogress.css";

router.beforeEach((to, from, next) => {
  document.title = to.name + " - " + store.getters.website.title;
  // // to 指即将要去哪儿
  // // from 指从哪里跳过来的
  // // next 是是否继续执行
  let token = getToken();
  if (store.getters.config.isNprogress) {
    nprogress.start();
  }
  if (!to.matched.length) {
    next("/404");
  } else {
    if (token) {
      if (to.path === "/login") {
        next("/");
      } else {
        next();
      }
    } else {
      if (to.meta && to.meta.routerRoles) {
        Message.error(website.noLoginError);
        next("/");
      } else {
        next();
      }
    }
  }

  // next();

  // // 首先要拿token，看有没有token时进行不同的操作
  // let token = store.getters.token;

  // if (token) {
  //   // store.dispatch("getMenuUser")
  //   let time = getStoreObj({
  //     name: "token",
  //   }).datetime;
  //   // store.dispatch("getMenuUser").then((menuRes) => {
  //   //   setAddRoute(menuRes);
  //   // });
  //   // 这里预设的超过三小时token过期，以后可能会做一段时间没有操作再做token过期踢出操作
  //   // 24小时时间戳86400000，如果修改，按照这个比例改就可以了
  //   if (new Date().getTime() - Number(time) > 10800000) {
  //     Message.error("登陆已过期");
  //     store.commit("CLEAR_ALL");
  //   } else {
  //     if (!to.matched.length) {
  //       // 如果上面这个数组为0，说明没有匹配到对应的路由，我们直接给它跳到404
  //       // 没有token的时候，就不需要处理，因为你除了登录页别无选择！
  //       next("/404");
  //     } else {
  //       if (to.path === "/login") {
  //         // 如果有token，你想跳登录页，我们阻止，让他跳回首页 next('/')
  //         next("/");
  //       } else {
  //         // 如果想去别的页直接放行 next()
  //         next();
  //       }
  //     }
  //   }
  // } else {
  //   if (to.path === "/login") {
  //     // 如果没有token,你想跳登录页,那我们就放行，让你去登录页 next()
  //     next();
  //   } else {
  //     // 如果没有token，你想去别的页，我们直接阻止掉，不让去，给它跳回登录页
  //     next("/login");
  //   }
  // }
});

// 全局后置守卫
router.afterEach((to, from, next) => {
  if (store.getters.config.isNprogress) {
    nprogress.done();
  }
});
