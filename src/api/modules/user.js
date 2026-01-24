import request from '../request'
// 注册请求
export const registerApi = data => {
  return request.post('/api/reg', data)
}
