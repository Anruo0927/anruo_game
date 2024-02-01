const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
});
module.exports = {
  devServer: {
    host: "localhost", //本地地址
    port: "80", //端口号
    hot: true, //热更新自动刷新
    // open: true, //自动打开
    // overlay: {
    //   //当出现编译错误或警告时，在浏览器中显示全屏覆盖。只显示错误信息不提示警告情况限制是
    //   warning: false,
    //   error: true,
    // },
    client: { // 关闭报错全屏显示
      overlay: false,
    },
    proxy: {
      "/api": {
        // target: `http://119.29.253.22:8080`,// 正式云服务器
        target: `http://111.229.113.13:8080`,// 轻量级服务器
        changeOrigin: true, //允许跨域请求
        secure: false,
        pathRewrite: {
          //重写路径 替换请求地址中的指定路径
          ["^/api"]: "", //将请求地址中的api替换为空
        },
      },
    },
  },
  configureWebpack: {
    plugins: [
      {
        apply: (compiler) => {
          compiler.hooks.beforeRun.tap('BeforeRunPlugin', () => {
            console.log('Preparing to start Vue.js 2 project');
          });
        },
      },
    ],
  },
};
