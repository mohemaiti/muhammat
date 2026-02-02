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

// 修改用户基本信息

export const uptateuserinfo = (id, nickname, email) => {
  return request.put('/my/userinfo', {
    id: id,
    nickname: nickname,
    email: email
  })
}

// 更新用户头像
export const uptateavatar = data => {
  return request.patch('/my/update/avatar', {
    avatar: data
  })
}

// 重置密码

export const resetpass = data => {
  return request.patch('/my/updatepwd', data)
}

// 获取侧边栏

export const getsidelist = () => {
  return request.get('/my/menus')
}
