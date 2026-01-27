import { addfenlei, articlefenlei } from '@/api/modules/articlelist'
const state = {
    listfenlei: []
}

const mutations = {
    getfenlei(state, list) {
        state.listfenlei = list
    }
}

const actions = {
    async fenlei(context) {
        const res = await articlefenlei()
        context.commit('getfenlei', res.data)
    },
    async add(context, data) {
      await addfenlei(data)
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
