import { loginApi } from '@/api/modules/user'
import { getToken } from '@/utils/storage'
import { Message } from 'element-ui'

const state = {
  token: getToken || ''
}

const mutations = {

}

const actions = {
  // 登陆
  async login (context, data) {
    try {
      const res = await loginApi(data)
      Message.success('登陆成功啦')
      localStorage.setItem('user-info-token', res.token)
    } catch (error) {

    }
  }
}

const getters = {

}

export default {
  namespaced: true, // 开启命名空间
  state,
  mutations,
  actions,
  getters
}
