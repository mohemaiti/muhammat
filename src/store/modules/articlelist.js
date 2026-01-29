import { addfenlei, artclelisting, articlefenlei, editlist, postarticle } from '@/api/modules/articlelist'
import { Message } from 'element-ui'
const state = {
    listfenlei: [],
    articlelistings: [],
    page: {
        pagenum: '1',
        pagesize: '5'
    },
    articlexiugai: []
}

const mutations = {
    getfenlei(state, list) {
        state.listfenlei = list
    },
    getwenzhang(state, list) {
        state.articlelistings = list
    },
    getxiangxi(state, list) {
        state.articlexiugai = list
    }
}

const actions = {
    async fenlei(context) {
        const res = await articlefenlei()
        context.commit('getfenlei', res.data)
        console.log(res)
    },
    async add(context, data) {
      await addfenlei(data)
    },
    // 获取文章列表
    async wenzhanglist(context) {
        const res = await artclelisting(context.state.page)
        console.log(res)
        context.commit('getwenzhang', res.data)
    },
    // 发布文章
    async fabu(context, data) {
        const res = await postarticle(data)
        console.log(res)
        Message.success('发布文章成功')
    },
    // 修改文章
    async xiugai(context, data) {
        const res = await editlist(data)
        console.log(res)
        context.commit('getxiangxi', res.data)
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
