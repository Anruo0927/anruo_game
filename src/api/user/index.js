import request from "@/utils/request";
// 我的关注
export const followBookList = () => {
  return request({
    url: "/system/bookshelf/followBookList",
    method: "get",
  });
};
// 已购图书
export const purchasedBookList = () => {
  return request({
    url: "/system/bookshelf/purchasedBookList",
    method: "get",
  });
};
// 我的书架
export const shelBookList = () => {
  return request({
    url: "/system/bookshelf/shelBookList",
    method: "get",
  });
};
// 我的余额
export const money = () => {
  return request({
    url: "/system/money/balanceXtCoin",
    method: "get",
  });
};

// 查询用户个人信息
export function getUserProfile() {
  return request({
    url: "/system/user/profile",
    method: "get",
  });
}

// 修改用户个人信息
export function updateUserProfile(data) {
  return request({
    url: "/system/user/profile",
    method: "put",
    data: data,
  });
}

// 用户密码重置
export function updateUserPwd(oldPassword, newPassword) {
  const data = {
    oldPassword,
    newPassword,
  };
  return request({
    url: "/system/user/profile/updatePwd",
    method: "put",
    params: data,
  });
}

// 用户头像上传
export function uploadAvatar(data) {
  return request({
    url: "/system/user/profile/avatar",
    method: "post",
    data: data,
  });
}
