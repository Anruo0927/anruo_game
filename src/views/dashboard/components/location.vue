<template>
  <div style="text-align:center;line-height:40px" >
    <div v-if="isShow">
      <i class="iconfont anruo-icon-location"></i>
        {{ locationData.province }} {{locationData.city}} {{weatherData.weather}} {{weatherData.temperature}}°
    </div>
  </div>
</template>

<script>
import AMapLoader from "@amap/amap-jsapi-loader";
import keys from "@/config/key";
window._AMapSecurityConfig = {
  securityJsCode: keys.aMapScode, // 你的安全密钥
};
export default {
  data() {
    return {
      locationData: {},
      weatherData:{},
      isShow:false
    };
  },
  methods: {
    // 获取定位
    getLocation() {
      let that = this;
      AMapLoader.load({
        key: keys.aMapKey, // 申请好的Web端开发者定位Key，首次调用 load 时必填
        version: "2.0", // 指定要加载的 JS API 的版本，缺省时默认为 1.4.15
        plugins: [], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
      })
        .then((AMap) => {
          AMap.plugin("AMap.CitySearch", function () {
            var citySearch = new AMap.CitySearch();
            citySearch.getLocalCity(function (status, result) {
              if (status === "complete" && result.info === "OK") {
                that.locationData = result;
                that.getWeather(result.city);
              }
            });
          });
        })
        .catch((e) => {
          console.log(e);
        });
    },
    // 获取天气
    getWeather(city) {
      let that = this;
      // 加载天气查询插件
      window.AMap.plugin("AMap.Weather", function () {
        // 创建天气查询实例
        let weather = new window.AMap.Weather();
        // 执行实时天气信息查询
        weather.getLive(city, function (err, data) {
          if (data.info == "OK") {
            that.weatherData = data;
            that.isShow = true
          }
        });
      });
    },
  },
  created() {
    this.getLocation()
  },
};
</script>

<style scoped></style>
