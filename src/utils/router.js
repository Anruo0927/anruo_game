/**
 * 因为要打开新页面跳转，所以不能在路由守卫里限制
 * 我在router里meta中写了一个叫做routerRoles的参数。如果true就说明，这页需要登录才能跳过去，如果是false或者没写，就说明可以随便跳
 * 我这里写了两个方法，一个是本地跳转，一个是打开新页面跳转（递归获取当前要跳转页面的信息）。
 * 解决方式就是 路由守卫，和此页点击跳转，都做限制。
 */
import router from "@/router/index";
import { Message } from "element-ui";
import website from "@/config/website";
import { getToken } from "@/utils/cookiesToken";
let pathObj = "";
let token = getToken();
export const routerPath = (path, query = {}) => {
  router.push({
    path,
    query,
  });
};

export const routerPathOpen = (path, query = {}) => {
  if (!token) {
    // 未登录的情况
    let pathObj = pathRecursion(router.options.routes, path);
    if (pathObj) {
      // 定义了路由
      if (pathObj.meta && pathObj.meta.routerRoles) {
        Message.error(website.noLoginError);
      } else {
        // 无权限可以跳转
        externalPath(path, query);
      }
    } else {
      // 没有定义路由
      router.push({
        path: "/404",
      });
    }
  }else{
    // 已登录
    externalPath(path, query);
  }
};

// 内部跳转
const insidePath = () => {};

// 打开外部跳转
const externalPath = (path, query = {}) => {
  let routerUrl = router.resolve({
    path,
    query,
  });
  window.open(routerUrl.href, "_blank");
};

// 递归寻找将要跳转的页面未登录情况下是否可以跳转
const pathRecursion = (data, path) => {
  data.forEach((e) => {
    if (e.path == path) {
      pathObj = e;
    } else {
      if (e.children) {
        pathRecursion(e.children, path);
      }
    }
  });
  return pathObj;
  // let index = data.findIndex((e)=>e.path === path)
  // if(index === -1){

  // }else{
  //   return data[index].name
  // }
};
