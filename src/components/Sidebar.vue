<template>
  <div class="cebox">
    <el-row class="tac">
      <el-col :span="12">
        <div class="info">
          <div class="avatar">
            <img :src="computedAvatar" alt="">
          </div>
          <div class="username">欢迎 {{ userinfos }}</div>
        </div>
        <el-menu
          :default-active="activeMenu"
          class="el-menu-vertical-demo"
          :router="true"
          background-color="#24262E"
          text-color="#fff"
          active-text-color="#4F81FF">
          <el-menu-item index="/home">
            <i :class="home.icon"></i>
            <span slot="title">{{ home.title }}</span>
          </el-menu-item>
          <el-submenu index="2">
            <template slot="title">
              <i :class="article.icon"></i>
              <span>{{ article.title }}</span>
            </template>
            <el-menu-item-group>
              <el-menu-item :index="item.indexPath" v-for="(item,index) in article.children" :key="index">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </el-menu-item>
            </el-menu-item-group>
          </el-submenu>
          <el-submenu index="3">
            <template slot="title">
              <i :class="user.icon"></i>
              <span>{{ user.title }}</span>
            </template>
            <el-menu-item-group>
              <el-menu-item :index="item.indexPath" v-for="(item,index) in user.children" :key="index">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </el-menu-item>
            </el-menu-item-group>
          </el-submenu>

        </el-menu>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getsidelist, userinfo } from '@/api/modules/user'
import { mapState } from 'vuex'

export default {
  name: 'SidebarPage',
  computed: {
    activeMenu() {
      return this.$route.path
    },
    ...mapState('user', ['userinfos', 'useravatar']),
    computedAvatar() {
      return this.useravatar || this.avatar
    }
  },
  data() {
    return {
      avatar: '',
      home: [],
      article: [],
      user: []
    }
  },
  created() {
    this.getavatar()
    this.siadelist()
  },
  methods: {
   async getavatar() {
      if (!this.useravatar) {
        const res = await userinfo()
        this.avatar = res.data.user_pic
              console.log(res)
      } else {
        this.avatar = this.useravatar
      }
    },
    async siadelist() {
      const res = await getsidelist()
      this.home = res.data[0]
      this.article = res.data[1]
      this.user = res.data[2]
      console.log(res)
    }
  }
}
</script>

<style lang="less" scoped>
.el-col-12 {
  width: 254px;
  min-height: 856px;
}

.cebox{
  background-color: #24262E;
  width: 254px;
  height: 100vh;

  .el-menu-item i,
  .el-submenu__title i{
    margin-right: 10px;
    font-size: 24px;
  }
}

.gai{
  font-size: 28px !important;
}

.info{
  display: flex;
  height: 96px;
  background-color: #101219;
  align-items: center;
  justify-content: center;
  color: #fff;

  .avatar{
    width: 36px;
    height: 36px;
    border-radius: 50%;
    margin-right: 12px;
    img{
      width: 36px;
      height: 36px;
      border-radius: 50%;
    }
  }
}
</style>
