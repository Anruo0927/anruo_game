import Vue from "vue";
import VueRouter from "vue-router";
import Layout from "../layout/index.vue";
// import LayoutSimple from "../layout-simple/index.vue";
import { getStore } from "@/utils/store";
import store from "@/store";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      // 需要与首页一样的布局，写在这里
      {
        path: "/",
        component: () => import("../views/dashboard"),
        name: "Anruo's game",
        meta: {
          title: "Anruo's game",
          icon: "s-home",
          routerRoles: false,
        },
      },
      {
        path: "/gomoku",
        component: () => import("../views/gomoku"),
        name: "五子棋",
        meta: {
          title: "五子棋",
          routerRoles: false,
        },
      },
      {
        path: "/system",
        name: "system",
        component: () => import("../views/system"),
        meta: {
          title: "内部页",
          routerRoles: false,
        },
      },
    ],
  },
  // {
  //   path: "/simple",
  //   component: LayoutSimple,
  //   children: [
  //     // 其他布局
  //     {
  //       path: "/list",
  //       component: () => import("../views/list"),
  //       name: "列表",
  //       meta: {
  //         title: "列表",
  //         isMenu: false,
  //         routerRoles:false
  //       },
  //     },
  //     {
  //       path: "/detail",
  //       component: () => import("../views/detail"),
  //       name: "详情",
  //       meta: {
  //         title: "详情",
  //         isMenu: false,
  //         routerRoles:false
  //       },
  //     },
  //     {
  //       path: "/read",
  //       component: () => import("../views/read"),
  //       name: "阅读",
  //       meta: {
  //         title: "阅读",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     },
  //     {
  //       path: "/order",
  //       component: () => import("../views/order"),
  //       name: "我的订单",
  //       meta: {
  //         title: "我的订单",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     },
  //     {
  //       path: "/consumption",
  //       component: () => import("../views/consumption"),
  //       name: "消费记录",
  //       meta: {
  //         title: "消费记录",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     },
  //     {
  //       path: "/userInfo",
  //       component: () => import("../views/userInfo"),
  //       name: "个人中心",
  //       meta: {
  //         title: "个人中心",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     },
  //     {
  //       path: "/topUp",
  //       component: () => import("../views/topUp"),
  //       name: "充值中心",
  //       meta: {
  //         title: "充值中心",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     },
  //     {
  //       path: "/payPage",
  //       component: () => import("../views/topUp/components/payPage"),
  //       name: "微信支付",
  //       meta: {
  //         title: "微信支付",
  //         isMenu: false,
  //         routerRoles:true
  //       },
  //     }
  //   ],
  // },
  // 无样式布局，写在外面
  {
    path: "/login",
    name: "登录",
    component: () => import("../views/login"),
  },
  {
    path: "/registry",
    name: "注册账号",
    component: () => import("../views/registry"),
  },
  // {
  //   path: "/agreement",
  //   name: "用户协议",
  //   component: () => import("../views/adjunction/agreement"),
  // },
  // {
  //   path: "/statement",
  //   name: "法律声明",
  //   component: () => import("../views/adjunction/statement"),
  // },
  // {
  //   path: "/certificate",
  //   name: "",
  //   component: () => import("../views/adjunction/certificate"),
  // },
  // {
  //   path: "/valueAddedService",
  //   name: "",
  //   component: () => import("../views/adjunction/valueAddedService"),
  // },
  // {
  //   path: "/culturalManagement",
  //   name: "",
  //   component: () => import("../views/adjunction/culturalManagement"),
  // },
  {
    path: "/rocom",
    name: "rocom",
    component: () => import("../views/contentList/rocom"),
  },
  {
    path: "/rocom/clxy",
    name: "clxy",
    component: () => import("../views/contentList/rocom/clxy"),
  },
  {
    path: "/404",
    name: "404",
    component: () => import("../views/404"),
  },
];

const router = new VueRouter({
  // mode: "history",
  mode: "hash",
  base: process.env.BASE_URL,
  routes,
});

// export async function setAddRoute() {
//   let routerData = getChilren(
//     getStore({
//       name: "menuList",
//     }).filter((e,i)=>i!=0)
//   );
//   routes[0].children = [...routes[0].children, ...routerData];
//   router.matcher.addRoutes(routes);
// }

// const getChilren = (data) => {
//   return data.map((e) => {
//     if (e.child && e.child.length) {
//       return {
//         path: e.frontpath?e.frontpath:'/'+e.desc,
//         component: () => import("@/layout/routerView/parent.vue"),
//         name: e.name,
//         meta: {
//           icon: e.icon,
//         },
//         children: getChilren(e.child),
//       };
//     } else {
//       return {
//         path: e.frontpath,
//         component:() => import(`@/views${e.frontpath}`),
//           // e.menu ?() => import(`@/views${e.frontpath}/index.vue`):() => import(`@/views${e.frontpath}.vue`),
//         name: e.name,
//         meta: {
//           icon: e.icon,
//           isMenu: e.menu,
//         },
//       };
//     }
//   });
// };

// if (store.getters.token) {
//   setAddRoute();
// }

// 将动态路由添加到现有的路由中
// routes[0].children = [...routes[0].children, ...dynamicRoutes];

// router.matcher.addRoutes(routes)

export default router;
