<template>
  <div  v-if="!isPureColor" style="height:100%">
      <!-- 动态背景 -->
      <div v-if="componentsIndex" style="height:100%">
        <component :is="componentsIndex"></component>
      </div>
  </div>
</template>

<script>
// 星空线条
import NetsBlack from "./netsBlack/index.vue";
// 白底线条
import NetsParticle from "./netsParticle/index.vue";
// 流行的云（未完成）
// import Clouds from "./clouds/index.vue";
// 机械线条
import MechanicalGrass from "./mechanicalGrass/index.vue";
// 漫云蝶舞（未完成）
// import ButterFlies from "./butterFlies/index.vue";
// 霓虹落雨
import CoolRain from "./coolRain/index.vue";
import backgroundJson from "./background.json";
export default {
  components: {
    NetsBlack,
    NetsParticle,
    // Clouds,
    MechanicalGrass,
    // ButterFlies,
    CoolRain,
  },
  computed: {
    isPureColor() {
      return JSON.parse(JSON.stringify(this.$store.getters.config.isPureColor));
    },
    config() {
      return JSON.parse(JSON.stringify(this.$store.getters.config));
    },
  },
  data() {
    return {
      backgroundJson,
      componentsData: [
        { component: NetsBlack },
        { component: NetsParticle },
        { component: MechanicalGrass },
        { component: CoolRain },
      ],
      componentsIndex: null,
    };
  },
  created() {
    if (this.config.background) {
      let index = this.componentsData.findIndex(
        (e) => e.component.name === this.config.background
      );
      // console.log(index);
      if (index !== -1) {
        this.componentsIndex = this.componentsData[index].component;
      }
    }
  },
  mounted() {},
  methods: {},
};
</script>

<style scoped></style>
