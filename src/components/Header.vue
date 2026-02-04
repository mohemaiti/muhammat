<template>
  <div>
    <ChatBox v-model="dialogVisible" tishiinfo="你确定推迟吗">
      <template #anniu>
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="dell">确认退出</el-button>
      </template>
    </ChatBox>
    <div class="box">
      <div class="logo"><img src="@/assets/logo.svg" alt=""></div>
      <div class="userinfo">
        <div class="avatar"><img :src="computedAvatar" alt=""></div>
         <el-menu
           :default-active="activeIndex2"
           class="el-menu-demo xiala"
           mode="horizontal"
           @select="handleSelect"
           background-color="#24262E"
           text-color="#fff"
           active-text-color="#ffd04b">
           <el-submenu index="2">
             <template slot="title">我的工作台</template>
             <el-menu-item index="2-1">选项1</el-menu-item>
             <el-menu-item index="2-2">选项2</el-menu-item>
             <el-menu-item index="2-3">选项3</el-menu-item>
           </el-submenu>
         </el-menu>
         <div class="tuichu" @click="dialogVisible = true">
          <i class="el-icon-switch-button"></i>
          <span>退出</span>

         </div>
      </div>
    </div>
  </div>
</template>

<script>
import { userinfo } from '@/api/modules/user'
import { delinfo, delToken } from '@/utils/storage'
import { mapState } from 'vuex'

export default {
    name: 'HeaderPage',
    data() {
      return {
        activeIndex: '1',
        activeIndex2: '1',
        dialogVisible: false,
        avatar: ''
      }
    },
    created() {
      this.getavatar()
    },
    methods: {
      handleSelect(key, keyPath) {
        console.log(key, keyPath)
      },
      dell() {
        delToken()
        delinfo()
        this.$router.push('/login')
        this.$message.success('退出成功')
      },
      async getavatar() {
        const res = await userinfo()
        this.avatar = res.data.user_pic

        console.log(res)
      }
    },
        computed: {
      ...mapState('user', ['userinfos', 'useravatar']),
          computedAvatar() {
            return this.useravatar || this.avatar
          }
    }

}
</script>

<style lang="less" scoped>
.box{
  display: flex;
  justify-content: space-between;
  height: 68px;
  width: 100%;
  background-color: #24262E;
  align-items: center;
  .logo{
    width: 110px;
    height: 48px;
    margin-left: 26px;
    img{
      width: 100%;
      height: 100%;
    }
  }
  .userinfo{
    display: flex;
    margin-right: 30px;
    align-items: center;
    .avatar{
      width: 36px;
      height: 36px;
      background-color: #fff;
      margin-right: 12px;
      border-radius: 50%;
      img{
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }
    }
    .xiala{
      margin-right: 20px;
      font-size: 14px;
    }
    .tuichu{
      color: #fff;
      cursor: pointer;
      span{
        margin-left: 4px;
      }
    }
    .el-menu.el-menu--horizontal {
        border-bottom: none;
      }
  }
}

</style>
