import { getStore, setStore, removeStore } from "@/utils/store";
import website from "@/config/website";
import config from "@/config/index";
import useConfig from "@/config/useConfig";
const user = {
  state: {
    language: getStore({ name: "language" }) || "zh-CN",
    config: getStore({ name: "config" }) || config,
    useConfig: getStore({ name: "useConfig" }) || useConfig,
    website,
  },
  getters: {},
  mutations: {
    SET_LANGUAGE: (state, language) => {
      state.language = language;
      setStore({
        name: "language",
        content: state.language,
        type: "session",
      });
    },
    SET_CONFIG: (state, config) => {
      state.config = config;
      setStore({
        name: "config",
        content: state.config,
        type: "session",
      });
    },
    REMOVE_CONFIG: (state) => {
      state.config = config;
      removeStore({
        name: "config",
        content: state.config,
        type: "session",
      });
    },
    SET_USECONFIG: (state, useConfig) => {
      state.useConfig = useConfig;
      setStore({
        name: "useConfig",
        content: state.useConfig,
        type: "session",
      });
    },
  },
  actions: {},
  modules: {},
};

export default user;
