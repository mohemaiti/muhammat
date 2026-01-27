<template>
  <div class="content">
      <Header class="top"></Header>
    <Sidebar class="side"></Sidebar>
    <router-view class="shuchu"></router-view>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue'
import Header from '@/components/Header.vue'
export default {
    name: 'LayoutPage',
    components: {
        Sidebar,
        Header
    }

}
</script>

<style lang="less" scoped>
.content{
  position: relative;
  .top{
    position: fixed;
    width: 100%;
  }
  .side{
    position: fixed;
    margin-top: 68px;
  }
  .shuchu{
    position: fixed;
    top: 68px;
    left: 254px;
    right: 0;
    bottom: 0;
  }
}

</style>
