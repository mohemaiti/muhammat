import { addfenlei, artclelisting, articlefenlei, editlist, postarticle, updatearticle } from '@/api/modules/articlelist'
import { Message } from 'element-ui'
const state = {
    listfenlei: [],
    articlelistings: [],
    articlexiugai: [],
    articletotal: 0,
    moder: ''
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
    },
    getpage(state, list) {
        state.page = list
    },
    gettotal(state, list) {
        state.articletotal = list
    },
    getmode(state, list) {
        state.moder = list
    }
}

const actions = {
    async fenlei(context) {
        const res = await articlefenlei()
        context.commit('getfenlei', res.data)
        context.commit('gettotal', res.total)
        console.log(res)
        return res
    },
    async add(context, data) {
      await addfenlei(data)
    },
    // 获取文章列表
    async wenzhanglist(context, data) {
        const res = await artclelisting(data)
        console.log('这个是获取列表', res)
        context.commit('getwenzhang', res.data)
                return res
    },
    // 发布文章
    async fabu(context, data) {
        const res = await postarticle(data)
        console.log(res)
        Message.success('发布文章成功')
                return res
    },
    // 修改文章获取详情
    async xiugai(context, data) {
        const res = await editlist(data)
        console.log(res)
        context.commit('getxiangxi', res.data)
                return res
    },
    // 修改文章
    async updata(context, data) {
        console.log(data)
        try {
        const res = await updatearticle(data)

        console.log(res)
        Message.success('文章更新成功了')
        return res
        } catch (error) {
            console.log(error)
        }
    },
    // 告诉模式
    moshi(context, data) {
        context.commit('getmode', data)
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
