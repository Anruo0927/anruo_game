<template>
  <div id="app">
    <router-view />
  </div>
</template>
<script>
import config from "@/config/index";
import useConfig from "@/config/useConfig";
export default {
  data() {
    return {
      config,
      useConfig,
      store: this.$store,
    };
  },
  watch: {
    "$i18n.locale": "i18nHandle",
  },
  created() {
    this.i18nHandle(this.$i18n.locale);
    this.configHandle();
    this.useConfigHandle()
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
    useConfigHandle(){
      this.$store.commit(
        "SET_USECONFIG",
        this.$store.getters.useConfig ? this.$store.getters.useConfig : this.useConfig
      );
    }
  },
};
</script>

<style></style>
