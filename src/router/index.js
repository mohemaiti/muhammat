import Vue from 'vue'
import VueRouter from 'vue-router'
import RegisterPage from '../views/RegisterPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import HomePage from '@/views/HomePage.vue'
import Layout from '@/components/Layout.vue'
import ArticleCategory from '@/views/ArticleCategory.vue'
import ArticleList from '@/views/ArticleList.vue'
import { getToken } from '@/utils/storage'
import PostArticle from '@/views/PostArticle.vue'
import BasicProfile from '@/views/BasicProfile.vue'
import UpdateAvatar from '@/views/UpdateAvatar.vue'
import ResetPassword from '@/views/ResetPassword.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/register', component: RegisterPage },
  { path: '/login', component: LoginPage },
  {
    path: '/',
    component: Layout,
    children: [
      { path: '/home', component: HomePage },
      { path: '/article', component: ArticleCategory },
      { path: '/articlelist', component: ArticleList },
      { path: '/postarticle', component: PostArticle },
      { path: '/basicprofile', component: BasicProfile },
      { path: '/updateavatar', component: UpdateAvatar },
      { path: '/restpass', component: ResetPassword }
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

export default router
