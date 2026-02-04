import Vue from 'vue'
import VueRouter from 'vue-router'
import RegisterPage from '../views/RegisterPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import HomePage from '@/views/HomePage.vue'
import Layout from '@/components/Layout.vue'
import ArticleCategory from '@/views/ArticleCategory.vue'
import { getToken } from '@/utils/storage'
import BasicProfile from '@/views/BasicProfile.vue'
import UpdateAvatar from '@/views/UpdateAvatar.vue'
import ResetPassword from '@/views/ResetPassword.vue'
import ArticlePage from '@/views/ArticlePage.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/register', component: RegisterPage },
  { path: '/login', component: LoginPage },
  {
    path: '/',
    component: Layout,
    children: [
      { path: '/home', component: HomePage },
      { path: '/art-cate', component: ArticleCategory },
      { path: '/art-list', component: ArticlePage }, // 这个是是进入页面
      // { path: '/postarticle', component: PostArticle },
      { path: '/user-info', component: BasicProfile },
      { path: '/user-avatar', component: UpdateAvatar },
      { path: '/user-pwd', component: ResetPassword }
    ]
  }
]

const router = new VueRouter({
  routes
})

const whiteList = ['/register', '/login']

router.beforeEach((to, from, next) => {
  const token = getToken()
  if (whiteList.includes(to.path)) {
    return next()
  }
  if (!token) {
    next('/login')
  } else {
    next()
  }
})

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => {
    if (err.name !== 'NavigationDuplicated') {
      throw err
    }
  })
}

export default router
