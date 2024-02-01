import { getStore, setStore, clearStore } from "@/utils/store";

const user = {
  state: {
    readTheme: getStore({ name: "readTheme" }) || null,
  },
  getters: {},
  mutations: {
    SET_READ_THEME: (state, readTheme) => {
      state.readTheme = readTheme;
      setStore({
        name: "readTheme",
        content: state.readTheme,
        type: "session",
      });
    },
  },
  actions: {},
  modules: {},
};

export default user;
