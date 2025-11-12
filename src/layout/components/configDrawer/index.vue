<template>
  <el-drawer
    :title="$t('config.configDrawer.themeTitle')"
    size="260px"
    :visible.sync="drawerStatus"
    :before-close="handleClose"
    direction="rtl"
    destroy-on-close
  >
    <el-scrollbar class="layout-breadcrumb-seting-bar">
      <!-- 全局主题 -->
      <el-divider content-position="left">{{ $t('config.configDrawer.themeBackground') }}</el-divider>
      <div class="layout-breadcrumb-seting-bar-flex">
        <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.isPureColor') }}</div>
        <div class="layout-breadcrumb-seting-bar-flex-value">
          <el-switch
            v-model="getThemeConfig.isPureColor"
            active-color="#13ce66"
            inactive-color="#ff4949"
            size="small"
            @change="isPureColorChange"
          />
        </div>
      </div>
      <template v-if="getThemeConfig.isPureColor">
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.themeColor') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-color-picker
              v-model="getThemeConfig.themeColor"
              size="small"
              @change="onColorPickerChange"
            />
          </div>
        </div>

        <el-divider content-position="left">{{ $t('config.configDrawer.mouseEffectTitle') }}</el-divider>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.isSpecialEffects') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-switch
              v-model="getThemeConfig.isSpecialEffects"
              active-color="#13ce66"
              inactive-color="#ff4949"
              size="small"
              @change="isSpecialEffectsChange"
            />
          </div>
        </div>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">
            <p>{{ $t('config.configDrawer.specialEffectsColor') }}</p>
            <el-tooltip effect="dark" :content="$t('config.configDrawer.specialEffectsColorSeconds1')">
              <el-button
                type="text"
                @click="specialEffectsColorChange('+')"
                :disabled="getThemeConfig.specialEffectsColor.length === 12"
                size="small"
                >+</el-button
              >
            </el-tooltip>
            <el-tooltip effect="dark" :content="$t('config.configDrawer.specialEffectsColorSeconds2')">
              <el-button
                type="text"
                @click="specialEffectsColorChange('-')"
                :disabled="getThemeConfig.specialEffectsColor.length === 1"
                size="small"
                >-</el-button
              >
            </el-tooltip>
          </div>
          <div
            class="layout-breadcrumb-seting-bar-flex-value"
            style="width: 120px"
          >
            <el-color-picker
              v-for="(item, index) in getThemeConfig.specialEffectsColor"
              :key="index"
              v-model="item.color"
              size="small"
              @change="specialEffectsColorChange()"
            />
          </div>
        </div>

        <el-divider content-position="left">{{ $t('config.configDrawer.progressBarTitle') }}</el-divider>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.isNprogress') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-switch
              v-model="getThemeConfig.isNprogress"
              active-color="#13ce66"
              inactive-color="#ff4949"
              size="small"
              @change="isNprogressChange"
            />
          </div>
        </div>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.nprogressColor') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-color-picker
              v-model="getThemeConfig.nprogressColor"
              size="small"
              @change="onColorNprogressChange"
            />
          </div>
        </div>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.nprogressHeight') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-input-number
              size="small"
              v-model="nprogressHeight"
              @change="onHeightNprogressChange"
              :min="1"
              :max="10"
              label="大小"
            />
          </div>
        </div>
      </template>
      <template v-else>
        <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <div v-for="(item, index) in backgroundJson" :key="index">
              <div class="layout-breadcrumb-seting-bar-flex-label">
                {{ item.name }}
              </div>
              <div class="background-for-type-flex">
                <div
                  v-for="(itemObj, indexObj) in item.children"
                  :key="indexObj"
                  :class="
                    getThemeConfig.background === itemObj.value
                      ? 'background-for-type-flex-itemObj-click'
                      : 'background-for-type-flex-itemObj'
                  "
                  @click="backgroundChange(itemObj)"
                >
                  <img :src="itemObj.url" alt="" />
                  <p>{{ itemObj.label }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <el-divider content-position="left">{{ $t('config.configDrawer.i18nTitle') }}</el-divider>
      <div class="layout-breadcrumb-seting-bar-flex">
          <div class="layout-breadcrumb-seting-bar-flex-label">{{ $t('config.configDrawer.language') }}</div>
          <div class="layout-breadcrumb-seting-bar-flex-value">
            <el-select size="small" v-model="language" @change="languageChange">
              <el-option v-for="(item,index) in $t('config.languageData')" :key="index" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div>

      <div class="copy-config">
        <!-- <el-alert title="" type="warning" :closable="false"> </el-alert> -->
        <el-button
          size="default"
          icon="el-icon-refresh-right"
          class="copy-config-btn-reset"
          type="info"
          @click="onResetConfigClick"
        >
          {{ $t('config.configDrawer.btn1') }}
        </el-button>
      </div>
    </el-scrollbar>
  </el-drawer>
</template>

<script>
import { getStore, setStore, clearStore } from "@/utils/store";
import { getLightColor, getDarkColor } from "@/utils/theme";
import { isLightColor, rgbToHex, hexToRgb } from "@/utils/color"
// import backgroundJson from "@/layout/background/background.json";
export default {
  props: {
    drawerStatus: {
      type: Boolean,
      default: () => false,
    },
  },
  data() {
    return {
      getThemeConfig: JSON.parse(JSON.stringify(this.$store.getters.config)),
      language: this.$store.getters.language,
      // ['zh-CN','en-US','ja-JP','zh-TW']
      nprogressHeight: 0,
      backgroundJson:this.$t('config.configDrawer.imageData'),
    };
  },
  created() {
    this.backgroundJson.forEach((e) => {
      e.children.forEach((el) => {
        el["url"] = require(`@/assets/background/${el.value}.png`);
      });
    });
  },
  mounted() {
    var reg = new RegExp("px", "g");
    this.nprogressHeight = Number(
      this.getThemeConfig.nprogressHeight.replace(reg, "")
    );
    // console.log(this.nprogressHeight);
  },
  methods: {
    handleClose() {
      this.$emit("handleClose");
      window.location.reload();
    },
    isPureColorChange() {
      this.getThemeConfig.isSpecialEffects = this.getThemeConfig.isPureColor;
      this.getThemeConfig.isNprogress = this.getThemeConfig.isPureColor;
      this.configHandle();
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
    backgroundChange(itemObj){
      this.getThemeConfig.background = itemObj.value
      this.configHandle();
    },
    onResetConfigClick() {
      this.$store.commit("REMOVE_CONFIG");
      window.location.reload();
    },
    configHandle() {
      if(this.getThemeConfig.isPureColor){
        // 如果是纯色的情况
        console.log(isLightColor(this.getThemeConfig.themeColor),'xxxxccc')
        if(isLightColor(this.getThemeConfig.themeColor)){
          // 浅色系
          this.getThemeConfig.themeColorGroup.navigationBackground = 'rgb(204, 204, 204,0.5)'
          this.getThemeConfig.themeColorGroup.navigationColor = 'rgb(51, 51, 51)'
          this.getThemeConfig.themeColorGroup.SecNavigationBackground = 'rgb(255, 255, 255, 1)'
          this.getThemeConfig.themeColorGroup.SecNavigationColor = 'rgb(0, 0, 0)'
        }else{
          // 深色系
          this.getThemeConfig.themeColorGroup.navigationBackground = 'rgb(51, 51, 51,0.5)'
          this.getThemeConfig.themeColorGroup.navigationColor = 'rgb(204, 204, 204)'
          this.getThemeConfig.themeColorGroup.SecNavigationBackground = 'rgb(0, 0, 0, 1)'
          this.getThemeConfig.themeColorGroup.SecNavigationColor = 'rgb(255, 255, 255)'
        }
      }else{
          // 如果是动态背景的情况
          this.backgroundJson.map((e)=>{
            let index = e.children.findIndex((el)=>el.value === this.getThemeConfig.background)
            if(index !== -1){
              if(e.type == 1){
                // 浅色系
                this.getThemeConfig.themeColorGroup.navigationBackground = 'rgb(204, 204, 204,0.5)'
                this.getThemeConfig.themeColorGroup.navigationColor = 'rgb(51, 51, 51)'
                this.getThemeConfig.themeColorGroup.SecNavigationBackground = 'rgb(255, 255, 255, 1)'
                this.getThemeConfig.themeColorGroup.SecNavigationColor = 'rgb(0, 0, 0)'
              }else{
                // 深色系
                this.getThemeConfig.themeColorGroup.navigationBackground = 'rgb(51, 51, 51,0.5)'
                this.getThemeConfig.themeColorGroup.navigationColor = 'rgb(204, 204, 204)'
                this.getThemeConfig.themeColorGroup.SecNavigationBackground = 'rgb(0, 0, 0, 1)'
                this.getThemeConfig.themeColorGroup.SecNavigationColor = 'rgb(255, 255, 255)'
              }
            }
          })
      }
      this.$store.commit("SET_CONFIG", this.getThemeConfig);
    },
    languageChange(){
      this.$store.commit("SET_LANGUAGE", this.language);
      window.location.reload();
    }
  },
};
</script>

<style lang="scss" scoped>
::v-deep(.el-drawer__header) {
  margin-bottom: 0px !important;
}

::v-deep(.el-drawer__body) {
  overflow-y: hidden !important;
}
.layout-breadcrumb-seting-bar {
  height: calc(100vh - 50px);
  ::v-deep(.el-scrollbar__wrap) {
    overflow-x: hidden !important;
  }

  .layout-breadcrumb-seting-bar-flex {
    display: flex;
    align-items: center;
    margin-bottom: 5px;
    padding: 2px 15px;
    font-size: 14px;
    &-label {
      flex: 1;
      // color: var(--el-text-color-primary);
    }
  }
  .copy-config {
    margin: 10px;
    .copy-config-btn {
      width: 100%;
      margin-top: 15px;
    }
    .copy-config-btn-reset {
      width: 100%;
      margin: 10px 0 0;
    }
  }
}

.background-for-type-flex {
  width: 220px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  .background-for-type-flex-itemObj {
    width: 90px;
    height: 90px;
    cursor: pointer;
    img {
      width: 90px;
      height: 60px;
    }
    p {
      text-align: center;
    }
  }
  .background-for-type-flex-itemObj-click {
    width: 90px;
    height: 90px;
    cursor: pointer;
    img {
      width: 90px;
      height: 60px;
      border: 1px solid #409eff;
      border-radius: 2px;
    }
    p {
      text-align: center;
      font-weight: 600;
      color:#409eff
    }
  }
}
</style>
