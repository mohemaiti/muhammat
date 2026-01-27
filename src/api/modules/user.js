import request from '../request'
// 注册请求
export const registerApi = data => {
  return request.post('/api/reg', data)
}

// 登陆请求
export const loginApi = data => {
  return request.post('/api/login', data)
}

// 获取用户信息
export const userinfo = () => {
  return request.get('/my/userinfo')
}
