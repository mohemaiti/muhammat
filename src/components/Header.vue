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
           :router="true"
           active-text-color="#fff">
           <el-submenu index="2">
             <template slot="title">我的工作台</template>
            <el-menu-item-group>
              <el-menu-item :index="item.indexPath" v-for="(item,index) in user.children" :key="index" :route="{ path: item.indexPath }">
                <i :class="item.icon"></i>
                <span>{{ item.title }}</span>
              </el-menu-item>
            </el-menu-item-group>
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
import { getsidelist, userinfo } from '@/api/modules/user'
import { delinfo, delToken } from '@/utils/storage'
import { mapState } from 'vuex'

export default {
    name: 'HeaderPage',
    data() {
      return {
        user: '',
        activeIndex: '1',
        activeIndex2: '1',
        dialogVisible: false,
        avatar: ''
      }
    },
    created() {
      this.getavatar()
      this.siadelist()
    },
    methods: {
      handleSelect(key, keyPath) {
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
      },
      async siadelist() {
        const res = await getsidelist()
        this.user = res.data[2]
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
      border-radius: 4px;
    }
    .tuichu{
      color: #fff;
      cursor: pointer;
      span{
        margin-left: 12px;
      }
    }
    .el-menu.el-menu--horizontal {
        border-bottom: none;
      }
  }
}

.el-menu-item i,
.el-submenu__title i{
  margin-right: 10px;
  font-size: 24px;
}

</style>
