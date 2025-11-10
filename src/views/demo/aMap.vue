<template>
  <div id="container"></div>
</template>

<script>
window._AMapSecurityConfig = {
  securityJsCode: "0c54f2cf8c63f386491b33e7950671c7", // 你的安全密钥
};
import AMapLoader from '@amap/amap-jsapi-loader';
export default {
  data() {
    return {
      weather: {
        city: "",
        weather: "",
        temperature: "",
        winddirection: "",
        windpower: "",
        reporttime: "",
      },
    };
  },
  methods: {
    getWeather(city) {
      fetch(
        `https://restapi.amap.com/v3/weather/weatherInfo?city=${city}&key=eefd36557b0250duu19d243aea0f62d499` //天气key
      )
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          const { lives } = data;
          console.log(lives[0]);
          weather.city = lives[0].city;
          weather.weather = lives[0].weather;
          weather.temperature = lives[0].temperature;
          weather.winddirection = lives[0].winddirection;
          weather.windpower = lives[0].windpower;
          weather.reporttime = lives[0].reporttime;
        });
    },
  },
  created() {
    let latitude = 0;
    let longitude = 0;
    // 获取当前位置的经纬度
    // 检查浏览器是否支持Geolocation
    if ("geolocation" in navigator) {
      // 获取当前位置
      navigator.geolocation.getCurrentPosition(
        function (position) {
          // 获取经纬度
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
          // 在这里使用经纬度数据进行其他操作
          console.log("纬度：" + latitude + ", 经度：" + longitude);
        },
        function (error) {
          // 处理获取位置失败的情况
          console.error("获取位置失败：", error.message);
        }
      );
    } else {
      // 浏览器不支持Geolocation
      console.error("浏览器不支持Geolocation");
    }
    AMapLoader.load({
      key: "1889488fef2eadf0ebc4759c64e8eca5", // 申请好的Web端开发者定位Key，首次调用 load 时必填
      version: "2.0", // 指定要加载的 JS API 的版本，缺省时默认为 1.4.15
      plugins: [], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
    })
      .then((AMap) => {
        AMap.plugin("AMap.CitySearch", function () {
          var citySearch = new AMap.CitySearch();
          citySearch.getLocalCity(function (status, result) {
            if (status === "complete" && result.info === "OK") {
              // 查询成功，result即为当前所在城市信息
              console.log(result.city);
              // this.getWeather(result.city);
            }
          });
        });
        const marker = new AMap.Marker({
          position: new AMap.LngLat(longitude, latitude), //经纬度对象，也可以是经纬度构成的一维数组[116.39, 39.9]
          title: "当前位置",
        });

        //打开信息窗体
        // 初始化地图
        const map = new AMap.Map("container", {
          center: [longitude, latitude], //地图中心点
          zoom: 10,
          // 配置对象 - 配置地图的风格和缩放比例，请移步 2.2
        });
        //获取当前城市信息
        //信息窗体的内容
        watch(weather, (newVal, oldVal) => {
          console.log(newVal, oldVal);
          var content = [
            "<div><b>天气</b>",
            `城市：${weather.city}`,
            `时间：${weather.reporttime}`,
            `天气：${weather.weather}`,
            `温度：${weather.temperature}℃`,
            `风向：${weather.winddirection}`,
            `风速：${weather.windpower}`,
            "</div>",
          ];
          //创建 infoWindow 实例
          var infoWindow = new AMap.InfoWindow({
            content: content.join("<br>"), //传入字符串拼接的 DOM 元素
            anchor: "top-left",
          });
          infoWindow.open(map, [longitude, latitude]); //map 为当前地图的实例，map.getCenter() 用于获取地图中心点坐标。
        });
        map.add(marker);
        marker.on("click", function (e) {
          // 打开信息窗体，显示信息
          console.log(e);
          infoWindow.open(map, [longitude, latitude]);
        });
      })
      .catch((e) => {
        console.log(e);
      });
  },
};
</script>

<style scoped></style>

<style scoped>
#container {
  width: 100vw;
  height: 100vh;
}
</style>