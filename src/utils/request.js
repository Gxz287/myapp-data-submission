import { sm2 } from "sm-crypto";
import axios from "axios";
import { getDvaApp } from 'umi';
import { Notification, Modal, message } from 'antd'

const errorCode = {
  401: '',
  403: '',
  404: '',
  default: ''
};

axios.defaults.headers = {
  "Content-Type": 'application/json;charset=utf-8'
};

const service = axios.create({
  baseURL: '',
  timeout: 50000,
})

service.interceptors.request.use((config) => {
  const { url } = config
  // 是否需要设置token
  const isToken = (config.headers || {}).Authorization === false
  if (sessionStorage.getItem('author') && !isToken) {
    config.headers['Authorization'] = sessionStorage.getItem('author')
  }
  if (sessionStorage.getItem("tokenUUId")) {
    config.headers['tokenUUId'] = sessionStorage.getItem('tokenUUId')
  }
  return config
}, (error) => {
  Promise.reject(error)
})

service.interceptors.response.use((res) => {
  const code = parseInt(res.data.code) || 200
  const msg = errorCode[code] || res.data.msg || errorCode['default']
  if (code === 401) {

  } else if (code === 500) {
    Notification.error({
      message: msg
    })
  } else if (code !== 200) {
    Notification.error({
      message: msg
    })
  }
  return res.data
}, (error) => {
  let { message: msg } = error

})

export default service
