import request from "@/utils/request";

export const getManagerList = (obj) => {
  return request({
    url: "/admin/manager/" + obj.page,
    method: "get",
    params: {
      limit: obj.limit,
      keyword: obj.keyword,
    },
  });
};
