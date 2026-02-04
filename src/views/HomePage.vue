<template>
<div class="bg">
    <div class="content">
      <div class="top">
        <HomeData v-for="(item, index) in cards" :key="index">
          <template #number>{{ item.number }}</template>
          <template #text>{{ item.tip }}</template>
          <template #icons><i :class="item.icon"></i></template>
        </HomeData>
      </div>
      <div class="body">
        <div class="first">
          <Monthlypay></Monthlypay>
        </div>
        <div class="two">
          <ClassificationRatio></ClassificationRatio>
        </div>
      </div>
      <div class="footer">
        <VisitVolume></VisitVolume>
      </div>
    </div>
</div>
</template>

<script>
import HomeData from '@/components/HomeData.vue'
import Monthlypay from '@/components/Monthlypay.vue'
import ClassificationRatio from '@/components/ClassificationRatio.vue'
import VisitVolume from '@/components/VisitVolume.vue'
export default {
  name: 'HomePage',
  components: {
    HomeData,
    Monthlypay,
    ClassificationRatio,
    VisitVolume
  },
  data() {
    return {
      cards: [
        {
          number: '10044',
          icon: 'el-icon-document-copy',
          tip: '文章总数',
          color: '#83A2ED'
        },
        {
          number: '50154',
          icon: 'el-icon-document-remove',
          tip: '日新增文章数',
          color: '#69C6E2'
        },
        {
          number: '8641',
          icon: 'el-icon-postcard',
          tip: '评论总数',
          color: '#5FD9DE'
        },
        {
          number: '2598',
          icon: 'el-icon-chat-line-square',
          tip: '日新增评论数',
          color: '#57D78E'
        }
      ],
      user: ''
    }
  }

}
</script>

<style lang="less" scoped>

.bg {
  background-color: #f5f6fa;
  min-height: 100vh;
  height: 100%;
  overflow-y: auto;
  padding: 0 0 50px 0;
  .content {
    margin: 30px;
    .top {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;

      > * {
        flex: 1;
        min-width: 270px;
      }
    }
  }
}

.body{
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  .first {
    background-color: #fff;
    border-radius: 4px;
    flex: 1;
    height: 400px;
  }
  .two {
    background-color: #fff;
    border-radius: 4px;
    width: 330px;
    height: 400px;
    margin-left: 20px;
  }
}

.footer{
    background-color: #fff;
    border-radius: 4px;
    width: 100%;
    height: 420px;
    margin-top: 20px;
}

</style>
