import request from "@/utils/request";

// 查询收益列表
export function summaruList(params) {
    return request({
      url: "/system/money/listpageQuery",
      method: "get",
      params,
    });
  }