import request from "@/utils/request";

export const role = (params) => {
  return request({
    url: "/roleData",
    method: "get",
    params,
  });
};

// 详情
export const roleItem = (id) => {
  return request({
    url: "/roleData/"+id,
    method: "get",
  });
};

// 新增
export const roleAdd = (data) => {
  return request({
    url: "/roleData",
    method: "post",
    data
  });
};

// 修改
export const roleEdit = (data,id) => {
  return request({
    url: "/roleData/" + id,
    method: "put",
    data
  });
};

// 删除
export const roleDelete = (id) => {
  return request({
    url: "/roleData/" + id,
    method: "delete",
  });
};