import request from '@/utils/request';
// 预支付(生成二维码)
export function requestPay(data) {
  return request({
    url: '/pay/requestPay',
    method: 'post',
    data,
  });
}

// 查询支付结果
export function getResult(id) {
  return request({
    url: '/pay/query/' + id,
    method: 'get',
  });
}
// 支付宝支付跳转到扫码页面
export function zfbRequestPay(data) {
  return request({
    url: '/alipay/requestPay',
    method: 'post',
    data,
  });
}
export function zfbGetResult(id) {
  return request({
    url: '/alipay/query/' + id,
    method: 'get',
  });
}
