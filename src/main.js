import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import './styles/element-variables.scss'
import '@/style/base.css'
import '@/icon/iconheji/iconfont.css'
import ChatBox from './components/ChatBox.vue'
import * as echarts from 'echarts'

Vue.prototype.$echarts = echarts

Vue.use(ElementUI)

Vue.component('ChatBox', ChatBox)

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
