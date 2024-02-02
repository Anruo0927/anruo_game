<template>
  <div>
    <div v-if="!isPureColor">
      <!-- 动态背景 -->
      <div v-if="componentsIndex">
        <component :is='componentsIndex'></component>
      </div>
      <!-- <Clouds /> -->
    </div>
  </div>
</template>

<script>
import NetsBlack from "./netsBlack/index.vue";
import NetsParticle from "./netsParticle/index.vue";
// import Clouds from "./clouds/index.vue";
import backgroundJson from "./background.json";
export default {
  components: { NetsBlack, NetsParticle,
    // Clouds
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
      componentsData: [{ component: NetsBlack }, { component: NetsParticle }],
      componentsIndex: null,
    };
  },
  created() {
    if (this.config.background) {
      let index = this.componentsData.findIndex((e) => e.component.name === this.config.background);
      // console.log(index);
      if (index !== -1) {
        this.componentsIndex = this.componentsData[index].component
      }
    }
  },
  mounted() {},
  methods: {},
};
</script>

<style scoped></style>
