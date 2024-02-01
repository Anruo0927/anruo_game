import request from "@/utils/request";

// 获取列表
export const getOrderList = (params) => {
  return request({
    url: "/system/order/list",
    method: "get",
    params,
  });
};

// 获取列表
export const delOrder = (data) => {
  return request({
    url: "/system/order/del",
    method: "post",
    data,
  });
};

// 通过订单号查询订单明细
export const getOrderDetailSn = (data) => {
  return request({
    url: "/system/order/getInfoByOrderSn",
    method: "post",
    data,
  });
};
