export default {
  isPureColor:true,//是否是纯色主题
  background:'netsBlack',// 动态主题
  themeColor: "#eee", //全局主题色
  themeColorGroup:{//如果以后要做导航栏，颜色取这里的
    navigationBackground:'rgb(204, 204, 204,0.5)',//导航栏主题色
    navigationColor:'rgb(51, 51, 51)',
    SecNavigationBackground:'rgb(255, 255, 255,1)',//二级导航栏主题色
    SecNavigationColor:'rgb(0, 0, 0)'
  },
  isNprogress: true, //是否展示进度条
  nprogressColor: "#409eff", // 进度条颜色
  nprogressHeight: "2px", //进度条高度
  isSpecialEffects: true, //是否开启鼠标特效
  specialEffectsColor: [//鼠标特效的颜色设置（最少一个，最多十个）
    {
      color: '#ffff00',
    },
    {
      color: '#66ffff',
    },
    {
      color: '#3399ff',
    },
    {
      color: '#99ff00',
    },
    {
      color: '#ff9900',
    },
  ]
};
