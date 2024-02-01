import request from "@/utils/request";

export const menu = () => {
  return request({
    url: "/admin/getinfo",
    method: "POST",
  });
};
