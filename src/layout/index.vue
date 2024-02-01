<template>
  <div id="layout-vessel">
    <!-- 主题弹窗 -->
    <ConfigDrawer ref="configDrawerRef" />
    <!-- 右击菜单 -->
    <RightMenu @handelDrawer="handelDrawer" />
  </div>
</template>

<script>
import ConfigDrawer from "./components/configDrawer/index.vue";
import RightMenu from "./components/rightMenu/index.vue";
export default {
  components: { RightMenu, ConfigDrawer },
  methods: {
    handelDrawer() {
      this.$refs.configDrawerRef.handelDrawer();
    },
  },
};
</script>
