<template>
  <div class="cebox">
    <el-row class="tac">
      <el-col :span="12">
        <div class="info">
          <div class="avatar">
            <img :src="avatar" alt="">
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
            <i class="iconfont icon-a-shouye-weixuanzhong"></i>
            <span slot="title">首页</span>
          </el-menu-item>
          <el-submenu index="2">
            <template slot="title">
              <i class="iconfont icon-guanli1"></i>
              <span>文章管理</span>
            </template>
            <el-menu-item-group>
              <el-menu-item index="/article">
                <i class="iconfont icon-guanli"></i>
                <span>文章分类</span>
              </el-menu-item>
              <el-menu-item index="/articlelist">
                <i class="iconfont icon-award-line"></i>
                <span>文章列表</span>
              </el-menu-item>
              <el-menu-item index="/postarticle">
                <i class="iconfont icon-award-line"></i>
                <span>发布文章</span>
              </el-menu-item>
            </el-menu-item-group>
          </el-submenu>
          <el-submenu index="3">
            <template slot="title">
              <i class="iconfont icon-wode gai"></i>
              <span>个人中心</span>
            </template>
            <el-menu-item-group>
              <el-menu-item index="/basicprofile">基本资料</el-menu-item>
              <el-menu-item index="/updateavatar">更换头像</el-menu-item>
              <el-menu-item index="/restpass">重置密码</el-menu-item>
            </el-menu-item-group>
          </el-submenu>

        </el-menu>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { userinfo } from '@/api/modules/user'
import { mapState } from 'vuex'

export default {
  name: 'SidebarPage',
  computed: {
    activeMenu() {
      return this.$route.path
    },
    ...mapState('user', ['userinfos'])
  },
  data() {
    return {
      avatar: ''
    }
  },
  created() {
    this.getavatar()
  },
  methods: {
   async getavatar() {
      const res = await userinfo()
      this.avatar = res.data.user_pic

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

  .iconfont{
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
