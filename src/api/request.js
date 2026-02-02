import axios from 'axios'
import { Message } from 'element-ui'
import { delinfo, delToken, getToken } from '@/utils/storage'
import router from '@/router'

const request = axios.create({
  baseURL: 'http://big-event-vue-api-t.itheima.net',
  timeout: 10000
})

// 添加请求拦截器
request.interceptors.request.use(function (config) {
  // 在发送请求之前做些什么
    const token = getToken()
    if (token) {
      config.headers.Authorization = token
    }
  return config
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error)
})

// 添加响应拦截器
request.interceptors.response.use(function (response) {
  // 2xx 范围内的状态码都会触发该函数。
  const res = response.data

  if (res.code === 0) {
    return res
  } else {
    Message.error(res.message)
    // 由于后台失败是返回的还是200 + code 因此try catch 始终无法获取失败的结果，我们需要手动改变promise链的状态，改为拒绝
    return Promise.reject(new Error(res.message))
  }
}, function (error) {
  // 超出 2xx 范围的状态码都会触发该函数。
  // 对响应错误做点什么
  if (error.response) {
    const { status } = error.response

    if (status === 401) {
      Message.error('登陆过期了')
      setTimeout(() => {
        delToken()
        delinfo()
        router.push('/login')
      }, 1000)
      return Promise.reject(new Error('登录已过期'))
    }
  }
  return Promise.reject(error)
})

export default request
