import request from "@/utils/request";

// 获取分类 
export const getLabel = () => {
  return request({
    url: "/system/label/listlabel",
    method: "get",
  });
};