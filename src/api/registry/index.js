
import request from "@/utils/request";

// 注册方法
export function addUser(data) {
  return request({
    url: '/reader/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 发送验证码
export function getCode(phone) {
  return request({
    url: '/system/userReader/getCode/'+ phone,
    method: 'get'
  })
}

// 校验验证码
export function validateCode(phone,code) {
  return request({
    url: '/system/userReader/checking/'+ phone +'/'+code,
    method: 'get'
  })
}
