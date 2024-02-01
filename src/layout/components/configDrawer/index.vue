<template>
  <el-drawer
    title="主题配置"
    size="260px"
    :visible.sync="drawerStatus"
    :before-close="handleClose"
  >
    <el-scrollbar>
      <!-- 全局主题 -->
      <el-divider content-position="left">背景</el-divider>

      <el-color-picker
        v-model="getThemeConfig.themeColor"
        size="default"
        @change="onColorPickerChange"
      >
      </el-color-picker>

      <el-divider content-position="left">进度条样式</el-divider>
      <div>是否显示</div>
      <el-switch
        v-model="getThemeConfig.isNprogress"
        active-color="#13ce66"
        inactive-color="#ff4949"
        @change="isNprogressChange"
      >
      </el-switch>

      <div>颜色</div>
      <el-color-picker
        v-model="getThemeConfig.nprogressColor"
        size="default"
        @change="onColorNprogressChange"
      >
      </el-color-picker>
      <div>大小</div>
      <el-input-number
        size="small"
        v-model="nprogressHeight"
        @change="onHeightNprogressChange"
        :min="1"
        :max="10"
        label="大小"
      ></el-input-number>
      <el-divider content-position="left">鼠标特效</el-divider>
      <div>是否开启</div>
      <el-switch
        v-model="getThemeConfig.isSpecialEffects"
        active-color="#13ce66"
        inactive-color="#ff4949"
        @change="isSpecialEffectsChange"
      >
      </el-switch>
      <div>特效配色</div>
      <el-color-picker
        v-for="(item, index) in getThemeConfig.specialEffectsColor"
        :key="index"
        v-model="item.color"
        size="default"
        @change="specialEffectsColorChange()"
      >
      </el-color-picker>
      <el-button
        @click="specialEffectsColorChange('+')"
        :disabled="getThemeConfig.specialEffectsColor.length === 10"
        >+</el-button
      >
      <el-button
        @click="specialEffectsColorChange('-')"
        :disabled="getThemeConfig.specialEffectsColor.length === 1"
        >-</el-button
      >
    </el-scrollbar>
  </el-drawer>
</template>

<script>
import { getStore, setStore, clearStore } from "@/utils/store";
import { getLightColor, getDarkColor } from "@/utils/theme";
export default {
  data() {
    return {
      drawerStatus: false,
      getThemeConfig: JSON.parse(JSON.stringify(this.$store.getters.config)),
      nprogressHeight: 0,
    };
  },
  mounted() {
    var reg = new RegExp("px", "g");
    this.nprogressHeight = Number(
      this.getThemeConfig.nprogressHeight.replace(reg, "")
    );
    console.log(this.nprogressHeight);
  },
  methods: {
    handelDrawer() {
      this.drawerStatus = true;
    },
    handleClose() {
      this.drawerStatus = false;
      window.location.reload();
    },
    onColorPickerChange() {
      document.documentElement.style.setProperty(
        "--theme-color",
        `${this.getThemeConfig.themeColor}`
      );
      // 这里写触发布局更新
      this.configHandle();
    },
    isNprogressChange() {
      this.configHandle();
    },
    onColorNprogressChange() {
      document.documentElement.style.setProperty(
        "--nprogress-color",
        `${this.getThemeConfig.nprogressColor}`
      );
      this.configHandle();
    },
    onHeightNprogressChange() {
      this.$store.getters.config.nprogressHeight = this.nprogressHeight + "px";
      document.documentElement.style.setProperty(
        "--nprogress-height",
        `${this.$store.getters.config.nprogressHeight}`
      );
      this.configHandle();
    },
    isSpecialEffectsChange() {
      this.configHandle();
    },
    specialEffectsColorChange(val) {
      if (val === "-") {
        this.getThemeConfig.specialEffectsColor.pop();
      } else if (val === "+") {
        this.getThemeConfig.specialEffectsColor.push({ color: "#000000" });
      }
      this.configHandle();
    },
    configHandle() {
      this.$store.commit("SET_CONFIG", this.getThemeConfig);
    },
  },
};
</script>

<style scoped></style>
