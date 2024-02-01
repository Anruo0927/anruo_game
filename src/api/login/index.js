import request from "@/utils/request";

// 获取验证码
export const getCaptchaImage = () => {
  return request({
    url: '/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
};


// 登录方法
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    url: '/login',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/getInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

// 发送短信验证码
export function getCode(phone) {
  return request({
    url: '/system/userReader/getCode/'+ phone,
    method: 'get'
  })
}

// 短信登录
export function loginByNumber(data) {
  return request({
    url: '/system/userReader/loginByNumber',
    method: 'post',
    data
  })
}
