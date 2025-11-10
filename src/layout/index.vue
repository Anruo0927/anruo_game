<template>
  <div id="layout-vessel" style="position: relative;">
    <!-- 主题弹窗 -->
    <ConfigDrawer :drawerStatus="drawerStatus" @handleClose="handleClose"  ref="configDrawerRef" />
    <!-- 右击菜单 -->
    <RightMenu :drawerStatus="drawerStatus" @handelDrawer="handelDrawer" />
    
    <canvas id="canvas-special-effects" v-if="store.getters.config.isSpecialEffects"> </canvas>
    <BackGround />
    <router-view style="position: absolute;top:0;left:0;width:100vw" />
  </div>
</template>

<script>
import ConfigDrawer from "./components/configDrawer/index.vue";
import RightMenu from "./components/rightMenu/index.vue";
import BackGround from "@/layout/background/index.vue";
export default {
  data(){
    return {
      drawerStatus:false,
      store: this.$store
    }
  },
  components: { RightMenu, ConfigDrawer,BackGround },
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
