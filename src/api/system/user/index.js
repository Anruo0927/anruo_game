import request from "@/utils/request";

// 列表
export const user = () => {
  return request({
    url: "/userData",
    method: "get",
  });
};

// 详情
export const userItem = (id) => {
  return request({
    url: "/userData/"+id,
    method: "get",
  });
};

// 新增
export const userAdd = (data) => {
  return request({
    url: "/userData",
    method: "post",
    data
  });
};

// 修改
export const userEdit = (data,id) => {
  return request({
    url: "/userData/" + id,
    method: "put",
    data
  });
};

// 删除
export const userDelete = (id) => {
  return request({
    url: "/userData/" + id,
    method: "delete",
  });
};