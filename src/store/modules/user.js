import { login, logout, getInfo,loginByNumber } from "@/api/login/index";
import { menu } from "@/api/system/menu/index";
import { role } from "@/api/system/role/index";
import { Message } from "element-ui";
import { getToken, setToken, removeToken } from '@/utils/cookiesToken'

import { getResult, zfbGetResult } from "@/api/pay"
import { getOrderList } from "@/api/order"
import { money } from "@/api/user"

const user = {
  state: {
    token: getToken(),
  },
  getters: {},
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
  },
  actions: {
    // 登录
    Login({ commit }, userInfo) {
      const username = userInfo.username.trim()
      const password = userInfo.password
      const code = userInfo.code
      const uuid = userInfo.uuid
      return new Promise((resolve, reject) => {
        login(username, password, code, uuid).then(res => {
          setToken(res.token)
          commit('SET_TOKEN', res.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    loginByNumber({ commit }, userInfo) {
      return new Promise((resolve, reject) => {
        loginByNumber(userInfo).then(res => {
          setToken(res.token)
          commit('SET_TOKEN', res.token)
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 获取用户信息
    GetInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        if(!state.token){
          return
        }
        getInfo().then(res => {
          const user = res.user
          // console.log(user)
          resolve(res)
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 查询全部订单/查询星途币
    GetOrder({ commit }){
      return new Promise((resolve, reject) => {
      getOrderList({payType:0}).then((res)=>{
        if(res.code === 200){
          if(res.rows&&res.rows.length){
            res.rows.map((e)=>{
              if(e.remark == "1"){
                //vx
                getResult(e.orderSn)
              }else{
                //zfb
                zfbGetResult(e.orderSn)
              }
            })
              setTimeout(()=>{
                money().then((resXtCoin)=>{
                  resolve(resXtCoin)
                }).catch((error)=>{
                  reject(error)
                })
              },1000)
          }else{
            money().then((resXtCoin)=>{
              resolve(resXtCoin)
            }).catch((error)=>{
              reject(error)
            })
          }
        }
      })
      })
    },

    // 退出系统
    LogOut({ commit, state }) {
      return new Promise((resolve, reject) => {
        logout(state.token).then(() => {
          removeToken()
          resolve()
        }).catch(error => {
          reject(error)
        })
      })
    },

    // 前端 登出
    FedLogOut({ commit }) {
      return new Promise(resolve => {
        commit('SET_TOKEN', '')
        removeToken()
        resolve()
      })
    }
  },
  modules: {},
};

export default user;
