<template>
  <div id="layout-vessel">
    <!-- 主题弹窗 -->
    <ConfigDrawer :drawerStatus="drawerStatus" @handleClose="handleClose"  ref="configDrawerRef" />
    <!-- 右击菜单 -->
    <RightMenu :drawerStatus="drawerStatus" @handelDrawer="handelDrawer" />
  </div>
</template>

<script>
import ConfigDrawer from "./components/configDrawer/index.vue";
import RightMenu from "./components/rightMenu/index.vue";
export default {
  data(){
    return {
      drawerStatus:false
    }
  },
  components: { RightMenu, ConfigDrawer },
  methods: {
    handelDrawer() {
      this.drawerStatus = true
    },
    handleClose(){
      this.drawerStatus = false
    }
  },
};
</script>
