import { loginApi, userinfo } from '@/api/modules/user'
import { getToken, setToken } from '@/utils/storage'
import { Message } from 'element-ui'

const state = {
  token: getToken() || '',
  userinfos: []
}

const mutations = {
    set_token(state, token) {
    state.token = token
  },

  infoyonghu(state, xinxi) {
    state.userinfos = xinxi
  }
}

const actions = {
  // 登陆
  async login (context, data) {
    try {
      const res = await loginApi(data)
      Message.success('登陆成功啦')
      context.commit('set_token', res.token)
      setToken(res.token)
              console.log('Vuex token:', context.state.token)
        console.log('LocalStorage token:', getToken())
    } catch (error) {

    }
  },

async info(context) {
  const token = context.state.token || getToken()
  if (!token) {
    return
  }
  const res = await userinfo()
  console.log(res)
  context.commit('infoyonghu', res.data)
  return res
}
}

const getters = {

}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}
