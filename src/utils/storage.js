const KEY = 'user-info-token'

// 获取
export const getToken = () => {
  return localStorage.getItem(KEY)
}

// 设置
export const setToken = (newToken) => {
  localStorage.setItem(KEY, newToken)
}

// 删除
export const delToken = () => {
  localStorage.removeItem(KEY)
}

// 用户信息
const KEYinfo = 'userinfo'

// 获取
export const getinfo = () => {
  return localStorage.getItem(KEYinfo)
}

// 设置
export const setinfo = (newinfo) => {
  localStorage.setItem(KEYinfo, newinfo)
}

// 删除
export const delinfo = () => {
  localStorage.removeItem(KEYinfo)
}
