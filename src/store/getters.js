const getters = {
  token: (state) => state.user.token,
  userInfo: (state) => state.user.userInfo,
  avatar: (state) => state.user.avatar,
  language: (state) => state.common.language,
  config: (state) => state.common.config,
  useConfig: (state) => state.common.useConfig,
  website: (state) => state.common.website,
  readTheme: (state) => state.read.readTheme,
};
export default getters;
