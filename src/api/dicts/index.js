import request from "@/utils/request";

// 获取分类 
export const getClassfiy = (params) => {
  return request({
    url: "/system/dict/data/typeNoLogin/user_book_type",
    method: "get",
    params,
  });
};

// 获取是否完结
export const getEnd = (params) => {
  return request({
    url: "/system/dict/data/typeNoLogin/user_books_is_accomplish",
    method: "get",
    params,
  });
};

// 获取是否免费
export const getPay = (params) => {
  return request({
    url: "/system/dict/data/typeNoLogin/user_books_is_pay",
    method: "get",
    params,
  });
};

// 获取性别
export const getSex = (params) => {
  return request({
    url: "/system/dict/data/typeNoLogin/sys_user_sex",
    method: "get",
    params,
  });
};