<template>
  <div class="navigation">
    <!-- 定位邮箱信息 -->
    <div
      class="nav-top"
      :style="{ backgroundColor: navigationBackground, color: navigationColor }"
    >
      <div class="nav-top-location"><Loaction /></div>
      <div class="nav-top-email">
        <div class="nav-top-triangle"></div>
        <div class="nav-top-email-info"></div>
      </div>
    </div>
    <!-- 菜单搜索信息 -->
    <div
      class="nav-query"
      :style="{
        backgroundColor: SecNavigationBackground,
        color: SecNavigationColor,
      }"
      v-if="false"
    >
      
    </div>
    <div
      class="nav-content"
      :style="{
        backgroundColor: SecNavigationBackground,
        color: SecNavigationColor,
      }"
    >
      <Rocom />
    </div>
  </div>
</template>

<script>
import Loaction from "./location.vue";
import Rocom from "@/views/contentList/index.vue"
export default {
  components: { Loaction, Rocom },
  data() {
    return {
      navigationBackground:
        this.$store.getters.config.themeColorGroup.navigationBackground,
      navigationColor:
        this.$store.getters.config.themeColorGroup.navigationColor,
      SecNavigationBackground:
        this.$store.getters.config.themeColorGroup.SecNavigationBackground,
      SecNavigationColor:
        this.$store.getters.config.themeColorGroup.SecNavigationColor,
    };
  },
};
</script>

<style lang="scss" scoped>
.navigation {
  width: 100%;
}
@media screen and (min-width: 1200px) {
  .nav-top {
    display: block;
    display: flex;
    height: 40px;
    .nav-top-location {
      width: 60%;
      height: 40px;
    }
    .nav-top-triangle {
      width: 0;
      height: 0;
      border-top: -40px solid transparent;
      border-left: 40px solid transparent;
      border-bottom: 40px solid #a3a182;
    }
    .nav-top-email {
      width: 40%;
      height: 40px;
      display: flex;
    }
    .nav-top-email-info {
      width: calc(100% - 40px);
      background: #a3a182;
      height: 40px;
    }
  }
  .nav-query {
    height: 108px;
  }
  .nav-content{
    width: 100%;
    height: calc(100vh - 40px);
  }
}

@media screen and (max-width: 1200px) and (min-width: 990px) {
  .nav-top {
    display: block;
    display: flex;
    height: 40px;
    .nav-top-location {
      width: 60%;
      height: 40px;
    }
    .nav-top-triangle {
      width: 0;
      height: 0;
      border-top: -40px solid transparent;
      border-left: 40px solid transparent;
      border-bottom: 40px solid #a3a182;
    }
    .nav-top-email {
      width: 40%;
      height: 40px;
      display: flex;
    }
    .nav-top-email-info {
      width: calc(100% - 40px);
      background: #a3a182;
      height: 40px;
    }
  }
  .nav-query {
    height: 60px;
  }
  .nav-content{
    width: 100%;
    height: calc(100vh - 40px);
  }
}

@media screen and (max-width: 990px) and (min-width: 768px) {
  .nav-top {
    height: 0px;
    display: none;
  }
  .nav-query {
    height: 60px;
  }
}
@media screen and (max-width: 768px) {
  .nav-top {
    height: 0px;
    display: none;
  }
  .nav-query {
    height: 60px;
  }
  .nav-content{
    width: 100%;
    height: calc(100vh - 40px);
  }
}
</style>
