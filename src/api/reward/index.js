import request from "@/utils/request";
// 打赏书籍
export const setReward = (data) => {
  return request({
    url: "/system/money/reward",
    method: "post",
    data,
  });
};
