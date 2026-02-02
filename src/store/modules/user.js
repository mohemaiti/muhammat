import { loginApi, userinfo } from '@/api/modules/user'
import { getToken, setinfo, setToken, getinfo } from '@/utils/storage'
import { Message } from 'element-ui'

const state = {
  token: getToken() || '',
  userinfos: getinfo() || ''
}

const mutations = {

}

const actions = {
  // 登陆
  async login (context, data) {
    try {
      const res = await loginApi(data)
      Message.success('登陆成功啦')
      setToken(res.token)
    } catch (error) {

    }
  },

async info(context) {
  const token = context.state.token || getToken()
  if (!token) {
    return
  }
  const res = await userinfo()
  setTimeout(() => {
    setinfo(res.data.username)
  }, 1000)
  console.log(res)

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
