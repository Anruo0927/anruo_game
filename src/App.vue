<template>
  <div id="app">
    <canvas id="canvas-special-effects" v-if="store.getters.config.isSpecialEffects"> </canvas>
    <BackGround />
    <router-view />
  </div>
</template>
<script>
import BackGround from "@/layout/background/index.vue";
import config from "@/config/index";
export default {
  components: { BackGround },
  data() {
    return {
      config,
      store: this.$store,
    };
  },
  watch: {
    "$i18n.locale": "i18nHandle",
  },
  created() {
    this.i18nHandle(this.$i18n.locale);
    this.configHandle();
  },
  mounted() {},
  methods: {
    i18nHandle(val, oldVal) {
      this.$store.commit("SET_LANGUAGE", val);
      document.querySelector("html").setAttribute("lang", val);
    },
    configHandle() {
      if (this.$store.getters.config.themeColor) {
        document.documentElement.style.setProperty(
          "--theme-color",
          `${this.$store.getters.config.themeColor}`
        );
        document.documentElement.style.setProperty(
          "--nprogress-color",
          `${this.$store.getters.config.nprogressColor}`
        );
        document.documentElement.style.setProperty(
          "--nprogress-height",
          `${this.$store.getters.config.nprogressHeight}`
        );
      }
      this.$store.commit(
        "SET_CONFIG",
        this.$store.getters.config ? this.$store.getters.config : this.config
      );
    },
  },
};
</script>

<style></style>
