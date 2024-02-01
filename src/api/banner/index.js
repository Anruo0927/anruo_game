import request from "@/utils/request";

// 获取列表 
// 获取轮播图列表
export function getChartList(query) {
  return request({
    url: "/system/chart/list",
    method: "get",
    params: query,
  });
}

// 获取详情
export const getItem = (id) => {
  return request({
    url: "/banner/" + id,
    method: "get"
  });
};

// 新增
export const addItem = (data) => {
  return request({
    url: "/banner",
    method: "post",
    data
  });
};

// 修改
export const editItem = (id, data) => {
  return request({
    url: "/banner/" + id,
    method: "put",
    data
  });
};

// 删除
export const deleteItem = (id) => {
  return request({
    url: "/banner/" + id,
    method: "delete",
  });
};

// 获取状态下拉选
export const getSelect = () => {
  return request({
    url: "/statusSelect",
    method: "get",
  });
};