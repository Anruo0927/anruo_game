<template>
  <div>
    <Navigation />
  </div>
  <!-- <div
    id="divx"
    style="
      width: 1000px;
      height: 600px;
      margin-top: 50px;
      margin-left: calc(50% - 500px);
      background: rgb(250, 226, 230);
      position: relative;
    "
  >
    <div
      style="position: absolute; top: 10px; right: 10px; cursor: pointer"
      @click="handleDivX"
    >
      X
    </div>
    <h1 style="text-align: center">
      觉得网站无趣，您可以尝试右键菜单中，也许有您想要的！
    </h1>
    <h2 style="text-align: center">
      觉得这个盒子耽误事儿，可以点右上角干掉！
    </h2>
    <p style="text-align: center; color: red">正在开发中。。。</p>
  </div> -->
</template>

<script>
import Navigation from "./components/navigation.vue";
export default {
  components: { Navigation },
  data() {
    return {};
  },
  methods: {
    handleDivX() {
      var element = document.getElementById("divx");
      element.remove();
    },
  },
};
</script>

<style scoped></style>
